import React from "react";

function NEOCard({ neo }) {
  const { name, is_potentially_hazardous_asteroid, estimated_diameter, nasa_jpl_url } = neo;

  const diameterMeters = estimated_diameter.meters;
  return (
    <div className="neo-card">
      <h3>{name}</h3>
      <p><a href={nasa_jpl_url} target="_blank" rel="noreferrer">NASA JPL Link</a></p>
      <p>Potentially Hazardous: {is_potentially_hazardous_asteroid ? "Yes" : "No"}</p>
      <p>Diameter: {Math.round(diameterMeters.estimated_diameter_min)}m - {Math.round(diameterMeters.estimated_diameter_max)}m</p>
    </div>
  );
}

export default NEOCard;