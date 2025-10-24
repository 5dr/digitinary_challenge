require("./__mock__/db.mock");

import { UsersService } from "../../modules/users/users.service";
import HttpException from "../../utils/httpException";
import { mockUserModel } from "./__mock__/db.mock";
import { mockValidation } from "./__mock__/validation.mock";

describe("UsersService - imageProfile", () => {
  let service: UsersService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new UsersService();
    service["usersValidation"] = mockValidation;
  });

  it("should update profile image successfully", async () => {
    const mockUser = {
      id: 1,
      email: "test@test.com",
      update: jest.fn().mockResolvedValue(true),
    };

    const imageParams = { avatar: "new-avatar.jpg" };

    mockUserModel.findByPk.mockResolvedValue(mockUser);
    mockValidation.imageProfile.mockReturnValue(undefined);

    await service.imageProfile(imageParams, 1);

    expect(mockValidation.imageProfile).toHaveBeenCalledWith(imageParams);
    expect(mockUserModel.findByPk).toHaveBeenCalledWith(1);
    expect(mockUser.update).toHaveBeenCalledWith(imageParams);
  });

  it("should throw error if user not found", async () => {
    mockUserModel.findByPk.mockResolvedValue(null);

    await expect(
      service.imageProfile({ avatar: "test.jpg" }, 999)
    ).rejects.toThrow(HttpException);
  });
});
