import {
  Controller,
  Get,
  Route,
  Request,
  Queries,
  Tags,
} from "tsoa";
import { inject } from "inversify";
import { TMDBClientService } from "./tmdb_client.service";
import { ExtendedRequest, ExtQuery, response } from "../../types";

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
      status: 201,
      message: req.__("default"),
    };
  }
}
