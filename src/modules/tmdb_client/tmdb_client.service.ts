import { inject, injectable } from "inversify";
import db from "../../db/db_Tables";
import { TMDBClientValidation } from "./tmdb_client.validation";
import { tmdbClient } from "../../helpers/tmdbClient.service";
import HttpException from "../../utils/httpException";

const { Genre } = db;

@injectable()
export class TMDBClientService {
  @inject(TMDBClientValidation)
  private readonly tmdbClientValidation: TMDBClientValidation;

  public async syncGenreFromTMDB() {
    try {
      const res = await tmdbClient.get("/genre/movie/list");
      const genres = res.data.genres;

      Genre.bulkCreate(genres);
    } catch (err) {
      console.error("Error fetching from TMDB:", err.message);
      throw new HttpException(404, "Error fetching from TMDB:", err.message);
    }
  }

}
