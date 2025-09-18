import SensorReading from "../models/Reading.js";

// ดึงค่าล่าสุด
export const getLatestReading = async ({ location } = {}) => {
  const query = {};
  if (location) query.location = location;

  return await SensorReading.findOne(query).sort({ timestamp: -1 }).lean();
};

// ดึงประวัติ readings
export const getReadingHistory = async ({ start, end, location } = {}) => {
  const query = {};
  if (start) query.timestamp = { $gte: new Date(start) };
  if (end) query.timestamp = { ...query.timestamp, $lte: new Date(end) };
  if (location) query.location = location;

  return await SensorReading.find(query).sort({ timestamp: 1 }).lean();
};
