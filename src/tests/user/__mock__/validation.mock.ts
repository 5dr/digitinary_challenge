import { UsersValidation } from "../../../modules/users/user.validation";

export const mockValidation: jest.Mocked<UsersValidation> = {
  register: jest.fn(),
  login: jest.fn(),
  updateUser: jest.fn(),
  changePassword: jest.fn(),
  imageProfile: jest.fn(),
};
