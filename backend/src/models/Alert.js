import mongoose from "mongoose";

const AlertSchema = new mongoose.Schema({
  sensor_id: { type: String, required: true },
  location: { type: String, required: true },
  parameter: { type: String, default: "pm25" },
  value: { type: Number, required: true },
  threshold: { type: Number, required: true },
  message: { type: String, required: true },
  timestamp: { type: Date, required: true },
});

export default mongoose.model("Alert", AlertSchema);
