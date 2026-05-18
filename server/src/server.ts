import { app } from "./app";
import config from "./config/dotenv";
import { initDb } from "./db";

const main = async () => {
  //db pool
  await initDb();

  app.listen(config.port, () => {
    console.log(` App listening on port ${config.port}`);
  });
};

main();
