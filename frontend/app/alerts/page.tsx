"use client";

import { useEffect, useState } from "react";
import { fetchAlerts } from "../../lib/api";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchAlerts("Chiang Mai");
        setAlerts(data);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h2>Air Quality Alerts (Chiang Mai)</h2>
      {alerts.length > 0 ? (
        <ul>
          {alerts.map((a) => (
            <li key={a._id}>
              ⚠️ {a.message} ({new Date(a.timestamp).toLocaleString()})
            </li>
          ))}
        </ul>
      ) : (
        <p>No alerts found.</p>
      )}
    </div>
  );
}
