import { Request, Response, NextFunction } from "express";
import {
  getUserByPhone,
  createOtp,
  getOtpByPhone,
  updateOtp,
  createUser,
  updateUser,
  getUserById,
} from "../services/authService";
import {
  checkOtpErrorIfSameDate,
  checkOtpRow,
  checkUserExists,
  checkUserNotExists,
} from "../utils/auth";
import { createError } from "../utils/errors";
import { generateOTP, generateToken } from "../utils/generate";
import bcrypt from "bcrypt";
import { errorCode } from "../configs/errorCode";
import moment from "moment";
import jwt from "jsonwebtoken";
import { create } from "node:domain";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let phone = req.body.phone;
  if (phone.slice(0, 2) === "09") {
    phone = phone.substring(2, phone.length);
  }

  const user = await getUserByPhone(phone);
  checkUserExists(user);

  const otp = "123456";
  // const otp = generateOTP();
  const salt = await bcrypt.genSalt(10);
  const hashedOtp = await bcrypt.hash(otp.toString(), salt);

  const token = generateToken();

  const otpRow = await getOtpByPhone(phone);
  let result;
  if (!otpRow) {
    const OtpData = {
      phone,
      otp: hashedOtp,
      rememberToken: token,
      count: 1,
    };
    result = await createOtp(OtpData);
  } else {
    const lastOtpRequest = new Date(otpRow.updatedAt).toLocaleDateString();
    const today = new Date().toLocaleDateString();
    const isSameDate = lastOtpRequest === today;
    checkOtpErrorIfSameDate(isSameDate, otpRow.error);

    if (!isSameDate) {
      const otpData = {
        otp: hashedOtp,
        rememberToken: token,
        count: 1,
        error: 0,
      };

      result = await updateOtp(otpRow.id, otpData);
    } else {
      if (otpRow.count === 5) {
        return next(
          createError(
            "You have exceeded the maximum number of OTP requests for today",
            405,
            errorCode.overLimit,
          ),
        );
      } else {
        const otpData = {
          otp: hashedOtp,
          rememberToken: token,
          count: {
            increment: 1,
          },
        };
        result = await updateOtp(otpRow.id, otpData);
      }
    }
  }
  res.status(200).json({
    message: `We are sending OTP to 09${phone}`,
    phone: result.phone,
    token: result.rememberToken,
  });
};

export const verifyOtp = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { phone, otp, token } = req.body;

  const user = await getUserByPhone(phone);
  checkUserExists(user);

  const otpRow = await getOtpByPhone(phone);
  checkOtpRow(otpRow);

  const lastOtpVerify = new Date(otpRow!.updatedAt).toLocaleDateString();
  const today = new Date().toLocaleDateString();
  const isSameDate = lastOtpVerify === today;
  checkOtpErrorIfSameDate(isSameDate, otpRow!.error);

  if (otpRow?.rememberToken !== token) {
    const otpData = {
      error: 5,
    };
    await updateOtp(otpRow!.id, otpData);
    return next(createError("Invalid token", 400, errorCode.invalid));
  }

  //Otp is Expired
  const isExpired = moment().diff(otpRow?.updatedAt, "minutes") > 2;
  if (isExpired) {
    return next(createError("OTP is expired", 403, errorCode.otpExpired));
  }

  const isMatchOtp = await bcrypt.compare(otp, otpRow!.otp);
  if (!isMatchOtp) {
    if (!isSameDate) {
      const otpData = {
        error: 1,
      };
      await updateOtp(otpRow!.id, otpData);
    } else {
      const otpData = {
        error: {
          increment: 1,
        },
      };
      await updateOtp(otpRow!.id, otpData);
    }
    return next(createError("OTP is incorrect", 400, errorCode.invalid));
  }
  const verifyToken = generateToken();
  const otpData = {
    verifyToken,
    error: 0,
    count: 1,
  };

  const result = await updateOtp(otpRow!.id, otpData);
  res.status(200).json({
    message: "OTP is successfully verified",
    phone: result.phone,
    verifyToken: result.verifyToken,
  });
};

export const confirmPassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { phone, password, token } = req.body;
  const user = await getUserByPhone(phone);
  checkUserExists(user);

  const otpRow = await getOtpByPhone(phone);
  checkOtpRow(otpRow);

  if (otpRow?.error === 5) {
    return next(
      createError("This request may be an attack.", 400, errorCode.invalid),
    );
  }
  if (otpRow?.verifyToken !== token) {
    const otpData = {
      error: 5,
    };
    await updateOtp(otpRow!.id, otpData);
    return next(createError("Invalid token", 400, errorCode.invalid));
  }

  const isExpired = moment().diff(otpRow?.updatedAt, "minutes") > 10;
  if (isExpired) {
    return next(
      createError("Request is expired", 403, errorCode.requestExpired),
    );
  }
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const randToken = "I will replace Refresh Token soon.";

  const userData = {
    phone,
    password: hashedPassword,
    randToken,
  };

  const newUser = await createUser(userData);

  const accessTokenPayload = { id: newUser.id };
  const refreshTokenPayload = { id: newUser.id, phone: newUser.phone };

  const accessToken = jwt.sign(
    accessTokenPayload,
    process.env.ACCESS_TOKEN_SECRET!,
    { expiresIn: "15m" },
  );
  const refreshToken = jwt.sign(
    refreshTokenPayload,
    process.env.REFRESH_TOKEN_SECRET!,
    { expiresIn: "7d" },
  );
  const userUpdateData = {
    randToken: refreshToken,
  };

  await updateUser(newUser.id, userUpdateData);

  res
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 15 * 60 * 1000,
    })
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .status(201)
    .json({
      message: "Successfully created an account!",
      userId: newUser.id,
    });
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const password = req.body.password;
  let phone = req.body.phone;
  if (phone.slice(0, 2) === "09") {
    phone = phone.substring(2, phone.length);
  }
  const user = await getUserByPhone(phone);
  checkUserNotExists(user);

  if (user?.status === "FREEZE") {
    return next(
      createError(
        "Your account is frozen. Please contact support.",
        403,
        errorCode.accountFreeze,
      ),
    );
  }
  const isMatchPassword = await bcrypt.compare(password, user!.password);
  if (!isMatchPassword) {
    const lastRequest = new Date(user!.updatedAt).toLocaleDateString();
    const isSameDate = lastRequest == new Date().toLocaleDateString();
    if (!isSameDate) {
      const userData = {
        errorLoginCount: 1,
      };
      await updateUser(user!.id, userData);
    } else {
      if (user!.errorLoginCount >= 2) {
        const userData = {
          status: "FREEZE",
        };
        await updateUser(user!.id, userData);
      } else {
        const userData = {
          errorLoginCount: {
            increment: 1,
          },
        };
        await updateUser(user!.id, userData);
      }
    }
    return next(createError("Password is incorrect", 401, errorCode.invalid));
  }

  const accessTokenPayload = { id: user!.id };
  const refreshTokenPayload = { id: user!.id, phone: user!.phone };

  const accessToken = jwt.sign(
    accessTokenPayload,
    process.env.ACCESS_TOKEN_SECRET!,
    { expiresIn: "15m" },
  );
  const refreshToken = jwt.sign(
    refreshTokenPayload,
    process.env.REFRESH_TOKEN_SECRET!,
    { expiresIn: "7d" },
  );
  const userUpdateData = {
    errorLoginCount: 0,
    randToken: refreshToken,
  };

  await updateUser(user!.id, userUpdateData);

  res
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 15 * 60 * 1000,
    })
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .status(201)
    .json({
      message: "Successfully Logged In.",
      userId: user!.id,
    });
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const refreshToken = req.cookies ? req.cookies.refreshToken : null;
  if (!refreshToken) {
    return next(
      createError(
        "You are not an authenticated user.",
        401,
        errorCode.unauthenticated,
      ),
    );
  }
  let decoded;
  try {
    decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!) as {
      id: number;
      phone: string;
    };
  } catch (err) {
    return next(createError("Invalid Refresh Token.", 401, errorCode.attack));
  }
  if (isNaN(decoded.id)) {
    return next(
      createError(
        "You are not an authenticated user.",
        401,
        errorCode.unauthenticated,
      ),
    );
  }
  const user = await getUserById(decoded.id);
  checkUserNotExists(user);

  if (user!.phone !== decoded.phone) {
    return next(
      createError(
        "You are not an authenticated user.",
        401,
        errorCode.unauthenticated,
      ),
    );
  }
  const userData = {
    randToken: generateToken(),
  };
  await updateUser(user!.id, userData);
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  });
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  });
  res.status(200).json({ message: "Successfully logged out." });
};
