import express from "express";
import {
  validateRequestBody,
  validateRequestParams,
  validateRequestQuery,
} from "../../../middlewares/validate";

import { ChangeLanguageSchema } from "../../../validations/profileSchema";

import { changeLanguage } from "../../../controllers/api/profileController";

const router = express.Router();

router.get(
  "/change-language",
  validateRequestQuery(ChangeLanguageSchema),
  changeLanguage,
);

export default router;
