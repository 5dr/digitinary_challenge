import {
  checkAsyncErrorValidation,
  checkErrorValidation,
} from "./../../utils/helper";
import Joi from "joi";
import joiConst from "../../constant/joi.const";
import { injectable } from "inversify";
import {
  ChangePasswordParams,
  RegisterParams,
  UpdateUserParams,
  UserLoginParams,
} from "./user";

@injectable()
export class UsersValidation {
  public register(registerParams: RegisterParams) {
    const schema = Joi.object({
      full_name: Joi.string().trim().required().messages(joiConst),
      email: Joi.string().trim().email().required().messages(joiConst),
      phone: Joi.string().trim().required().messages(joiConst),
      password: Joi.string()
        .trim()
        .min(6)
        .max(50)
        .required()
        .messages(joiConst),
    }).options({ abortEarly: true });

    checkErrorValidation(schema, registerParams);
  }

  public login(loginParams: UserLoginParams) {
    const schema = Joi.object({
      email: Joi.string().trim().email().required().messages(joiConst),
      password: Joi.string().trim().min(6).required().messages(joiConst),
    }).options({ abortEarly: true });

    checkErrorValidation(schema, loginParams);
  }


  public updateUser(updateUserParams: UpdateUserParams) {
    const schema = Joi.object({
      email: Joi.string().trim().email().optional().messages(joiConst),
      full_name: Joi.string().trim().optional().messages(joiConst),
      phone: Joi.string().trim().optional().messages(joiConst),
    }).options({ abortEarly: true });

    checkErrorValidation(schema, updateUserParams);
  }

  public imageProfile(imageProfileParams: { avatar: string }) {
    const schema = Joi.object({
      avatar: Joi.string().uri().trim().required().messages(joiConst),
    }).options({ abortEarly: true });

    checkErrorValidation(schema, imageProfileParams);
  }

  public changePassword(changePasswordParams: ChangePasswordParams) {
    const schema = Joi.object({
      old_password: Joi.string()
        .trim()
        .min(6)
        .max(50)
        .required()
        .messages(joiConst),
      new_password: Joi.string()
        .trim()
        .min(6)
        .max(50)
        .required()
        .messages(joiConst),
    }).options({ abortEarly: true });

    checkErrorValidation(schema, changePasswordParams);
  }
}
