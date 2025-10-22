import ApiToken from "./models/api_tokens.model";
import User from "./models/user.model";
import { sequelize } from "./mysql";

const db = {
  connection: sequelize,
  User: User,
  ApiToken: ApiToken,
};

///////// relation user and ApiToken
User.hasMany(ApiToken, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
ApiToken.belongsTo(User, { foreignKey: "user_id" });
///////// relation user and ApiToken

export default db;
