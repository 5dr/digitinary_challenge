jest.mock("../../db/mysql", () => ({
  sequelize: {
    define: jest.fn(),
    authenticate: jest.fn().mockResolvedValue(undefined),
    sync: jest.fn().mockResolvedValue(undefined),
    close: jest.fn().mockResolvedValue(undefined),
  },
}));

jest.mock("../../db/db_Tables", () => {
  const mockUserModel = {
    findOne: jest.fn(),
    findByPk: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    destroy: jest.fn(),
  };

  const mockApiToken = {
    destroy: jest.fn(),
    create: jest.fn(),
  };

  return {
    User: mockUserModel,
    ApiToken: mockApiToken,
  };
});

import { UsersService } from "./users.service";
import HttpException from "../../utils/httpException";
import { UsersValidation } from "./user.validation";

import db from "../../db/db_Tables";
const mockUserModel = db.User;
const mockApiToken = db.ApiToken;

describe("UsersService", () => {
  let service: UsersService;
  let mockTokenService: any;
  let mockValidation: UsersValidation;

  beforeEach(() => {
    mockTokenService = {
      generateJWT: jest.fn(() => "fake-jwt-token"),
    };

    mockValidation = {
      register: jest.fn(),
      login: jest.fn(),
      updateUser: jest.fn(),
      changePassword: jest.fn(),
      imageProfile: jest.fn(),
    };

    jest.clearAllMocks();

    service = new UsersService();
    service["usersValidation"] = mockValidation;
    service["tokenService"] = mockTokenService;
  });

  it("should register a new user successfully", async () => {
    mockUserModel.findOne.mockResolvedValue(null);
    mockUserModel.create.mockResolvedValue({
      id: 1,
      email: "a@test.com",
      phone: "123",
      full_name: "A",
      password: "hashed",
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
