import React from "react";

function NEOSearch({ query, setQuery, diameterMin, setDiameterMin, diameterMax, setDiameterMax }) {
  return (
    <div className="neo-search">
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
    </div>
  );
}

export default NEOSearch;