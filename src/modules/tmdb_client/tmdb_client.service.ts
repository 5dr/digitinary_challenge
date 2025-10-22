import { inject, injectable } from "inversify";
import db from "../../db/db_Tables";
import { TMDBClientValidation } from "./tmdb_client.validation";
import { tmdbClient } from "../../helpers/tmdbClient.service";
import HttpException from "../../utils/httpException";
import { GetMoviesFromTMDBQuery } from "./tmdb_client";

const { Genre, Movie, MovieGenreRelation } = db;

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

  public async syncMoviesFromTMDB({ page }: GetMoviesFromTMDBQuery) {
    try {
      const res = await tmdbClient.get("/movie/popular", { params: { page } });
      const movies = res.data.results;

      for (const movie of movies) {
        await Movie.upsert(movie);

        if (Array.isArray(movie.genre_ids) && movie.genre_ids.length) {
          const genres = await Genre.findAll({
            where: { id: movie.genre_ids },
          });
          
          const movieInstance = await Movie.findByPk(movie.id);
          await movieInstance?.setGenres(genres);
        }
      }
    } catch (err) {
      console.error("Error fetching from TMDB:", err.message);
      throw new HttpException(404, "Error fetching from TMDB:", err.message);
    }
  }
}
