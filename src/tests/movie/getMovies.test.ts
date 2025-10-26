jest.mock("../../config/redis", () => ({
  get: jest.fn(),
  set: jest.fn(),
  keys: jest.fn(),
  del: jest.fn(),
}));

jest.mock("../../db/db_Tables", () => ({
  Movie: { findAndCountAll: jest.fn() },
  Genre: {},
  WatchList: { findAll: jest.fn() },
}));

import { MovieService } from "../../modules/movie/movie.service";
import db from "../../db/db_Tables";
import redisClient from "../../config/redis";

const mockMovies = db.Movie;
const mockWatchList = db.WatchList;

describe("MovieService - getMovies", () => {
  let service: MovieService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new MovieService();
    (service as any).movieValidation = { getMovies: jest.fn() };
  });

  it("should return cached data if exists", async () => {
    (redisClient.get as jest.Mock).mockResolvedValue(
      JSON.stringify({ count: 1 })
    );

    const result = await service.getMovies({}, 1);
    expect(redisClient.get).toHaveBeenCalled();
    expect(result).toEqual({ count: 1 });
  });

  it("should fetch from DB and cache if no cache exists", async () => {
    (redisClient.get as jest.Mock).mockResolvedValue(null);
    mockMovies.findAndCountAll.mockResolvedValue({
      rows: [
        {
          toJSON: () => ({
            id: 1,
            title: "Test Movie",
            AllGenres: [{ name: "Action" }],
          }),
        },
      ],
      count: 1,
    });

    mockWatchList.findAll.mockResolvedValue([{ movie_id: 1 }]);

    const result = await service.getMovies({}, 5);
    expect(redisClient.set).toHaveBeenCalled();
  });

  it("should filter movies by release_year", async () => {
    (redisClient.get as jest.Mock).mockResolvedValue(null);
    mockMovies.findAndCountAll.mockResolvedValue({ rows: [], count: 0 });
    mockWatchList.findAll.mockResolvedValue([]);

    await service.getMovies({ release_year: 2025 }, 1);
    expect(mockMovies.findAndCountAll).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          release_date: expect.any(Object),
        }),
      })
    );
  });

  it("should filter movies by adult flag", async () => {
    (redisClient.get as jest.Mock).mockResolvedValue(null);
    mockMovies.findAndCountAll.mockResolvedValue({ rows: [], count: 0 });
    mockWatchList.findAll.mockResolvedValue([]);

    await service.getMovies({ adult: true }, 1);
    expect(mockMovies.findAndCountAll).toHaveBeenCalled();
  });
});
