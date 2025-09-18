import mongoose from "mongoose";
import app from "./app.js";
import { fetchPM25ChiangMai } from "./services/ingestionService.js";
import { startScheduler } from "./jobs/scheduler.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://mongodb:27017/ocean";

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    console.log("Fetching initial PM2.5 for Chiang Mai...");

    await fetchPM25ChiangMai();

    startScheduler();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
