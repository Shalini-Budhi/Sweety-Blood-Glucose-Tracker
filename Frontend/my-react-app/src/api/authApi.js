
const API_URL = `${import.meta.env.VITE_API_URL}/api/auth`;

// Common API request function
async function sendRequest(endpoint, userData) {
  try {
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
  } catch (error) {
    console.error(`${endpoint} API Error:`, error);
    throw error;
  }
}

// Signup API
export function signupUser(userData) {
  return sendRequest("signup", userData);
}

// Login API
export function loginUser(userData) {
  return sendRequest("login", userData);
}

export default API_URL;
