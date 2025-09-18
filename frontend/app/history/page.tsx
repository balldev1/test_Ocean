"use client";

import { useEffect, useState } from "react";
import { fetchHistory } from "../../lib/api";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchHistory(
          "Chiang Mai",
          "2025-09-18T00:00:00Z",
          "2025-09-18T23:59:59Z"
        );
        setHistory(data);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h2>PM2.5 History (Chiang Mai)</h2>
      {history.length > 0 ? (
        <ul>
          {history.map((h) => (
            <li key={h._id}>
              {new Date(h.timestamp).toLocaleString()} → {h.value} {h.unit}
            </li>
          ))}
        </ul>
      ) : (
        <p>No history found.</p>
      )}
    </div>
  );
}
