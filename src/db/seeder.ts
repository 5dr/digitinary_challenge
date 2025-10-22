import { area, country, governorate } from "./../constant/kuwait.const";
import db from "./db_Tables";

const { Governorate, Area, Users } = db;

async function seed() {
  try {
    for await (const item of governorate) {
      await Governorate.create({
        ...item,
      });
    }
    for await (const item of area) {
      await Area.create({
        ...item,
      });
    }

    console.log("Seeder has been successfully.");
  } catch (error) {
    console.error("Unable to add Seeder:", error);
  }
}
seed();
