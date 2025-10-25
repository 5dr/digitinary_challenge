import { getPagingData, round } from "../../utils/helper";
import { inject, injectable } from "inversify";
import db from "../../db/db_Tables";
import { AddRateParams, GetMovies, GetMoviesQuery, MovieType } from "./movie";
import { Op } from "sequelize";
import { MovieValidation } from "./movie.validation";
import { GenreType } from "../../types";
import redisClient from "../../config/redis";
import HttpException from "../../utils/httpException";

const { Movie, Genre, RateMovie, WatchList } = db;

@injectable()
export class MovieService {
  @inject(MovieValidation) private movieValidation: MovieValidation;

  public async getMovies(
    { offset, limit, search, release_year, genre, adult }: GetMoviesQuery,
    user_id: number
  ): Promise<GetMovies> {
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
      user_id,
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

    let watchListIds: number[] = [];
    const watchList = await WatchList.findAll({
      where: { user_id },
      attributes: ["movie_id"],
    });
    watchListIds = watchList.map((f: any) => f.movie_id);

    movies.rows = movies.rows.map((movie: any) => {
      const data = movie.toJSON();
      const allGenres = data.AllGenres || data.Genres || [];
      delete data.AllGenres;

      return {
        ...data,
        genres: allGenres.map((g: any) => g.name),
        is_favorite: watchListIds.includes(data.id),
      };
    });

    const data: GetMovies = getPagingData(movies, offset, limit);

    await redisClient.set(cacheKey, JSON.stringify(data), { EX: 60 * 5 });

    return data;
  }

  public async rateMovie(
    { rate }: AddRateParams,
    user_id: number,
    movie_id: number
  ): Promise<void> {
    this.movieValidation.rateMovie({ rate });

    const movie = await Movie.findByPk(movie_id);
    if (!movie) throw new HttpException(404, "movie_not_Exist");

    const rateMovie = await RateMovie.findOne({ where: { movie_id, user_id } });

    if (rateMovie) {
      let totalRate = movie.vote_count * movie.vote_average;
      totalRate -= rateMovie.rate;
      totalRate += rate;

      await movie.update({
        vote_average: round(totalRate / movie.vote_count, 1000),
      });
    } else {
      let totalRate = movie.vote_count * movie.vote_average;
      totalRate += rate;

      await movie.update({
        vote_average: round(totalRate / (movie.vote_count + 1), 1000),
        vote_count: movie.vote_count + 1,
      });

      await RateMovie.create({ movie_id, user_id, rate });
    }

    const keys = await redisClient.keys("movies:*");
    for (const key of keys) {
      await redisClient.del(key);
    }
  }

  public async addWatchList(user_id: number, movie_id: number): Promise<void> {
    const movie = await Movie.findByPk(movie_id);
    if (!movie) throw new HttpException(404, "movie_not_Exist");

    const watchList = await WatchList.findOne({ where: { movie_id, user_id } });
    if (watchList) throw new HttpException(404, "movie_already_in_WatchList");

    await WatchList.create({ movie_id, user_id });

    const keys = await redisClient.keys(`movies:*"user_id":${user_id}*`);
    for (const key of keys) await redisClient.del(key);
  }
  public async removeWatchList(
    user_id: number,
    movie_id: number
  ): Promise<void> {
    await WatchList.destroy({ where: { user_id, movie_id } });

    const keys = await redisClient.keys(`movies:*"user_id":${user_id}*`);
    for (const key of keys) await redisClient.del(key);
  }

  public async getWatchList(user_id: number): Promise<MovieType[]> {
    const favorites = await WatchList.findAll({
      where: { user_id },
      include: [
        {
          model: Movie,
          include: [
            {
              model: Genre,
              attributes: ["id", "name"],
              through: { attributes: [] },
            },
          ],
        },
      ],
    });

    return favorites.map((fav: any) => {
      const movie = fav.movie.toJSON();
      const genres = movie.genres?.map((g: any) => g.name) || [];

      return {
        ...movie,
        genres,
      };
    });
  }
}
