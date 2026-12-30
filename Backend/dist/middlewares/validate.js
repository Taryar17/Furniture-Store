"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
/** Validate request data with a Zod schema and pass parsed data to the handler. */
const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "Validation failed",
            errors: result.error.issues.map((issue) => ({
                path: issue.path.join("."),
                message: issue.message,
            })),
        });
    }
    req.body = result.data;
    return next();
};
exports.validate = validate;
//# sourceMappingURL=validate.js.map