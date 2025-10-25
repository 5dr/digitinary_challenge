import { getPagingData } from "../../utils/helper";
import { inject, injectable } from "inversify";
import db from "../../db/db_Tables";
import { GetMovies, GetMoviesQuery } from "./movie";
import { Op } from "sequelize";
import { MovieValidation } from "./movie.validation";
import { GenreType } from "../../types";
import redisClient from "../../config/redis";

const { Movie, Genre } = db;

@injectable()
export class MovieService {
  @inject(MovieValidation) private movieValidation: MovieValidation;

  public async getMovies({
    offset,
    limit,
    search,
    release_year,
    genre,
    adult,
  }: GetMoviesQuery): Promise<GetMovies> {
    this.movieValidation.getMovies({ release_year });

    const filter: {
      [Op.or]?: any;
      release_date?: {};
      adult?: boolean;
    } = {};

    const genreFilter: { name?: GenreType[] } = {};

    if (release_year) {
      filter.release_date = {
        [Op.between]: [`${release_year}-01-01`, `${release_year}-12-31`],
      };
    }
    (adult || adult == false) && (filter.adult = adult);

    genre && (genreFilter.name = genre);

    if (search) {
      filter[Op.or] = [
        { id: { [Op.like]: `%${search}%` } },
        { title: { [Op.like]: `%${search}%` } },
      ];
    }

    const cacheKey = `movies:${JSON.stringify({
      offset,
      limit,
      search,
      release_year,
      genre,
      adult,
    })}`;

    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      const parsed = JSON.parse(cachedData.toString());
      return parsed;
    }

    const movies = await Movie.findAndCountAll({
      where: filter,
      offset,
      limit,
      include: [
        {
          model: Genre,
          attributes: ["id", "name"],
          where: genreFilter,
          through: { attributes: [] },
        },
        {
          model: Genre,
          as: "AllGenres",
          attributes: ["id", "name"],
          through: { attributes: [] },
        },
      ],
      order: [["id", "DESC"]],
      distinct: true,
    });

    movies.rows = movies.rows.map((movie: any) => {
      const data = movie.toJSON();
      const allGenres = data.AllGenres || data.Genres || [];
      delete data.AllGenres;

      return {
        ...data,
        genres: allGenres.map((g: any) => g.name),
      };
    });

    const data: GetMovies = getPagingData(movies, offset, limit);

    await redisClient.set(cacheKey, JSON.stringify(data), { EX: 60 * 5 });

    return data;
  }
}
