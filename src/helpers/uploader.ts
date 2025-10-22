import { removeFile } from "../utils/helper";
import multer from "multer";
import path from "path";
import HttpException from "../utils/httpException";
import { NextFunction, Request, Response } from "express";
import { ExtendedRequest } from "../types";

const storage = multer.diskStorage({
  destination: function (_, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (
      ext === ".jpg" ||
      ext === ".png" ||
      ext === ".jpeg" ||
      ext === ".webp"
    ) {
      cb(null, "./public/images/");
    } else {
      cb(null, "./public/others/");
    }
  },
  filename: function (_, file, cb) {
    const fileName = `${path.basename(
      file.originalname,
      path.extname(file.originalname)
    )}-${Date.now()}${path.extname(file.originalname)}`;
    const removeSpace = fileName.split(" ").join("");
    cb(null, removeSpace);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fieldSize: 10 * 1024 * 1024,
  },
});

const onUploadingError = (req: Request) => {
  req.file && removeFile(req.file.filename);
};

export const uploadSingle = (
  req: ExtendedRequest,
  res: Response,
  next: NextFunction,
  field: string
) => {
  upload.single(field)(req, res, function (err) {
    if (err) {
      console.log({ err });

      onUploadingError(req);
      throw new HttpException(404, "Error......");
    }
    return next();
  });
};
