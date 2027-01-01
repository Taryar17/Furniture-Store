import express from "express";
import path from "path";
import helmet from "helmet";
import compression from "compression";
import cors from "cors";
import morgan from "morgan";
import { rateLimiter } from "./middlewares/rateLimiter";
import { Request, Response } from "express";
import healthRoutes from "./routes/v1/health";
import authRoutes from "./routes/v1/web/auth";
import profileRoutes from "./routes/v1/api/user";
import userRoutes from "./routes/v1/admin/user";
import { auth } from "./middlewares/auth";
import { authorise } from "./middlewares/authorise";
import cookieParser from "cookie-parser";
import i18next from "i18next";
import Backend from "i18next-fs-backend";
import middleware from "i18next-http-middleware";

export const app = express();

var whitelist = ["http://localhost:5173"];
var corsOptions = {
  origin: function (
    origin: any,
    callback: (err: Error | null, origin?: any) => void,
  ) {
    if (!origin) return callback(null, true);
    if (whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};

app
  .use(morgan("dev"))
  .use(express.urlencoded({ extended: true }))
  .use(express.json())
  .use(cookieParser())
  .use(cors(corsOptions))
  .use(helmet())
  .use(compression())
  .use(rateLimiter);

i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    backend: {
      loadPath: path.join(process.cwd(), "src/locales/{{lng}}/{{ns}}.json"),
    },
    detection: {
      order: ["querystring", "cookie"],
      caches: ["cookie"],
    },
    fallbackLng: "en",
    preload: ["en", "mm"],
  });
app.use(middleware.handle(i18next));

app.use("/api/v1", healthRoutes);
app.use("/api/v1", authRoutes);
app.use("/api/v1/admins", auth, userRoutes);
app.use("/api/v1", profileRoutes);

app.use((error: any, req: Request, res: Response, next: Function) => {
  const status = error.status || 500;
  const message = error.message || "Internal Server Error";
  const errorCode = error.code || "INTERNAL_SERVER_ERROR";
  const errorDetails = error.details || [];
  res.status(status).json({ message, errorCode, errorDetails });
});
