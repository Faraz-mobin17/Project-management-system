import { env } from "./config/env.js";
import express from "express";
import authRouter from "./routes/auth-route.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cors from "cors";
import { globalErrorHandler } from "./middlewares/error-handler-middleware.js";
import { NotFoundError } from "./utils/errors/app-error.js";
import compression from "compression";
import morgan from "morgan";
import cookieParser from "cookie-parser";

function createApp() {
  const app = express();

  if (env.NODE_ENV === "development") {
    app.use(morgan("dev"));
  }

  // Security headers
  app.use(helmet());

  // Rate limiting
  const limiter = rateLimit({
    max: 100,
    windowMs: 60 * 60 * 1000,
    message: "Too many request from this IP, please try again in an hour",
    legacyHeaders: false,
    standardHeaders: "draft-8",
    message: {
      error:
        "You have sent too many requests in a given amount of time. please try again later.",
    },
  });
  app.use("/api", limiter); // Apply to API routes only

  //   basic configs
  app.use(express.json({ limit: "16kb" }));

  // Prevent parameter pollution
  app.use(express.urlencoded({ extended: true, limit: "16kb" }));

  app.use(
    compression({
      threshold: 1024,
    }),
  );
  app.use(express.static("public"));
  app.use(cookieParser());
  //   cors configuration
  app.use(
    cors({
      origin: env.CROSS_ORIGIN?.split(",") || "http://localhost:5173/",
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      optionsSuccessStatus: 200,
    }),
  );

  app.get("/", (req, res) => {
    res.send("Hello World!");
  });
  app.get("/ping", (req, res) => {
    return res.status(200).json({ message: "pong", success: true });
  });

  app.use("/api/v1/auth/", authRouter);

  app.use(globalErrorHandler);

  return app;
}

export { createApp };
