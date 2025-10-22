import { injectable } from "inversify";
import { ExtendedRequest } from "../../types";

@injectable()
export class FilesService {
  public uploadSingle = (req: ExtendedRequest, field: string) => {};
}
