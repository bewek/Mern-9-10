import { ConflictError } from "@/errors/conflict.error";
import { NotFound } from "@/errors/notFound.error";
import { User } from "@/interfaces/user.interface";
import { login, registerUser } from "@/services/auth.services";
import { hashText, verifyHash } from "@/utils/bcrypt.util";
import { decrypt, encrypt, key } from "@/utils/encryption.util";
import { RegiterType } from "@/validations/auth.validation";
import { type Request, type Response } from "express";

// const users: User[] = [];
const users: Array<User> = [];

// const users=[
//   {
//     "name": "Chiranjibi",
//     "email": "chiranjibi@codeedinc.com",
//     "password": "password1234"
//   }
// ]

export const loginHandler = async (req: Request, res: Response) => {
  const loginUser = await login(req.body);
  res.json(loginUser);
};

export const registerHandler = async (req: Request, res: Response) => {
  const body: RegiterType = req.body;
  const user = await registerUser(body);
  res.json(user);
};

export const getAllUsersHandler = (req: Request, res: Response) => {
  res.json({ users });
};
