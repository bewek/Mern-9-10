import { ConflictError } from "@/errors/conflict.error";
import { NotFound } from "@/errors/notFound.error";
import { User } from "@/interfaces/user.interface";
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
  const text = "Hello";
  const encryptedText = encrypt(text);
  const decryptedText = decrypt(encryptedText);

  const hashedText = await hashText(text);
  const isMatch = await verifyHash("hello", hashedText);
  return res.json({ encryptedText, decryptedText, hashedText, isMatch });
  throw new NotFound();
  const body = req.body;
  console.log(body);
  res.json(body);
};

export const registerHandler = async (req: Request, res: Response) => {
  const body: RegiterType = req.body;

  // const existUser = users.find((user) => user.email == body.email);
  // console.log({ existUser });

  const existUser = users.some((user) => user.email == body.email);
  if (existUser) {
    throw new ConflictError("Email address already exist");
  }

  users.push(body);
  res.json(body);
};

export const getAllUsersHandler = (req: Request, res: Response) => {
  res.json({ users });
};
