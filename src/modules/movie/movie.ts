import {
  ExtPaginationSearchQuery,
  GenreType,
  GetModel,
  response,
} from "../../types";

export interface MovieType {
  id: number;
  original_title: string;
  title: string;
  original_language: string;
  overview: string;
  adult: string;
  release_date: string;
  vote_average: string;
  vote_count: string;
  genres?: string[];
}

export interface GetMovies extends GetModel {
  data: MovieType[];
}

export interface GetMoviesOutput extends response {
  data: GetMovies;
}

export interface GetMoviesQuery extends ExtPaginationSearchQuery {
  release_year?: number;
  genre?: GenreType[];
  adult?: boolean;
}

export interface AddRateParams {
  rate: number;
}

export interface GetWatchListOutput extends response {
  data: MovieType[];
}
