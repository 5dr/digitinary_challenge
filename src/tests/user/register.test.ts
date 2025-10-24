require("./__mock__/db.mock");

import { UsersService } from "../../modules/users/users.service";
import HttpException from "../../../src/utils/httpException";
import { mockApiToken, mockUserModel } from "./__mock__/db.mock";
import { mockValidation } from "./__mock__/validation.mock";
import { mockTokenService } from "./__mock__/tokenService.mock";

describe("UsersService - register", () => {
  let service: UsersService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new UsersService();
    service["usersValidation"] = mockValidation;
    service["tokenService"] = mockTokenService as any;
  });

  it("should register a new user successfully", async () => {
    mockUserModel.findOne.mockResolvedValue(null);
    mockUserModel.create.mockResolvedValue({
      id: 1,
      email: "a@test.com",
      full_name: "A",
    });

    const result = await service.register({
      email: "a@test.com",
      password: "123456",
      full_name: "A",
      phone: "123",
    });

    expect(result.user.id).toBe(1);
    expect(mockValidation.register).toHaveBeenCalled();
    expect(mockTokenService.generateJWT).toHaveBeenCalled();
    expect(mockApiToken.create).toHaveBeenCalled();
  });

  it("should throw error if user already exists", async () => {
    mockUserModel.findOne.mockResolvedValue({ id: 1 });
    await expect(
      service.register({
        email: "a@test.com",
        password: "123456",
        full_name: "A",
        phone: "123",
      })
    ).rejects.toThrow(HttpException);
  });
});
