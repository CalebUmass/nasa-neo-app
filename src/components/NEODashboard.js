import React, { useEffect, useState } from "react";
import { fetchNEOs } from "../api/nasa";
import NEOCard from "./NEOCard";
import NEOSearch from "./NEOSearch";

function NEODashboard() {
  const [neos, setNeos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function getNEOs() {
      setLoading(true);
      

      const data = await fetchNEOs(page);
      setNeos(data);

      console.log("NEOs:", data);

      setLoading(false);
    }

    getNEOs();
  }, [page]);

  const filteredNeos = neos.filter((neo) =>
    neo.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <NEOSearch query={query} setQuery={setQuery} />
      <h2>Near-Earth Objects</h2>
      <h3 className="page-number">Page {page + 1}</h3> {/* Page number display */}
      {loading ? <p>Loading...</p> : (
        <div className="neo-list">
          {filteredNeos.map((neo) => <NEOCard key={neo.id} neo={neo} />)}
        </div>
      )}
      <button onClick={() => setPage(page - 1)} disabled={page === 0}>Previous</button>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default NEODashboard;