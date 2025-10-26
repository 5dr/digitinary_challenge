jest.mock("../../config/redis", () => ({
  keys: jest.fn(),
  del: jest.fn(),
}));

jest.mock("../../db/db_Tables", () => ({
  Movie: { findByPk: jest.fn() },
  WatchList: {
    findOne: jest.fn(),
    create: jest.fn(),
  },
}));

import { MovieService } from "../../modules/movie/movie.service";
import db from "../../db/db_Tables";
import redisClient from "../../config/redis";
import HttpException from "../../utils/httpException";

const { Movie, WatchList } = db;

describe("MovieService - addWatchList", () => {
  let service: MovieService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new MovieService();
  });

  it("should add movie to watchlist and clear cache", async () => {
    (Movie.findByPk as jest.Mock).mockResolvedValue({ id: 1 });
    (WatchList.findOne as jest.Mock).mockResolvedValue(null);
    (redisClient.keys as jest.Mock).mockResolvedValue([
      'movies:{"user_id":1,"genre":["Action"]}',
      'movies:{"user_id":1}',
    ]);

    await service.addWatchList(1, 1);

    expect(Movie.findByPk).toHaveBeenCalledWith(1);
    expect(WatchList.create).toHaveBeenCalledWith({ movie_id: 1, user_id: 1 });
    expect(redisClient.del).toHaveBeenCalledTimes(2);
  });

  it("should throw error if movie not found", async () => {
    (Movie.findByPk as jest.Mock).mockResolvedValue(null);

    await expect(service.addWatchList(1, 99)).rejects.toThrow(HttpException);
    expect(WatchList.create).not.toHaveBeenCalled();
  });

  it("should throw error if movie already in watchlist", async () => {
    (Movie.findByPk as jest.Mock).mockResolvedValue({ id: 1 });
    (WatchList.findOne as jest.Mock).mockResolvedValue({ id: 5 });

    await expect(service.addWatchList(1, 1)).rejects.toThrow(HttpException);
    expect(WatchList.create).not.toHaveBeenCalled();
  });

  it("should clear no cache if no keys found", async () => {
    (Movie.findByPk as jest.Mock).mockResolvedValue({ id: 1 });
    (WatchList.findOne as jest.Mock).mockResolvedValue(null);
    (redisClient.keys as jest.Mock).mockResolvedValue([]);

    await service.addWatchList(2, 10);

    expect(redisClient.del).not.toHaveBeenCalled();
    expect(WatchList.create).toHaveBeenCalledWith({ movie_id: 10, user_id: 2 });
  });
});
