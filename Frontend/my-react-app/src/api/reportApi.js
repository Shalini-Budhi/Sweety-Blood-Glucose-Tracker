
const API_URL = `${import.meta.env.VITE_API_URL}/api/reports`;

export async function getReport(type, date, token) {
  const url = `${API_URL}/${type}?date=${encodeURIComponent(date)}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to generate report");
  }

  return data;
}

export default API_URL;
