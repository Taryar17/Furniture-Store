"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.check = void 0;
const check = (req, res, next) => {
    const err = new Error("Token has expired.");
    err.status = 401;
    err.code = "TOKEN_EXPIRED";
    return next(err);
    req.userId = 12345;
    next();
};
exports.check = check;
//# sourceMappingURL=check.js.map