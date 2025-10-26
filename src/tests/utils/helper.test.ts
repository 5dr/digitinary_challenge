jest.mock("bcrypt", () => ({
  hashSync: jest.fn(),
  compareSync: jest.fn(),
  hash: jest.fn(),
  compare: jest.fn(),
}));

import fs from "fs";
import path from "path";
import {
  round,
  getPagingData,
  removeFile,
  checkErrorValidation,
} from "../../utils/helper";
import HttpException from "../../utils/httpException";

jest.mock("fs");
jest.mock("path");

describe("helper.ts", () => {
  it("should round correctly", () => {
    expect(round(5.1234, 100)).toBe(5.12);
  });

  it("should get paging data correctly", () => {
    const movies = { count: 10, rows: [1, 2, 3, 4, 5] };
    const result = getPagingData(movies as any, 0, 5);
    expect(result.totalItems).toBe(10);
    expect(result.totalPages).toBe(2);
    expect(result.data.length).toBe(5);
  });

  describe("removeFile", () => {
    it("should delete from images folder if it's an image", () => {
      (path.extname as jest.Mock).mockReturnValue(".jpg");
      const unlinkSpy = jest.spyOn(fs, "unlinkSync").mockReturnValueOnce();

      const result = removeFile("test.jpg");

      expect(unlinkSpy).toHaveBeenCalledWith("./public/images/test.jpg");
      expect(result).toBe(true);
    });

    it("should delete from others folder if it's not an image", () => {
      (path.extname as jest.Mock).mockReturnValue(".pdf");
      const unlinkSpy = jest.spyOn(fs, "unlinkSync").mockReturnValueOnce();

      const result = removeFile("doc.pdf");

      expect(unlinkSpy).toHaveBeenCalledWith("./public/others/doc.pdf");
      expect(result).toBe(true);
    });

    it("should return false if unlink throws", () => {
      (path.extname as jest.Mock).mockReturnValue(".jpg");
      jest.spyOn(fs, "unlinkSync").mockImplementationOnce(() => {
        throw new Error("failed");
      });

      const result = removeFile("broken.jpg");
      expect(result).toBe(false);
    });
  });
});
