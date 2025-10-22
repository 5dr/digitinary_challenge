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

export enum StaticPageType {
  ABOUT = "about",
  FAQS = "faqs",
  PRIVACY = "Privacy",
}

export enum RequestsType {
  ONLINE_COURSE = "online_course",
  SHORT_COURSE = "short_course",
  STUDY_ABROAD = "study_abroad",
}
