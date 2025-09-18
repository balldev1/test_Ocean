import { Router } from "express";
import {
  getLatestReading,
  getReadingHistory,
} from "../services/readingService.js";

const router = Router();

// GET /api/readings/latest?location=ChiangMai
router.get("/latest", async (req, res) => {
  try {
    const latest = await getLatestReading(req.query); // ส่ง query ให้ service
    res.json(latest || null);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch latest reading" });
  }
});

// GET /api/readings/history?start=2025-09-01&end=2025-09-18&location=ChiangMai
router.get("/history", async (req, res) => {
  try {
    const readings = await getReadingHistory(req.query); // ส่ง query ให้ service
    res.json(readings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reading history" });
  }
});

export default router;
