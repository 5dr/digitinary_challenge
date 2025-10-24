require("./__mock__/db.mock");

jest.mock("../../utils/helper", () => ({
  comparePasswords: jest.fn(),
}));

import { UsersService } from "../../modules/users/users.service";
import HttpException from "../../utils/httpException";
import { mockUserModel } from "./__mock__/db.mock";
import { mockValidation } from "./__mock__/validation.mock";

const helper = require("../../utils/helper");
const comparePasswords = helper.comparePasswords as jest.Mock;

describe("UsersService - changePassword", () => {
  let service: UsersService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new UsersService();
    service["usersValidation"] = mockValidation;
  });

  it("should change password successfully", async () => {
    const mockUser = {
      id: 1,
      password: "oldHashed",
      update: jest.fn().mockResolvedValue(true),
    };

    mockUserModel.findByPk.mockResolvedValue(mockUser);
    comparePasswords.mockResolvedValue(true);

    const result = await service.changePassword(
      {
        old_password: "123456",
        new_password: "oldHashed",
      },
      1
    );

    expect(mockValidation.changePassword).toHaveBeenCalled();
    expect(comparePasswords).toHaveBeenCalledWith("123456", "oldHashed");
    expect(mockUser.update).toHaveBeenCalledWith({ password: "oldHashed" });
    expect(result).toBeUndefined();
  });

  it("should throw error if user not found", async () => {
    mockUserModel.findByPk.mockResolvedValue(null);

    await expect(
      service.changePassword(
        {
          old_password: "123456",
          new_password: "abcdef",
        },
        20
      )
    ).rejects.toThrow(HttpException);
  });

  it("should throw error if old password is incorrect", async () => {
    const mockUser = {
      id: 1,
      password: "hashedOld",
    };

    mockUserModel.findByPk.mockResolvedValue(mockUser);
    (comparePasswords as jest.Mock).mockResolvedValue(false);

    await expect(
      service.changePassword(
        {
          old_password: "wrong",
          new_password: "abcdef",
        },
        1
      )
    ).rejects.toThrow(HttpException);
  });
});
