import React from "react";

function NEOSearch({ query, setQuery }) {
  return (
    <div className="neo-search">
      <input
        type="text"
        placeholder="Search NEOs by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}

export default NEOSearch;