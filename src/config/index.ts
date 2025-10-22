import { Config } from "../types/config";
import dev from "./config.dev";
import tests from "./config.tests";
import production from "./config.production";

const env = process.env.NODE_ENV || "dev";

// tslint:disable-next-line: no-console
console.log("env", env);

const configFiles: any = {
  dev,
  tests,
  production,
};

const config: Config = configFiles[env];

export default config;
