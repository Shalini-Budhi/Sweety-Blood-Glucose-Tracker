
const API_URL = "http://localhost:9000/api/auth";

async function sendRequest(endpoint, userData) {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export function signupUser(userData) {
  return sendRequest("signup", userData);
}

export function loginUser(userData) {
  return sendRequest("login", userData);
}
