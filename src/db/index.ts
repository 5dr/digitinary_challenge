import db from "./db_Tables";

async function con() {
  try {
    await db.connection.sync({ alter: true });
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
}

con();
