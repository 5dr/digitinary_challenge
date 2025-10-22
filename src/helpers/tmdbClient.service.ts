import { default as config } from "../config";
import axios from "axios";

const api_key: string = config.TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export const tmdbClient = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key,
    language: "en-US",
  },
});
