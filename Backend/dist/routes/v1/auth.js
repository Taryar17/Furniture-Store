"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = require("../../controllers/authController");
const validate_1 = require("../../middlewares/validate");
const authSchemas_1 = require("../../schemas/authSchemas");
const router = express_1.default.Router();
router.post("/register", (0, validate_1.validate)(authSchemas_1.registerSchema), authController_1.register);
router.post("/verify-otp", authController_1.verifyOtp);
router.post("/confirm-password", authController_1.confirmPassword);
router.post("/login", authController_1.login);
exports.default = router;
//# sourceMappingURL=auth.js.map