import { config } from "@/config";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

export const key = Buffer.from(String(config.ENCRYPTION_KEY), "hex");

export const encrypt = (text: string) => {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([
    cipher.update(text, "utf-8"),
    cipher.final(),
  ]);

  const authTag = cipher.getAuthTag();

  return `${iv.toString("hex")}:${authTag.toString("hex")}:${encrypted.toString("hex")}`;
};

export const decrypt = (encryptedText: string) => {
  const [ivHex, authHex, encryptedHex] = encryptedText.split(":");
  const decipher = createDecipheriv(
    "aes-256-gcm",
    key,
    Buffer.from(ivHex, "hex"),
  );
  decipher.setAuthTag(Buffer.from(authHex, "hex"));
  const decryptedTex = Buffer.concat([
    decipher.update(Buffer.from(encryptedHex, "hex")),
    decipher.final(),
  ]);
  return decryptedTex.toString("utf-8");
};
