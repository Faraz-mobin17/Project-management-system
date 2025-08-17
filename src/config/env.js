import dotenv from "dotenv";

function loadEnv() {
  // const result = dotenv.config({
  //   path: `${process.cwd()}/.env.${process.env.NODE_ENV}}`,
  // });
  const result = dotenv.config({
    path: `${process.cwd()}/.env`,
  });
  if (result.error) {
    throw new Error("Dot env not loaded");
  }
  console.log("dot env loaded successfully");
}

loadEnv();

export const env = {
  PORT: process.env.PORT ?? 8000,
  CROSS_ORIGIN: process.env.CROSS_ORIGIN,
  MONGO_URI: process.env.MONGO_URI,
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRY: process.env.ACCESS_TOKEN_EXPIRY,
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  REFRESH_TOKEN_EXPIRY: process.env.REFRESH_TOKEN_EXPIRY,
  MAIL_TRAP_SMTP_HOST: process.env.MAILTRAP_SMTP_HOST,
  MAIL_TRAP_SMTP_PORT: process.env.MAILTRAP_SMTP_PORT,
  MAIL_TRAP_SMTP_USER: process.env.MAILTRAP_SMTP_USER,
  MAIL_TRAP_SMTP_PASS: process.env.MAILTRAP_SMTP_PASS,
  NODE_ENV: process.env.NODE_ENV,
};
