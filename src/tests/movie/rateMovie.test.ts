jest.mock("../../config/redis", () => ({
  keys: jest.fn(),
  del: jest.fn(),
}));

jest.mock("../../db/db_Tables", () => ({
  Movie: { findByPk: jest.fn() },
  RateMovie: { findOne: jest.fn(), create: jest.fn() },
}));

import { MovieService } from "../../modules/movie/movie.service";
import db from "../../db/db_Tables";
import redisClient from "../../config/redis";
import HttpException from "../../utils/httpException";

const mockMovie = db.Movie;
const mockRateMovie = db.RateMovie;

describe("MovieService - rateMovie", () => {
  let service: MovieService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new MovieService();
    (service as any).movieValidation = { rateMovie: jest.fn() };
  });

  it("should throw if movie not exist", async () => {
    mockMovie.findByPk.mockResolvedValue(null);

    await expect(service.rateMovie({ rate: 5 }, 1, 99)).rejects.toThrow(
      HttpException
    );
  });

  it("should create a new rate and clear cache", async () => {
    mockMovie.findByPk.mockResolvedValue({
      id: 1,
      vote_average: 5,
      vote_count: 1,
      update: jest.fn(),
    });

    mockRateMovie.findOne.mockResolvedValue(null);
    (redisClient.keys as jest.Mock).mockResolvedValue(["movies:{...}"]);

    await service.rateMovie({ rate: 4 }, 2, 1);

    expect(mockMovie.findByPk).toHaveBeenCalled();
    expect(redisClient.del).toHaveBeenCalled();
  });

  it("should update existing rate", async () => {
    mockMovie.findByPk.mockResolvedValue({
      id: 1,
      vote_average: 6,
      vote_count: 2,
      update: jest.fn(),
    });

    mockRateMovie.findOne.mockResolvedValue({ rate: 5 });

    await service.rateMovie({ rate: 7 }, 1, 1);
    expect(mockMovie.findByPk).toHaveBeenCalled();
  });
});
