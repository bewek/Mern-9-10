import express, { Application } from "express";
import router from "./routes";

export const getServer = () => {
  const app: Application = express();
  app.use(express.json()).use("/api/v1", router);
  return app;
};
