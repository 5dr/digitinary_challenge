import { I18n } from "i18n";
import path from "path";

const i18n = new I18n({
  locales: ["en", "ar"],
  defaultLocale: "en",
  directory: path.join(__dirname, "/locales"),
  fallbacks: { "ar-*": "ar" },
  updateFiles: true,
  syncFiles: true,
  objectNotation: true,
  queryParameter: "lang",
});

export default i18n;
