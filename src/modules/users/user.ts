import { response } from "../../types";

export interface UserType {
  id: number;
  full_name: string;
  phone: string;
  avatar: string;
  email: string;
}

export interface RegisterParams {
  full_name: string;
  email: string;
  password: string;
  phone: string;
}

export interface GetRegister {
  user: UserType;
  accessToken: string;
}

export interface RegisterOutput extends response {
  data: GetRegister;
}

export interface UserLoginParams {
  email: string;
  password: string;
}

export interface UpdateUserParams {
  email?: string;
  full_name?: string;
  phone?: string;
}

export interface ChangePasswordParams {
  old_password: string;
  new_password: string;
}

export interface GetUsersOutput extends response {
  data: UserType;
}
