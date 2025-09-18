import mongoose from "mongoose";

const ReadingSchema = new mongoose.Schema({
  sensor_id: { type: String, required: true },
  location: { type: String, required: true },
  parameter: { type: String, default: "pm25" },
  value: { type: Number, required: true },
  unit: { type: String, default: "µg/m³" },
  timestamp: { type: Date, required: true },
});

export default mongoose.model("Reading", ReadingSchema);
