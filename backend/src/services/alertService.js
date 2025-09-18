import Alert from "../models/Alert.js";

// ตั้ง threshold ของ PM2.5
const THRESHOLD_PM25 = 35;

export const checkThreshold = async (readings) => {
  const alerts = [];

  for (const reading of readings) {
    if (reading.parameter === "pm25" && reading.value > THRESHOLD_PM25) {
      const alert = {
        sensor_id: reading.sensor_id,
        location: reading.location,
        parameter: reading.parameter,
        value: reading.value,
        threshold: THRESHOLD_PM25,
        message: `PM2.5 level exceeded safe threshold: ${reading.value} > ${THRESHOLD_PM25}`,
        timestamp: new Date(),
      };
      // บันทึกลง MongoDB
      const saved = await Alert.create(alert);
      alerts.push(saved);
    }
  }

  return alerts;
};
