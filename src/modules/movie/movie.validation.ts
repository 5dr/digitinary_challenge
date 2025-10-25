import {
  checkAsyncErrorValidation,
  checkErrorValidation,
} from "./../../utils/helper";
import Joi from "joi";
import joiConst from "../../constant/joi.const";
import { injectable } from "inversify";
import { AddRateParams } from "./movie";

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

  public rateMovie(params: AddRateParams) {
    const schema = Joi.object({
      rate: Joi.number().min(0).max(10).required().messages(joiConst),
    }).options({ abortEarly: true });

    checkErrorValidation(schema, params);
  }
}
