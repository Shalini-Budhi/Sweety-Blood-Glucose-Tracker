
const API_URL = `${import.meta.env.VITE_API_URL}/api/auth`;


// Reusable API request
async function apiRequest(endpoint, options = {}) {
  const token = options.token;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }

  return data;
}

// Add reading
export async function addReading(readingData, token) {
  return apiRequest("", {
    method: "POST",
    token,
    body: JSON.stringify(readingData),
  });
}

// Get all readings
export async function getReadings(token) {
  const data = await apiRequest("", {
    method: "GET",
    token,
  });

  // MongoDB uses _id; existing React components use id
  return (data.readings || []).map((reading) => ({
    ...reading,
    id: reading._id,
  }));
}

// Get single reading
export async function getReadingById(id, token) {
  return apiRequest(`/${id}`, {
    method: "GET",
    token,
  });
}

// Update reading
export async function updateReading(id, readingData, token) {
  return apiRequest(`/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(readingData),
  });
}

// Delete reading
export async function deleteReading(id, token) {
  return apiRequest(`/${id}`, {
    method: "DELETE",
    token,
  });
}

export default API_URL;
