import { Roles } from "./../../constant/roles";
import { ExtQuery, ExtendedRequest, response } from "./../../types/index";
import {
  Body,
  Controller,
  Get,
  Post,
  Route,
  Request,
  Security,
  Queries,
  Tags,
  Put,
  Delete,
} from "tsoa";
import {
  ChangePasswordParams,
  GetUsersOutput,
  RegisterOutput,
  RegisterParams,
  UpdateUserParams,
  UserLoginParams,
} from "./user";
import { UsersService } from "./users.service";
import express from "express";
import { inject } from "inversify";

@Tags("users")
@Route("users")
export class UsersController extends Controller {
  @inject(UsersService)
  private readonly usersService: UsersService;

  @Post("register")
  public async register(
    @Request() req: ExtendedRequest,
    @Body() requestBody: RegisterParams,
    @Queries() queryParams: ExtQuery
  ): Promise<RegisterOutput> {
    req.context.logger.info("register");
    this.setStatus(201);
    const data = await this.usersService.register(requestBody);
    return {
      data,
      flag: true,
      status: 201,
      message: req.__("default"),
    };
  }

  @Post("login")
  public async login(
    @Request() req: ExtendedRequest,
    @Body() requestBody: UserLoginParams,
    @Queries() queryParams: ExtQuery
  ): Promise<RegisterOutput> {
    req.context.logger.info("login");
    const data = await this.usersService.login(requestBody);
    return {
      data,
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Post("logout")
  public async logout(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: ExtQuery
  ): Promise<response> {
    req.context.logger.info("logout");

    const user_id = parseInt(req.context.userId);
    await this.usersService.logout(user_id);

    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Put("")
  public async updateUser(
    @Request() req: ExtendedRequest,
    @Body() requestBody: UpdateUserParams,
    @Queries() queryParams: ExtQuery
  ): Promise<response> {
    req.context.logger.info("Update User");
    const id = parseInt(req.context.userId);
    await this.usersService.updateUser(requestBody, id);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Put("changePassword")
  public async changePassword(
    @Request() req: ExtendedRequest,
    @Body() requestBody: ChangePasswordParams,
    @Queries() queryParams: ExtQuery
  ): Promise<response> {
    req.context.logger.info("change Password");
    const id = parseInt(req.context.userId);
    await this.usersService.changePassword(requestBody, id);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Get("profile")
  public async getUser(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: ExtQuery
  ): Promise<GetUsersOutput> {
    req.context.logger.info("get User");
    const id = parseInt(req.context.userId);
    const data = await this.usersService.getUser(id);
    return {
      data,
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Delete("")
  public async deleteUser(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: ExtQuery
  ): Promise<response> {
    req.context.logger.info("delete User");
    const userId = parseInt(req.context.userId);

    await this.usersService.deleteUser(userId);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Put("imageProfile")
  public async imageProfile(
    @Request() req: ExtendedRequest,
    @Body() requestBody: { avatar: string },
    @Queries() queryParams: ExtQuery
  ): Promise<response> {
    req.context.logger.info("image Profile User");
    const id = parseInt(req.context.userId);
    await this.usersService.imageProfile(requestBody, id);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }
}
