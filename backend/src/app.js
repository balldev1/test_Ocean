// app.js
import express from "express";
import cors from "cors";

import readingsRoutes from "./routes/readings.js";
import alertsRoutes from "./routes/alerts.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/readings", readingsRoutes);
app.use("/api/alerts", alertsRoutes);

export default app;
