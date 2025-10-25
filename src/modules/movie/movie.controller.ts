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
import { GetMoviesOutput, GetMoviesQuery } from "./movie";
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

    const data = await this.movieService.getMovies(queryParams);

    return {
      data,
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }
}
