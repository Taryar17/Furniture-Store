"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const rateLimiter_1 = require("./middlewares/rateLimiter");
const health_1 = __importDefault(require("./routes/v1/health"));
const auth_1 = __importDefault(require("./routes/v1/auth"));
exports.app = (0, express_1.default)();
exports.app
    .use((0, morgan_1.default)("dev"))
    .use(express_1.default.urlencoded({ extended: true }))
    .use(express_1.default.json())
    .use((0, cors_1.default)())
    .use((0, helmet_1.default)())
    .use((0, compression_1.default)())
    .use(rateLimiter_1.rateLimiter);
exports.app.use("/api/v1", health_1.default);
exports.app.use("/api/v1", auth_1.default);
exports.app.use((error, req, res, next) => {
    const status = error.status || 500;
    const message = error.message || "Internal Server Error";
    const errorCode = error.code || "INTERNAL_SERVER_ERROR";
    res.status(status).json({ message, errorCode });
});
//# sourceMappingURL=app.js.map