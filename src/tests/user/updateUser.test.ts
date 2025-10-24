require("./__mock__/db.mock");

import { UsersService } from "../../modules/users/users.service";
import HttpException from "../../utils/httpException";
import { mockUserModel } from "./__mock__/db.mock";
import { mockValidation } from "./__mock__/validation.mock";

describe("UsersService - updateUser", () => {
  let service: UsersService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new UsersService();
    service["usersValidation"] = mockValidation;
  });

  it("should update user successfully", async () => {
    const mockUser = {
      id: 1,
      email: "a@test.com",
      full_name: "Old Name",
      update: jest.fn().mockResolvedValue(true),
    };

    mockUserModel.findByPk.mockResolvedValue(mockUser);
    mockValidation.updateUser.mockReturnValue(undefined);

    const result = await service.updateUser({ full_name: "New Name" }, 1);

    expect(mockValidation.updateUser).toHaveBeenCalled();
    expect(mockUser.update).toHaveBeenCalledWith({ full_name: "New Name" });

    expect(result).toBeUndefined();
  });

  it("should throw error if user not found", async () => {
    mockUserModel.findByPk.mockResolvedValue(null);

    await expect(
      service.updateUser({ full_name: "Test" }, 20)
    ).rejects.toThrow(HttpException);
  });
});