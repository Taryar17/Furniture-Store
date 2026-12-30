import { Request, Response, NextFunction } from "express";
interface CustomRequest extends Request {
    userId?: number;
}
export declare const check: (req: CustomRequest, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=check.d.ts.map