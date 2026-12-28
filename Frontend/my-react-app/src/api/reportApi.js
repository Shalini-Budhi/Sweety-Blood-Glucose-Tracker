const API_URL = `${import.meta.env.VITE_API_URL}/api/auth`;


// Get report from backend
export async function getReport(type, date, token) {

  const url = `${API_URL}/${type}?date=${encodeURIComponent(date)}`;

  try {

    const response = await fetch(url, {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    const contentType = response.headers.get("content-type");

    const responseText = await response.text();

    console.log("Report API URL:", url);
    console.log("Status Code:", response.status);
    console.log("Content Type:", contentType);
    console.log("Response:", responseText);

    if (!contentType?.includes("application/json")) {
      throw new Error(
        `Expected JSON but received ${contentType || "unknown content type"}. Check backend URL and routes.`
      );
    }

    const data = JSON.parse(responseText);

    if (!response.ok) {
      throw new Error(data.message || "Unable to generate report");
    }

    return data;

  } catch (error) {

    console.error("Report API Error:", error.message);

    throw error;
  }
}

export default API_URL;
