import React, { useEffect, useState } from "react";
import { fetchNEOs } from "../api/nasa";
import NEOCard from "./NEOCard";

function NEODashboard() {
  const [neos, setNeos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);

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

  return (
    <div>
      <h2>Near-Earth Objects</h2>
      {loading ? <p>Loading...</p> : (
        <div className="neo-list">
          {neos.map((neo) => <NEOCard key={neo.id} neo={neo} />)}
        </div>
      )}
      <button onClick={() => setPage(page - 1)} disabled={page === 0}>Previous</button>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default NEODashboard;