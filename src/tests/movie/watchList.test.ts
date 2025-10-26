jest.mock("../../config/redis", () => ({
  keys: jest.fn(),
  del: jest.fn(),
}));

jest.mock("../../db/db_Tables", () => ({
  Movie: { findByPk: jest.fn() },
  WatchList: {
    findOne: jest.fn(),
    create: jest.fn(),
    destroy: jest.fn(),
    findAll: jest.fn(),
  },
  Genre: {},
}));

import { MovieService } from "../../modules/movie/movie.service";
import db from "../../db/db_Tables";
import redisClient from "../../config/redis";
import HttpException from "../../utils/httpException";

const { Movie, WatchList } = db;

describe("MovieService - WatchList", () => {
  let service: MovieService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new MovieService();
  });

  it("should add movie to watchlist and clear cache", async () => {
    Movie.findByPk.mockResolvedValue({ id: 1 });
    WatchList.findOne.mockResolvedValue(null);
    (redisClient.keys as jest.Mock).mockResolvedValue(["movies:user:1"]);

    await service.addWatchList(1, 1);

    expect(WatchList.create).toHaveBeenCalled();
    expect(redisClient.del).toHaveBeenCalled();
  });

  it("should throw if movie already in watchlist", async () => {
    Movie.findByPk.mockResolvedValue({ id: 1 });
    WatchList.findOne.mockResolvedValue({ id: 1 });

    await expect(service.addWatchList(1, 1)).rejects.toThrow(HttpException);
  });

  it("should remove movie and clear cache", async () => {
    (redisClient.keys as jest.Mock).mockResolvedValue(["movies:user:1"]);
    await service.removeWatchList(1, 1);

    expect(WatchList.destroy).toHaveBeenCalledWith({
      where: { user_id: 1, movie_id: 1 },
    });
  });

  it("should return user watchlist movies", async () => {
    WatchList.findAll.mockResolvedValue([
      {
        movie: {
          toJSON: () => ({
            id: 1,
            title: "Test Movie",
            genres: [{ name: "Drama" }],
          }),
        },
      },
    ]);

    const result = await service.getWatchList(1);
    expect(result[0].genres).toEqual(["Drama"]);
  });
});
