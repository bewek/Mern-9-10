import { CustomError } from "./custom.error";

export class ConflictError extends CustomError {
  constructor(message = "Conflict") {
    super({ message, statusCode: 409 });
  }
}
