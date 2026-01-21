const API_KEY = process.env.REACT_APP_NASA_API_KEY;
const BASE_URL = "https://api.nasa.gov/neo/rest/v1/neo/browse";

export async function fetchNEOs(page = 0, size = 20) {
  const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&page=${page}&size=${size}`);
  const data = await response.json();
  return data;
}