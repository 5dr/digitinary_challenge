require("./__mock__/db.mock");

import { UsersService } from "../../modules/users/users.service";
import HttpException from "../../utils/httpException";
import { mockUserModel } from "./__mock__/db.mock";

describe("UsersService - getUser", () => {
  let service: UsersService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new UsersService();
  });

  it("should get user successfully", async () => {
    const mockUser = {
      id: 1,
      email: "test@test.com",
      full_name: "Test User",
      phone: "123456789",
      avatar: "avatar.jpg",
    };

    mockUserModel.findOne.mockResolvedValue(mockUser);

    const result = await service.getUser(1);

    expect(mockUserModel.findOne).toHaveBeenCalledWith({
      where: { id: 1 },
      attributes: ["id", "email", "full_name", "phone", "avatar"],
    });
    expect(result).toEqual(mockUser);
  });

  it("should throw error if user not found", async () => {
    mockUserModel.findOne.mockResolvedValue(null);

    await expect(service.getUser(20)).rejects.toThrow(HttpException);
  });
});