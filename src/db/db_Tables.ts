import ApiToken from "./models/api_tokens.model";
import Genre from "./models/genre.model";
import Movie from "./models/movie.model";
import MovieGenreRelation from "./models/movie_genre_relation.model";
import RateMovie from "./models/rate_movie.model";
import User from "./models/user.model";
import WatchList from "./models/watch_list.model";
import { sequelize } from "./mysql";

const db = {
  connection: sequelize,
  User: User,
  ApiToken: ApiToken,
  Genre: Genre,
  Movie: Movie,
  MovieGenreRelation: MovieGenreRelation,
  RateMovie: RateMovie,
  WatchList: WatchList,
};

///////// relation user and ApiToken
User.hasMany(ApiToken, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
ApiToken.belongsTo(User, { foreignKey: "user_id" });
///////// relation user and ApiToken

///////// relation Genre and Movie
Movie.belongsToMany(Genre, {
  through: MovieGenreRelation,
  foreignKey: "movie_id",
});
Genre.belongsToMany(Movie, {
  through: MovieGenreRelation,
  foreignKey: "genre_id",
});
Movie.belongsToMany(Genre, {
  through: MovieGenreRelation,
  foreignKey: "movie_id",
  as: "AllGenres",
});
///////// relation Genre and Movie

///////// relation user and RateMovie
User.hasMany(RateMovie, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
RateMovie.belongsTo(User, { foreignKey: "user_id" });
///////// relation user and RateMovie

///////// relation Movie and RateMovie
Movie.hasMany(RateMovie, {
  foreignKey: "movie_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
RateMovie.belongsTo(Movie, { foreignKey: "movie_id" });
///////// relation user and RateMovie

///////// relation user and WatchList
User.hasMany(WatchList, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
WatchList.belongsTo(User, { foreignKey: "user_id" });
///////// relation user and WatchList

///////// relation Movie and WatchList
Movie.hasMany(WatchList, {
  foreignKey: "movie_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
WatchList.belongsTo(Movie, { foreignKey: "movie_id" });
///////// relation user and WatchList
export default db;
