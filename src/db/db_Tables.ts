import ApiToken from "./models/api_tokens.model";
import Genre from "./models/genre.model";
import Movie from "./models/movie.model";
import MovieGenreRelation from "./models/movie_genre_relation.model";
import User from "./models/user.model";
import { sequelize } from "./mysql";

const db = {
  connection: sequelize,
  User: User,
  ApiToken: ApiToken,
  Genre: Genre,
  Movie: Movie,
  MovieGenreRelation: MovieGenreRelation,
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

export default db;
