import { NextFunction, Request, Response } from "express";
import { z } from "zod";
/** Validate request data with a Zod schema and pass parsed data to the handler. */
export declare const validate: (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
//# sourceMappingURL=validate.d.ts.map