import { NextFunction, Request, Response } from "express";
import { ValidateError } from "tsoa";
import { logger } from "../utils/logger";
import HttpException from "../utils/httpException";

function errorMiddleware(
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction
) {
  if (!error) next();
  logger.warn(error);
  let status = 500;
  let message = "Internal Server Error";
  let context = {};

  if (error instanceof ValidateError) {
    logger.warn(`Caught Validation Error for ${request.path}:`, error.fields);
    status = 422;
    message = "Validation Failed";
    context = { details: error?.fields };
  } else if (error instanceof HttpException) {
    const lang: string = request.getLocale();
    status = error.status || 500;
    message =
      status == 422
        ? error.message[lang]
        : request.__(error.message) || "Something went wrong"; ///الترجمه بتاعت الايروربتبقى هناا
    context = error.context || {};
  } else {
    context = { error };
  }

  response.status(status).send({
    flag: false,
    status,
    message,
    context,
  });
}

export default errorMiddleware;
