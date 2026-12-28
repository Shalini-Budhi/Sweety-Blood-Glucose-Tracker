
const API_URL = `${import.meta.env.VITE_API_URL}/api/readings`;

async function apiRequest(endpoint, options = {}) {
  const { token, ...fetchOptions } = options;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...fetchOptions,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...fetchOptions.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }

  return data;
}

export async function addReading(readingData, token) {
  return apiRequest("/", {
    method: "POST",
    token,
    body: JSON.stringify(readingData),
  });
}

export async function getReadings(token) {
  const data = await apiRequest("/", {
    method: "GET",
    token,
  });

  return (data.readings || []).map((reading) => ({
    ...reading,
    id: reading._id,
  }));
}

export async function getReadingById(id, token) {
  return apiRequest(`/${id}`, {
    method: "GET",
    token,
  });
}

export async function updateReading(id, readingData, token) {
  return apiRequest(`/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(readingData),
  });
}

export async function deleteReading(id, token) {
  return apiRequest(`/${id}`, {
    method: "DELETE",
    token,
  });
}

export default API_URL;
