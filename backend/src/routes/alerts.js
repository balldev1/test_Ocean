import { Router } from "express";
import Alert from "../models/Alert.js";

const router = Router();

// GET /api/alerts
router.get("/", async (req, res) => {
  try {
    const alerts = await Alert.find().sort({ timestamp: -1 }).limit(50);
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch alerts" });
  }
});

router.get("/latest", async (req, res) => {
  try {
    const latest = await Alert.findOne().sort({ timestamp: -1 });
    res.json(latest);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch latest alert" });
  }
});

export default router;
