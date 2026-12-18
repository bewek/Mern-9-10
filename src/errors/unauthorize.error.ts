import { CustomError } from "./custom.error";

export class Unauthorized extends CustomError {
  constructor(message = "Unauthorized") {
    super({ message, statusCode: 401 });
  }
}
