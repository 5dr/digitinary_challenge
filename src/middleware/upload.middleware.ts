import { NextFunction, Request, Response } from "express";
import { uploadSingle } from "../helpers/uploader";
import { ExtendedRequest } from "../types";

function uploadMiddleware(
  request: ExtendedRequest,
  response: Response,
  next: NextFunction
) {
  uploadSingle(request, response, next, "img");
}

export default uploadMiddleware;
