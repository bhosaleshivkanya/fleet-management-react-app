import React from "react";

function FleetCard({ fleet, updateDriver, toggleAvailability, deleteFleet }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <img src="https://via.placeholder.com/150" alt="vehicle" />
      <p>{fleet.reg}</p>
      <p>{fleet.category}</p>
      <p>{fleet.driver}</p>
      <p>{fleet.available ? "Available" : "Unavailable"}</p>

      <button onClick={() => updateDriver(fleet.id)}>Update Driver</button>
      <button onClick={() => toggleAvailability(fleet.id)}>Toggle</button>
      <button onClick={() => deleteFleet(fleet.id)}>Delete</button>
    </div>
  );
}

export default React.memo(FleetCard);
