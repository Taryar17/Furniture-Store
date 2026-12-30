"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.confirmPassword = exports.verifyOtp = exports.register = void 0;
const register = async (req, res, next) => {
    res.status(200).json({ message: "register" });
};
exports.register = register;
const verifyOtp = async (req, res, next) => {
    res.status(200).json({ message: "verify otp" });
};
exports.verifyOtp = verifyOtp;
const confirmPassword = async (req, res, next) => {
    res.status(200).json({ message: "confirm password" });
};
exports.confirmPassword = confirmPassword;
const login = async (req, res, next) => {
    res.status(200).json({ message: "login" });
};
exports.login = login;
//# sourceMappingURL=authController.js.map