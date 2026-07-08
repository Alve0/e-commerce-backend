import app from "./app";
import config from "./config";
import { prisma } from "./lib/prisma";

async function main() {
  try {
    app.listen(config.port, () => {
      prisma.$connect().then(() => {
        console.log("Connected to the database");
      });
      console.log(`Example app listening on port <%= config.port %>`);
    });
  } catch (err) {
    console.log(err);
  }
}

main();
