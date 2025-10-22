import { NextFunction, Request, Response } from "express";

function healthMiddleware(
  request: Request,
  response: Response,
  next: NextFunction
) {
  response.status(200).send({
    message: "ok",
  });
}

export default healthMiddleware;
