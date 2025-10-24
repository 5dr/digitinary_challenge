require("./__mock__/db.mock");

import { UsersService } from "../../modules/users/users.service";
import HttpException from "../../utils/httpException";
import { mockUserModel } from "./__mock__/db.mock";

describe("UsersService - deleteUser", () => {
  let service: UsersService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new UsersService();
  });

  it("should delete user successfully", async () => {
    const mockUser = {
      id: 1,
      email: "test@test.com",
      update: jest.fn().mockResolvedValue(true),
    };

    mockUserModel.findByPk.mockResolvedValue(mockUser);
    mockUserModel.update.mockResolvedValue([1]);

    await service.deleteUser(1);

    expect(mockUserModel.findByPk).toHaveBeenCalledWith(1);
    expect(mockUser.update).toHaveBeenCalledWith({ isDeleted: true });
  });

  it("should throw error if user not found", async () => {
    mockUserModel.findByPk.mockResolvedValue(null);

    await expect(service.deleteUser(999)).rejects.toThrow(HttpException);
  });
});
