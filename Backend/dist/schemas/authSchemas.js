"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    // Enforce a minimum length without silently capping password length.
    password: zod_1.z.string().min(8),
});
//# sourceMappingURL=authSchemas.js.map