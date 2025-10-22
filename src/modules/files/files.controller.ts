import { removeFile } from "./../../utils/helper";
import { Roles } from "./../../constant/roles";
import {
  Post,
  Route,
  Request,
  Controller,
  Middlewares,
  Tags,
  Security,
  Delete,
  Queries,
  Path,
  Body,
} from "tsoa";
import { ExtQuery, ExtendedRequest, response } from "../../types";
import { UploadFileOutput } from "./files";
import uploadMiddleware from "../../middleware/upload.middleware";
import { default as config } from "../../config";

@Tags("files")
@Route("files")
export class FilesController extends Controller {
  @Post("uploadFile")
  @Middlewares(uploadMiddleware)
  public async uploadFile(
    @Request() req: ExtendedRequest
  ): Promise<UploadFileOutput> {
    console.log(config.ENV, config.HOST, config.PORT);

    const url =
      config.ENV != "dev"
        ? `https://${config.HOST}/${req.file?.filename}`
        : `http://${config.HOST}:${config.PORT}/${req.file?.filename}`;

    return {
      url,
      flag: true,
      status: 200,
      message: "OK.",
    };
  }

  @Security("jwt", [Roles.ADMIN, Roles.USER])
  @Delete("{url}")
  public async removeFile(
    @Request() req: ExtendedRequest,
    @Body() requestBody: { url: string },
    @Queries() queryParams: ExtQuery
  ): Promise<response> {
    req.context.logger.info("remove File");
    removeFile(requestBody.url.split("/")[3]);
    return {
      flag: true,
      status: 200,
      message: req.__("default"),
    };
  }
}
