import { ConflictError } from "@/errors/conflict.error";
import { NotFound } from "@/errors/notFound.error";
import { Unauthorized } from "@/errors/unauthorize.error";
import { User } from "@/interfaces/user.interface";
import { hashText, verifyHash } from "@/utils/bcrypt.util";
import { LoginType, RegiterType } from "@/validations/auth.validation";

const users: Array<User> = [];

export const findUserByEmail = async (email: string) => {
  const existUser = users.find((user) => user.email == email);
  return existUser;
};

export const registerUser = async (data: RegiterType) => {
  const existUser = await findUserByEmail(data.email);
  if (existUser) {
    throw new ConflictError("Email address already exist");
  }
  const hashPassword = await hashText(data.password);

  const afterHash = { ...data, password: hashPassword };
  users.push(afterHash);

  return { ...afterHash, password: "" };
};

export const login = async (data: LoginType) => {
  const existUser = await findUserByEmail(data.email);
  if (!existUser) {
    throw new NotFound("User does not exist");
  }

  const isPaswordMatch = await verifyHash(data.password, existUser.password);
  if (!isPaswordMatch) throw new Unauthorized("Email/Password does not match");

  return "Login Success";
};
