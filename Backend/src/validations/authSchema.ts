import { z } from "zod";

// Reusable field schemas
const phoneSchema = (message = "Invalid phone number") =>
  z
    .string()
    .trim()
    .refine((value) => /^[0-9]{5,12}$/.test(value), message);

const otpSchema = z
  .string()
  .trim()
  .refine((value) => /^[0-9]{6}$/.test(value), "Invalid OTP");

const passwordSchema = (message = "Password must be 8 digits") =>
  z
    .string()
    .trim()
    .refine((value) => /^[0-9]{8}$/.test(value), message);

const tokenSchema = (message = "Invalid token") =>
  z.string().trim().min(1, message);

// 1. Register
export const RegisterSchema = z.object({
  phone: phoneSchema(),
});

// 2. Verify OTP
export const VerifyOtpSchema = z.object({
  phone: phoneSchema(),
  otp: otpSchema,
  token: tokenSchema(),
});

// 3. Confirm Password
export const ConfirmPasswordSchema = z.object({
  phone: phoneSchema(),
  password: passwordSchema(),
  token: tokenSchema(),
});

// 4. Login
export const LoginSchema = z.object({
  phone: phoneSchema(),
  password: passwordSchema(),
});

// 5. Forget Password
export const ForgetPasswordSchema = z.object({
  phone: phoneSchema("Invalid Phone Number."),
});

// 6. Verify OTP for Password Reset
export const VerifyOtpForPasswordSchema = z.object({
  phone: phoneSchema(),
  otp: otpSchema,
  token: tokenSchema(),
});

// 7. Reset Password
export const ResetPasswordSchema = z.object({
  token: tokenSchema("Token must not be empty."),
  phone: phoneSchema("Invalid Phone Number."),
  password: passwordSchema("Password must be 8 digits."),
});

// Inferred types
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type VerifyOtpInput = z.infer<typeof VerifyOtpSchema>;
export type ConfirmPasswordInput = z.infer<typeof ConfirmPasswordSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type ForgetPasswordInput = z.infer<typeof ForgetPasswordSchema>;
export type VerifyOtpForPasswordInput = z.infer<
  typeof VerifyOtpForPasswordSchema
>;
export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;
