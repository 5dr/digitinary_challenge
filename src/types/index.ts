import { Logger } from "pino";
import { Request } from "express";

export enum Lang {
  EN = "en",
  AR = "ar",
}

export interface Context {
  logger: Logger;
  userId?: string;
  role?: string;
}
export interface ExtendedRequest extends Request {
  context: Context;
}

export interface response {
  message?: string;
  status?: number;
  flag?: true;
}

export interface ExtQuery {
  lang?: Lang;
}

export interface ExtPaginationQuery extends ExtQuery {
  offset?: number;
  limit?: number;
}

export interface ExtPaginationSearchQuery extends ExtPaginationQuery {
  search?: string;
}

export interface GetModel {
  totalItems: number;
  totalPage: number;
  currentPage: number;
}

export enum GenreType {
  ADVENTURE = "Adventure",
  FANTASY = "Fantasy",
  ANIMATION = "Animation",
  DRAMA = "Drama",
  HORROR = "Horror",
  ACTION = "Action",
  COMEDY = "Comedy",
  HISTORY = "History",
  WESTERN = "Western",
  THRILLER = "Thriller",
  CRIME = "Crime",
  DOCUMENTARY = "Documentary",
  SCIENCE_FICTION = "Science Fiction",
  MYSTERY = "Mystery",
  MUSIC = "Music",
  ROMANCE = "Romance",
  FAMILY = "Family",
  WAR = "War",
  TV_MOVIE = "TV Movie",
}
