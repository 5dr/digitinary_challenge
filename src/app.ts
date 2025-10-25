import bodyParser from "body-parser";
import express, { Express, NextFunction, Response } from "express";
import * as swaggerUI from "swagger-ui-express";
import * as swaggerJson from "./swagger.json";
import cors from "cors";
import { default as config } from "./config";
import i18n from "./i18n.config";
import { v4 as uuidv4 } from "uuid";
import { iocContainer } from "./ioc";
import expressPinoLogger from "express-pino-logger";
import { Logger } from "pino";
import { logger } from "./utils/logger";
import errorMiddleware from "./middleware/error.middleware";
import healthMiddleware from "./middleware/health.middleware";
import { redocHandler } from "./middleware/redoc.middleware";
import { ExtendedRequest } from "./types";
import { RegisterRoutes } from "./routes/routes";

import { UsersController } from "./modules/users/users.controller";
import { UsersService } from "./modules/users/users.service";
import { UsersValidation } from "./modules/users/user.validation";
import { TokenService } from "./helpers/token.service";
import { FilesController } from "./modules/files/files.controller";
import { FilesService } from "./modules/files/files.service";
import { TMDBClientController } from "./modules/tmdb_client/tmdb_client.controller";
import { TMDBClientService } from "./modules/tmdb_client/tmdb_client.service";
import { TMDBClientValidation } from "./modules/tmdb_client/tmdb_client.validation";
import { MovieController } from "./modules/movie/movie.controller";
import { MovieService } from "./modules/movie/movie.service";
import { MovieValidation } from "./modules/movie/movie.validation";

const port = config.PORT || 8080;

export default class App {
  private server: Express;
  logger: Logger = logger;
  constructor() {
    this.init();
  }

  private setMiddleware() {
    this.server.use(cors());
    this.server.use(i18n.init);
    this.server.use(expressPinoLogger({ logger, genReqId: () => uuidv4() }));

    // Use body parser to read sent json payloads
    this.server.use(bodyParser.urlencoded({ extended: true }));
    this.server.use(bodyParser.json());

    this.server.get("/api/swagger", (req, res) => res.send(swaggerJson));

    this.server.get("/", (req, res) => {
      return res.status(200).send({
        message: req.__("hello"),
      });
    });

    this.server.use(
      ["/openapi", "/api-docs", "/swagger"],
      swaggerUI.serve,
      swaggerUI.setup(swaggerJson)
    );

    this.server.use("/docs", redocHandler);
    this.server.use("/health", healthMiddleware);

    const contextMiddleware = (
      req: ExtendedRequest,
      res: Response,
      next: NextFunction
    ) => {
      const child = logger.child({ requestId: req.id });
      this.logger = child;
      const context = {
        logger: child,
      };
      req.context = context;
      next();
    };

    this.server.use(contextMiddleware);
  }

  private initializeStatic() {
    this.server.use(express.static("./public/images"));
    this.server.use(express.static("./public/others"));
  }

  private createServer() {
    this.server = express();
  }

  private initializeErrorHandling() {
    this.server.use(errorMiddleware);
  }

  private async init(): Promise<void> {
    this.createServer();
    this.setupIoc();
    this.initializeStatic();
    this.setMiddleware();
    this.registerRoutes();
    this.initializeErrorHandling();
  }

  registerRoutes() {
    RegisterRoutes(this.server);
  }

  private setupIoc() {
    iocContainer.bind(UsersController).toSelf();
    iocContainer.bind(UsersService).toSelf().inSingletonScope();
    iocContainer.bind(UsersValidation).toSelf().inSingletonScope();

    iocContainer.bind(TMDBClientController).toSelf();
    iocContainer.bind(TMDBClientService).toSelf().inSingletonScope();
    iocContainer.bind(TMDBClientValidation).toSelf().inSingletonScope();

    iocContainer.bind(MovieController).toSelf();
    iocContainer.bind(MovieService).toSelf().inSingletonScope();
    iocContainer.bind(MovieValidation).toSelf().inSingletonScope();

    iocContainer.bind(FilesController).toSelf();
    iocContainer.bind(FilesService).toSelf().inSingletonScope();

    iocContainer.bind(TokenService).toSelf().inSingletonScope();
  }

  start() {
    this.server.listen(port, () =>
      logger.info(`tmdb app listening at http://localhost:${port}`)
    );
  }
}
