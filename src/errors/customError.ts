export class CustomError extends Error {
  public status: number;
  public errorData: object;

  constructor(status: number, message: string, errorData: object) {
    super(message);
    this.status = status;
    this.errorData = errorData;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class BadRequestError extends CustomError {
  constructor(message: string = "Bad Request", errorData: object = {}) {
    super(400, message, errorData);
  }
}

export class InternalServerError extends CustomError {
  constructor(message: string = "Internal Server Error", errorData: object = {}) {
    super(500, message, errorData);
  }
}
