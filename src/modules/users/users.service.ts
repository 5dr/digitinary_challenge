import { comparePasswords } from "./../../utils/helper";
import { Roles } from "./../../constant/roles";
import { TokenService } from "./../../helpers/token.service";
import { inject, injectable } from "inversify";
import db from "../../db/db_Tables";
import {
  ChangePasswordParams,
  GetRegister,
  RegisterParams,
  UpdateUserParams,
  UserLoginParams,
  UserType,
} from "./user";
import { UsersValidation } from "./user.validation";
import HttpException from "../../utils/httpException";
import { Op } from "sequelize";

const { User, ApiToken } = db;

@injectable()
export class UsersService {
  @inject(UsersValidation) private readonly usersValidation: UsersValidation;
  @inject(TokenService) private readonly tokenService: TokenService;

  public async register(params: RegisterParams): Promise<GetRegister> {
    this.usersValidation.register(params);

    const checkUser = await User.findOne({
      where: { [Op.or]: [{ email: params.email }, { phone: params.phone }] },
    });
    if (checkUser) throw new HttpException(404, "This_User_is_already_Exist");

    const user = await User.create(params);

    const token = this.tokenService.generateJWT({
      id: user.id,
      role: Roles.USER,
    });

    await ApiToken.destroy({
      where: { user_id: user.id },
    });
    await ApiToken.create({
      user_id: user.id,
      accessToken: token,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        username: user.username,
        avatar: user.avatar,
      },
      accessToken: token,
    };
  }

  public async login({
    email,
    password,
  }: UserLoginParams): Promise<GetRegister> {
    this.usersValidation.login({ email, password });

    const user = await User.findOne({
      where: { email },
    });

    if (!user) throw new HttpException(404, "This_User_is_not_Exist");

    const isMatch = await comparePasswords(password, user.password);
    if (!isMatch) throw new HttpException(403, "Incorrect_Password");

    if (user.isDeleted) throw new HttpException(403, "This_User_is_Deleted");
    if (!user.isVerified)
      throw new HttpException(403, "This_User_is_not_Verified");

    const token = this.tokenService.generateJWT({
      id: user.id,
      role: Roles.USER,
    });

    await ApiToken.destroy({
      where: { user_id: user.id },
    });

    await ApiToken.create({
      user_id: user.id,
      accessToken: token,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        username: user.username,
        avatar: user.avatar,
      },
      accessToken: token,
    };
  }

  public async logout(user_id: number): Promise<void> {
    await ApiToken.destroy({ where: { user_id } });
  }

  public async updateUser(params: UpdateUserParams, id: number): Promise<void> {
    this.usersValidation.updateUser(params);

    const user = await User.findByPk(id);
    if (!user) throw new HttpException(404, "User_not_Exist");

    user.update(params);
  }

  public async changePassword(
    changePasswordParams: ChangePasswordParams,
    id: number
  ): Promise<void> {
    this.usersValidation.changePassword(changePasswordParams);

    const user = await User.findByPk(id);
    if (!user) throw new HttpException(404, "User_not_Exist");

    const isMatch = await comparePasswords(
      changePasswordParams.old_password,
      user.password
    );
    if (!isMatch) throw new HttpException(403, "Incorrect_Password");

    user.update({ password: changePasswordParams.new_password });
  }

  public async deleteUser(id: number): Promise<void> {
    const user = await User.findByPk(id);
    if (!user) throw new HttpException(404, "User_not_Exist");

    User.update({ isDeleted: true });

    // User.update({ isDeleted: true }, { where: { id } });
  }

  public async getUser(id: number): Promise<UserType> {
    const user = await User.findOne({
      where: { id },
      attributes: ["id", "email", "username", "phone", "avatar"],
    });

    if (!user) throw new HttpException(404, "User_not_Exist");

    return user;
  }

  public async imageProfile(
    imageProfileParams: { avatar: string },
    id: number
  ): Promise<void> {
    this.usersValidation.imageProfile(imageProfileParams);

    const user = await User.findByPk(id);
    if (!user) throw new HttpException(404, "User_not_Exist");

    user.update(imageProfileParams);
  }
}
