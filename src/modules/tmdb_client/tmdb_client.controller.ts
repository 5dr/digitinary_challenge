import { Controller, Get, Route, Request, Queries, Tags } from "tsoa";
import { inject } from "inversify";
import { TMDBClientService } from "./tmdb_client.service";
import { ExtendedRequest, ExtQuery, response } from "../../types";
import { GetMoviesFromTMDBQuery } from "./tmdb_client";

@Tags("tmdb")
@Route("tmdb")
export class TMDBClientController extends Controller {
  @inject(TMDBClientService)
  private readonly tmdbClientService: TMDBClientService;

  @Get("genre")
  public async syncGenreFromTMDB(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: ExtQuery
  ): Promise<response> {
    req.context.logger.info("syncGenreFromTMDB");

    await this.tmdbClientService.syncGenreFromTMDB();
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }

  @Get("movies")
  public async syncMoviesFromTMDB(
    @Request() req: ExtendedRequest,
    @Queries() queryParams: GetMoviesFromTMDBQuery
  ): Promise<response> {
    req.context.logger.info("syncMoviesFromTMDB");

    await this.tmdbClientService.syncMoviesFromTMDB(queryParams);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }
}
