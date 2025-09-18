// frontend/lib/api.ts
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function fetchLatest(location = "Chiang Mai") {
  const res = await fetch(
    `${API_URL}/api/readings/latest?location=${location}`,
    {
      cache: "no-store",
    }
  );
  if (!res.ok) throw new Error("Failed to fetch latest reading");
  return res.json();
}

export async function fetchHistory(
  location = "Chiang Mai",
  start?: string,
  end?: string
) {
  const params = new URLSearchParams();
  params.set("location", location);
  if (start) params.set("start", start);
  if (end) params.set("end", end);

  const res = await fetch(
    `${API_URL}/api/readings/history?${params.toString()}`,
    {
      cache: "no-store",
    }
  );
  if (!res.ok) throw new Error("Failed to fetch history");
  return res.json();
}

export async function fetchAlerts(location = "Chiang Mai") {
  const res = await fetch(`${API_URL}/api/alerts?location=${location}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch alerts");
  return res.json();
}
