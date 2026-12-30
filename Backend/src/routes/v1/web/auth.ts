import express from "express";
import {
  register,
  verifyOtp,
  confirmPassword,
  login,
  logout,
} from "../../../controllers/authController";
import {
  validateRequestBody,
  validateRequestParams,
  validateRequestQuery,
} from "../../../middlewares/validate";
import {
  RegisterSchema,
  VerifyOtpSchema,
  ConfirmPasswordSchema,
  LoginSchema,
} from "../../../validations/authSchema";

const router = express.Router();

router.post("/register", validateRequestBody(RegisterSchema), register);
router.post("/verify-otp", validateRequestBody(VerifyOtpSchema), verifyOtp);
router.post(
  "/confirm-password",
  validateRequestBody(ConfirmPasswordSchema),
  confirmPassword,
);
router.post("/login", validateRequestBody(LoginSchema), login);
router.post("/logout", logout);

export default router;
