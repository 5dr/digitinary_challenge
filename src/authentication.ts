import db from "./db/db_Tables";
import { TokenService } from "./helpers/token.service";
import { ExtendedRequest } from "./types";
import HttpException from "./utils/httpException";

const { ApiToken, User } = db;

export const expressAuthentication = async (
  request: ExtendedRequest,
  securityName: string,
  scopes?: string[]
): Promise<boolean> => {
  if (securityName === "jwt") {
    const token = request.headers?.["authorization"];

    if (!token) {
      throw new HttpException(401, "No_token_provided");
    }
    const tokenService = new TokenService();
    try {
      const decoded = tokenService.verifyJWT(token);

      if (decoded.role) {
        let authorized = false;
        for (const scope of scopes) {
          if (decoded.role.includes(scope)) {
            authorized = true;
          }
        }
        if (!authorized)
          throw new HttpException(403, "not_authorized_not_allowed");
        request.context.role = decoded.role;
      }
      if (decoded.id) {
        const accessToken = await ApiToken.findOne({
          where: {
            user_id: decoded.id,
            accessToken: token,
          },
        });

        if (!accessToken)
          throw new HttpException(402, "not_authorized_old_Token");

        const user = await User.findByPk(decoded.id);
        if (!user) throw new HttpException(404, "User_not_Exist");
        if (!user.isVerified)
          throw new HttpException(403, "This_User_is_not_Verified");
        if (user.isDeleted)
          throw new HttpException(403, "This_User_is_Deleted");
      }
      request.context.userId = decoded.id;
      return decoded ? true : false;
    } catch (error) {
      console.log({ error });
      if (error instanceof HttpException) throw error;
      throw new HttpException(401, "not_authorized");
    }
  }
};
