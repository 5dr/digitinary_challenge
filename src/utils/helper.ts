const bcrypt = require("bcrypt");
import fs from "fs";
import path from "path";
import HttpException from "./httpException";

// const { Setting, Area, UserAddress } = db;

export const hashPassword = (password: string) => bcrypt.hashSync(password, 8);
export const comparePasswords = async (sPassword: string, hPassword: string) =>
  await bcrypt.compare(sPassword, hPassword);

export const generateRandomCode = (length: number) => {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += "0123456789".charAt(Math.floor(Math.random() * 10));
  }
  return result;
};

export const removeFile = (filename: string) => {
  try {
    const ext = path.extname(filename).toLowerCase();
    if (
      ext === ".jpg" ||
      ext === ".png" ||
      ext === ".jpeg" ||
      ext === ".webp"
    ) {
      fs.unlinkSync(`./public/images/${filename}`);
    } else {
      fs.unlinkSync(`./public/others/${filename}`);
    }
    return true;
  } catch (e) {
    return false;
  }
};

export const checkFile = (filename: string) => {
  try {
    const ext = path.extname(filename).toLowerCase();
    let flag: boolean = false;
    if (
      ext === ".jpg" ||
      ext === ".png" ||
      ext === ".jpeg" ||
      ext === ".webp"
    ) {
      flag = fs.existsSync(`./public/images/${filename}`);
    } else {
      flag = fs.existsSync(`./public/others/${filename}`);
    }
    return flag;
  } catch (e) {
    return false;
  }
};

export const checkAsyncErrorValidation = async (schema: any, params: any) => {
  try {
    const { error } = await schema.validateAsync(params);

    if (error)
      throw new HttpException(422, JSON.parse(error.details[0]?.message));
  } catch (error) {
    console.log({ error });
    if (error instanceof HttpException) throw error;
    throw new HttpException(422, JSON.parse(error.details[0]?.message));
  }
};

export const checkErrorValidation = (schema: any, params: any) => {
  try {
    const { error } = schema.validate(params);

    if (error)
      throw new HttpException(422, JSON.parse(error.details[0]?.message));
  } catch (error) {
    console.log({ error });
    if (error instanceof HttpException) throw error;
    throw new HttpException(422, JSON.parse(error.details[0]?.message));
  }
};

export const getPagingData = (allData: any, page: number, limit: number) => {
  const { count: totalItems, rows: data } = allData;
  const currentPage = page ? (limit ? Math.ceil(page / limit) : 0) : 0;
  const totalPages = limit ? Math.ceil(totalItems / limit) : 1;
  const all: any = { totalItems, data, totalPages, currentPage };

  return all;
};

export const round = (num: number, round: number) => {
  return Math.round(num * round) / round;
};
