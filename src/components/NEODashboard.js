import React, { useEffect, useState } from "react";
import { fetchNEOs } from "../api/nasa";
import NEOCard from "./NEOCard";
import NEOSearch from "./NEOSearch";

/**
 * NEODashboard component - Main dashboard for browsing and filtering NEOs
 * Manages state for:
 *   - NEO data from API
 *   - Loading state
 *   - Pagination
 *   - Search and filter criteria
 * Implements filtering logic and pagination controls
 */
function NEODashboard() {
  // State for storing NEO data from API
  const [neos, setNeos] = useState([]);
  // Loading state while fetching from API
  const [loading, setLoading] = useState(true);
  // Current page for pagination (0-indexed)
  const [page, setPage] = useState(0);
  // Search query for NEO name filtering
  const [query, setQuery] = useState("");
  // Diameter range filters (in meters)
  const [diameterMin, setDiameterMin] = useState("");
  const [diameterMax, setDiameterMax] = useState("");
  // Filter to show only potentially hazardous asteroids
  const [hazardousOnly, setHazardousOnly] = useState(false);

  // Fetch NEOs from API when page changes
  useEffect(() => {
    async function getNEOs() {
      setLoading(true);
      
      // Fetch data for current page
      const data = await fetchNEOs(page);
      setNeos(data);

      console.log("NEOs:", data);

      setLoading(false);
    }

    getNEOs();
  }, [page]);

  // Filter NEOs based on all active search criteria
  const filteredNeos = neos.filter((neo) => {
    // Name filter - case insensitive substring match
    const nameMatch = neo.name.toLowerCase().includes(query.toLowerCase());
    
    // Extract diameter measurements
    const diameterMax_m = neo.estimated_diameter.meters.estimated_diameter_max;
    const diameterMin_m = neo.estimated_diameter.meters.estimated_diameter_min;
    
    // Diameter range filters - empty values mean no filter applied
    const minMatch = diameterMin === "" || diameterMin_m >= diameterMin;
    const maxMatch = diameterMax === "" || diameterMax_m <= diameterMax;
    
    // Hazard filter - if enabled, only show hazardous asteroids
    const hazardMatch = !hazardousOnly || neo.is_potentially_hazardous_asteroid;
    
    // Return true only if ALL criteria match
    return nameMatch && minMatch && maxMatch && hazardMatch;
  });

  return (
    <div>
      {/* Search and filter controls */}
      <NEOSearch 
        query={query} 
        setQuery={setQuery} 
        diameterMin={diameterMin}
        setDiameterMin={setDiameterMin}
        diameterMax={diameterMax}
        setDiameterMax={setDiameterMax}
        hazardousOnly={hazardousOnly}
        setHazardousOnly={setHazardousOnly}
      />
      <h2>Near-Earth Objects</h2>
      {/* Display current page number */}
      <h3 className="page-number">Page {page + 1}</h3>
      {/* Show loading state or render filtered NEO cards */}
      {loading ? <p>Loading...</p> : (
        <div className="neo-list">
          {/* Map filtered NEOs to individual cards */}
          {filteredNeos.map((neo) => <NEOCard key={neo.id} neo={neo} />)}
        </div>
      )}
      {/* Pagination buttons */}
      <button onClick={() => setPage(page - 1)} disabled={page === 0}>Previous</button>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default NEODashboard;