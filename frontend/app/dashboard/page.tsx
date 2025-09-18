"use client";

import { useEffect, useState } from "react";
import { fetchLatest, fetchAlerts } from "../../lib/api";

export default function DashboardPage() {
  const [latest, setLatest] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const latestData = await fetchLatest();
        setLatest(latestData);

        const alertsData = await fetchAlerts();
        setAlerts(alertsData);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h2>Latest PM2.5 Reading</h2>
      {latest ? (
        <p>
          <b>{latest.value}</b> {latest.unit} at{" "}
          {new Date(latest.timestamp).toLocaleString()}
        </p>
      ) : (
        <p>Loading...</p>
      )}

      <h2>Recent Alerts</h2>
      {alerts.length > 0 ? (
        <ul>
          {alerts.map((a) => (
            <li key={a._id}>
              ⚠️ {a.message} ({new Date(a.timestamp).toLocaleString()})
            </li>
          ))}
        </ul>
      ) : (
        <p>No alerts.</p>
      )}
    </div>
  );
}
