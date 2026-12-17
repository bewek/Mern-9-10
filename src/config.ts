import dotenv from "dotenv";
dotenv.config();

export const config = {
  APP_PORT: process.env.PORT,
  ENCRYPTION_KEY: process.env.ENCRYPTION_KEY,
  SALT_ROUND: Number(process.env.SALT_ROUND) ?? 10,
};
