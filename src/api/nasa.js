const API_KEY = process.env.REACT_APP_NASA_API_KEY;
const BASE_URL = "https://api.nasa.gov/neo/rest/v1/neo/browse";

export async function fetchNEOs(page = 0, size = 20) {
  try {
    if (!API_KEY) {
      throw new Error("NASA API key is missing");
    }

    const url = `${BASE_URL}?api_key=${API_KEY}&page=${page}&size=${size}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
    return data.near_earth_objects ?? [];
  } catch (error) {
    console.error("Failed to fetch NEOs:", error);
    return [];
  }
}