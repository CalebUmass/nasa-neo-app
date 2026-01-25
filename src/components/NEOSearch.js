import React from "react";

/**
 * NEOSearch component - Search and filter interface
 * Allows users to filter NEOs by name, diameter range, and hazard status
 * Props:
 *   - query: Text search for NEO names
 *   - setQuery: Function to update name search
 *   - diameterMin/Max: Range filters for asteroid diameter
 *   - setDiameterMin/Max: Functions to update diameter filters
 *   - hazardousOnly: Boolean to filter for hazardous asteroids only
 *   - setHazardousOnly: Function to toggle hazardous filter
 */
function NEOSearch({ query, setQuery, diameterMin, setDiameterMin, diameterMax, setDiameterMax, hazardousOnly, setHazardousOnly }) {
  return (
    <div className="neo-search-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search NEOs by name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="diameter-range">
          <label>
            Min Diameter (m):
            <input
              type="number"
              placeholder="Min"
              value={diameterMin}
              onChange={(e) => setDiameterMin(e.target.value === "" ? "" : parseInt(e.target.value))}
              min="0"
            />
          </label>
          <label>
            Max Diameter (m):
            <input
              type="number"
              placeholder="Max"
              value={diameterMax}
              onChange={(e) => setDiameterMax(e.target.value === "" ? "" : parseInt(e.target.value))}
              min="0"
            />
          </label>
        </div>
        <label className="hazard-checkbox">
          <input
            type="checkbox"
            checked={hazardousOnly}
            onChange={(e) => setHazardousOnly(e.target.checked)}
          />
          Only show potentially hazardous asteroids
        </label>
      </div>
    </div>
  );
}

export default NEOSearch;