export class CustomError extends Error {
  message: string;
  statusCode: number;

  constructor(data: { message: string; statusCode: number }) {
    super();
    this.message = data.message;
    this.statusCode = data.statusCode;
  }

  // constructor(message: string, statusCode: number) {
  //   super();
  //   this.message = message;
  //   this.statusCode = statusCode;
  // }
}
