import { useState } from "react";

export default function FleetForm({ addFleet }) {
  const [reg, setReg] = useState("");
  const [category, setCategory] = useState("Car");
  const [driver, setDriver] = useState("");
  const [available, setAvailable] = useState(true);

  const handleSubmit = () => {
    if (!reg || !driver) return alert("Fill all fields");

    addFleet({
      id: Date.now(),
      reg,
      category,
      driver,
      available
    });

    setReg("");
    setDriver("");
  };

  return (
    <div>
      <input placeholder="Vehicle Reg" value={reg} onChange={(e) => setReg(e.target.value)} />
      <select onChange={(e) => setCategory(e.target.value)}>
        <option>Car</option>
        <option>Bus</option>
        <option>Truck</option>
        <option>Auto</option>
      </select>
      <input placeholder="Driver Name" value={driver} onChange={(e) => setDriver(e.target.value)} />
      <button onClick={handleSubmit}>Add Fleet</button>
    </div>
  );
}
