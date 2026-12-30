import { errorCode } from "../configs/errorCode";
import { createError } from "./errors";

export const checkUserExists = (user: any) => {
  if (user) {
    const error: any = new Error("User already exists");
    error.statusCode = 400;
    error.code = errorCode.userExist;
    throw error;
  }
};

export const checkOtpErrorIfSameDate = (
  isSameDate: boolean,
  errorCount: number,
) => {
  if (isSameDate && errorCount === 5) {
    const error: any = new Error(
      "You have exceeded the maximum number of OTP requests for today",
    );
    error.statusCode = 401;
    error.code = errorCode.overLimit;
    throw error;
  }
};

export const checkOtpRow = (otpRow: any) => {
  if (!otpRow) {
    const error: any = new Error("Phone number is incorrect");
    error.statusCode = 400;
    error.code = errorCode.invalid;
    throw error;
  }
};

export const checkUserNotExists = (user: any) => {
  if (!user) {
    throw createError("User does not exist", 401, errorCode.unauthenticated);
  }
};
