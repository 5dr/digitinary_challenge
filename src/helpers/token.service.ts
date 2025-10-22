import { injectable } from "inversify";
import jwt from "jsonwebtoken";
import { Roles } from "../constant/roles";
import { default as config } from "../config";

interface JWTPayload {
  id: string;
  role?: Roles;
}
@injectable()
export class TokenService {
  private readonly secret: string = config.JWT.JWT_SECRET;
  generateJWT(payload: JWTPayload): string {
    return jwt.sign(payload, this.secret);
  }

  verifyJWT(token: string): JWTPayload {
    return jwt.verify(token, this.secret) as JWTPayload;
  }

  generateOTP(): string {
    // return Math.floor(1000 + Math.random() * 9000).toString();
    return "1234";
  }
}
