import {
  checkAsyncErrorValidation,
  checkErrorValidation,
} from "./../../utils/helper";
import Joi from "joi";
import joiConst from "../../constant/joi.const";
import { injectable } from "inversify";
import {} from "./movie";

@injectable()
export class MovieValidation {
  public getMovies(params: { release_year: number }) {
    const schema = Joi.object({
      release_year: Joi.number()
        .integer()
        .optional()
        .min(1888)
        .max(new Date().getFullYear())
        .messages(joiConst),
    }).options({ abortEarly: true });

    checkErrorValidation(schema, params);
  }
}
