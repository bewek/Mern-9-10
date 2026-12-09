import { CustomError } from "./custom.error";

export class NotFound extends CustomError {
  constructor(message = "Resource Not Found") {
    super({ message: message, statusCode: 404 });
  }
}
