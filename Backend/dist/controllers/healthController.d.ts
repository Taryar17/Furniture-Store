import { Request, Response, NextFunction } from "express";
interface CustomRequest extends Request {
    userId?: number;
}
export declare const healthCheck: (req: CustomRequest, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=healthController.d.ts.map