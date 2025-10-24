require("./__mock__/db.mock");

jest.mock("../../utils/helper", () => ({ comparePasswords: jest.fn() }));

import { UsersService } from "../../modules/users/users.service";
import HttpException from "../../utils/httpException";
import { mockUserModel } from "./__mock__/db.mock";
import { mockTokenService } from "./__mock__/tokenService.mock";
import { mockValidation } from "./__mock__/validation.mock";
import { comparePasswords } from "../../utils/helper";

describe("UsersService - login", () => {
  let service: UsersService;

  beforeEach(() => {
    jest.clearAllMocks();

    service = new UsersService();
    service["usersValidation"] = mockValidation;
    service["tokenService"] = mockTokenService as any;
  });

  it("should login successfully with correct credentials", async () => {
    const mockUser = {
      id: 1,
      email: "a@test.com",
      password: "hashed",
      full_name: "A",
      phone: "123",
      isDeleted: false,
      isVerified: true,
      avatar: "avatar.png",
    };

    mockUserModel.findOne.mockResolvedValue(mockUser);
    (comparePasswords as jest.Mock).mockResolvedValue(true);

    const result = await service.login({
      email: "a@test.com",
      password: "123456",
    });

    expect(mockValidation.login).toHaveBeenCalled();
    expect(mockUserModel.findOne).toHaveBeenCalled();
    expect(mockTokenService.generateJWT).toHaveBeenCalled();
    expect(result.accessToken).toBe("fake-jwt-token");
    expect(result.user.email).toBe("a@test.com");
  });

  it("should throw error if user not found", async () => {
    mockUserModel.findOne.mockResolvedValue(null);

    await expect(
      service.login({ email: "notfound@test.com", password: "123456" })
    ).rejects.toThrow(HttpException);

    expect(mockUserModel.findOne).toHaveBeenCalled();
    expect(mockTokenService.generateJWT).not.toHaveBeenCalled();
  });

  it("should throw error if password is invalid", async () => {
    const mockUser = {
      id: 1,
      email: "a@test.com",
      password: "hashed",
      isVerified: true,
    };

    mockUserModel.findOne.mockResolvedValue(mockUser);
    (comparePasswords as jest.Mock).mockResolvedValue(false);

    await expect(
      service.login({ email: "a@test.com", password: "wrongpass" })
    ).rejects.toThrow(HttpException);

    expect(mockTokenService.generateJWT).not.toHaveBeenCalled();
  });

  it("should throw error if user is deleted", async () => {
    const mockUser = {
      id: 1,
      email: "a@test.com",
      password: "hashed",
      isDeleted: true,
      isVerified: true,
    };

    mockUserModel.findOne.mockResolvedValue(mockUser);
    (comparePasswords as jest.Mock).mockResolvedValue(true);

    await expect(
      service.login({ email: "a@test.com", password: "123456" })
    ).rejects.toThrow(HttpException);
  });

  it("should throw error if user is not verified", async () => {
    const mockUser = {
      id: 1,
      email: "a@test.com",
      password: "hashed",
      isDeleted: false,
      isVerified: false,
    };

    mockUserModel.findOne.mockResolvedValue(mockUser);
    (comparePasswords as jest.Mock).mockResolvedValue(true);

    await expect(
      service.login({ email: "a@test.com", password: "123456" })
    ).rejects.toThrow(HttpException);
  });
});
