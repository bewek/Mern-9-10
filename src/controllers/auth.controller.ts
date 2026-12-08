import { type Request, type Response } from "express";

export const loginHandler = (req: Request, res: Response) => {
  const body = req.body;
  console.log(body);
  res.json(body);
};

export const registerHandler = (req: Request, res: Response) => {
  res.json("Register API");
};
