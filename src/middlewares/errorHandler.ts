import { Request, Response, NextFunction } from "express";
import { ValidateError } from "tsoa";

interface CustomError extends Error {
  status?: number;
}

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  /*
   *  TSOA Validation Error
   *  - catches any error during the argument validation phase
   *  - meaning that it checks the payload of the request to see if it is similar to the expected payload and type from the schema
   *  - if not, will throw a validation error even before it reaches the controller
   */
  if (err instanceof ValidateError) {
    console.warn(`Caught Validation Error for ${req.path}:`, err.fields);
    res.status(422).json({
      message: "TSOA Validation Error",
      details: err.fields,
    });
  }
  /*
   *  Custom Error
   *  - catches any error that is an instance of CustomError
   *  - Any error that is thrown in your code, Express will catch this error and pass it to the first error handling middleware it finds
   *  - in this case, its only in the main app.ts file
   */
  console.error(err.stack);
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ error: message });
};
