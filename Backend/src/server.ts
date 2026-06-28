import app from "./app";
import { env } from "./config/env";
import { initializeDatabase } from "./migrations/201349910003-create-table";

const startServer = async () => {
  await initializeDatabase();
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
};

startServer();