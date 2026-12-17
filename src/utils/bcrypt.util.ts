import { config } from "@/config";
import * as bcrypt from "bcrypt";

export const hashText = (plainText: string) => {
  console.log({ salt: config.SALT_ROUND });
  return bcrypt.hash(plainText, config.SALT_ROUND);
};

export const verifyHash = (plainText: string, hashedText: string) => {
  return bcrypt.compare(plainText, hashedText);
};
