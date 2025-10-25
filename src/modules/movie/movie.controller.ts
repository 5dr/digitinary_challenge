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
  Path,
} from "tsoa";
import {
  AddRateParams,
  GetMoviesOutput,
  GetMoviesQuery,
  GetWatchListOutput,
} from "./movie";
import { inject } from "inversify";
import { MovieService } from "./movie.service";

@Tags("movies")
@Route("movies")
export class MovieController extends Controller {
  @inject(MovieService)
  private readonly movieService: MovieService;

  @Security("jwt", [Roles.USER])
  @Get("")
  public async getMovies(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: GetMoviesQuery
  ): Promise<GetMoviesOutput> {
    req.context.logger.info("get Movies");
    const user_id = parseInt(req.context.userId);

    const data = await this.movieService.getMovies(queryParams, user_id);

    return {
      data,
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Post("rate/{movie_id}")
  public async rateMovie(
    @Request() req: ExtendedRequest,
    @Body() requestBody: AddRateParams,
    @Queries() queryParams: ExtQuery,
    @Path() movie_id: number
  ): Promise<response> {
    req.context.logger.info("rateMovie");
    const user_id = parseInt(req.context.userId);

    await this.movieService.rateMovie(requestBody, user_id, movie_id);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Post("watchList/{movie_id}")
  public async addWatchList(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: ExtQuery,
    @Path() movie_id: number
  ): Promise<response> {
    req.context.logger.info("addWatchList");
    const user_id = parseInt(req.context.userId);

    await this.movieService.addWatchList(user_id, movie_id);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Delete("watchList/{movie_id}")
  public async removeWatchList(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: ExtQuery,
    @Path() movie_id: number
  ): Promise<response> {
    req.context.logger.info("removeWatchList");
    const user_id = parseInt(req.context.userId);

    await this.movieService.removeWatchList(user_id, movie_id);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Security("jwt", [Roles.USER])
  @Get("watchList")
  public async getWatchList(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: ExtQuery
  ): Promise<GetWatchListOutput> {
    req.context.logger.info("getWatchList");
    const user_id = parseInt(req.context.userId);

    const data = await this.movieService.getWatchList(user_id);

    return {
      data,
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }
}
