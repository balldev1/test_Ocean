import SensorReading from "../models/Reading.js";
import axios from "axios";

const OPENAQ_API_KEY = process.env.OPENAQ_API_KEY;
const LOCATION_ID = 225579;

export const fetchPM25ChiangMai = async () => {
  try {
    const locationRes = await axios.get(
      `https://api.openaq.org/v3/locations/${LOCATION_ID}/latest`,
      { headers: { "X-API-Key": OPENAQ_API_KEY } }
    );

    const results = locationRes.data.results;
    // console.log("1");
    if (!results || results.length === 0) return [];
    // console.log("2");

    const readings = [];

    for (const sensor of results) {
      const sensorId = sensor.sensorsId;

      const sensorRes = await axios.get(
        `https://api.openaq.org/v3/sensors/${sensorId}`,
        { headers: { "X-API-Key": OPENAQ_API_KEY } }
      );

      const sensorData = sensorRes.data.results[0];
      if (!sensorData) continue;
      // console.log("3");

      if (sensorData.parameter?.name.toLowerCase() === "pm25") {
        const reading = {
          sensor_id: sensorId.toString(),
          location: results[0].location || "Chiang Mai",
          parameter: "pm25",
          value: sensor.value,
          unit: sensorData.parameter.units || "µg/m³",
          timestamp: new Date(sensor.datetime.utc),
        };
        // console.log("4");

        const created = await SensorReading.create(reading);
        readings.push(reading);
        console.log("PM2.5 reading saved:", created);
      }
    }
    // console.log("5");

    return readings;
  } catch (err) {
    console.error("Failed to fetch PM2.5:", err.response?.data || err.message);
    return [];
  }
};
