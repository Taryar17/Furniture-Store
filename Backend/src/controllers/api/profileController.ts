import { Request, Response, NextFunction } from "express";

interface CustomRequest extends Request {
  userId?: number;
}

export const changeLanguage = (
  req: CustomRequest,
  res: Response,
  next: NextFunction,
) => {
  const { lng } = req.query;
  res.cookie("i18next", lng);
  res.status(200).json({ message: req.t("changeLan", { lang: lng }) });
};
