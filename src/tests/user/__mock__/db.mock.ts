export const mockUserModel = {
  findOne: jest.fn(),
  findByPk: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  destroy: jest.fn(),
};

export const mockApiToken = {
  destroy: jest.fn(),
  create: jest.fn(),
};

jest.mock("../../../db/db_Tables", () => ({
  User: mockUserModel,
  ApiToken: mockApiToken,
}));

jest.mock("../../../db/mysql", () => ({
  sequelize: {
    define: jest.fn(),
    authenticate: jest.fn().mockResolvedValue(undefined),
    sync: jest.fn().mockResolvedValue(undefined),
    close: jest.fn().mockResolvedValue(undefined),
  },
}));
