import cron from "node-cron";
import { fetchPM25ChiangMai } from "../services/ingestionService.js";
import { checkThreshold } from "../services/alertService.js";

export const startScheduler = () => {
  cron.schedule("*/15 * * * *", async () => {
    // ทุก 15 นาที
    console.log("Fetching PM2.5 readings...");
    const readings = await fetchPM25ChiangMai();
    const alerts = await checkThreshold(readings);
    if (alerts.length) console.log("Alerts generated:", alerts.length);
  });
};
