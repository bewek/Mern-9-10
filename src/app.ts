import express, { Application } from "express";
import router from "./routes";
import errorMiddleware from "./middleware/error.middleware";

export const getServer = () => {
  const app: Application = express();
  app.use(express.json()).use("/api/v1", router).use(errorMiddleware);
  return app;
};
