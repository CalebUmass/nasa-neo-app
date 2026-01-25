// NASA NEO API configuration and fetch function
const API_KEY = process.env.REACT_APP_NASA_API_KEY;
const BASE_URL = "https://api.nasa.gov/neo/rest/v1/neo/browse";

/**
 * Fetches a paginated list of Near-Earth Objects from NASA API
 * @param {number} page - Page number (0-indexed)
 * @param {number} size - Number of results per page (default: 20)
 * @returns {Array} Array of NEO objects, or empty array if request fails
 */
export async function fetchNEOs(page = 0, size = 20) {
  try {
    // Validate API key is available
    if (!API_KEY) {
      throw new Error("NASA API key is missing");
    }

    // Build the API request URL with pagination
    const url = `${BASE_URL}?api_key=${API_KEY}&page=${page}&size=${size}`;
    const response = await fetch(url);

    // Check if request was successful
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    // Parse and return NEO data
    const data = await response.json();
    console.log(data);
    return data.near_earth_objects ?? [];
  } catch (error) {
    // Log error and return empty array to prevent app crashes
    console.error("Failed to fetch NEOs:", error);
    return [];
  }
}