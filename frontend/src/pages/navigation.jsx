
import { useState } from "react";
import MapComponent from "../components/MapComponent";
import { geocodeLocation } from "../services/geocode";

function Navigation() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [routeInfo, setRouteInfo] = useState(null);

  const handleRoute = async () => {
    try {
      const start = await geocodeLocation(source);
      const end = await geocodeLocation(destination);

      console.log("Source:", start);
      console.log("Destination:", end);

      setRouteInfo({
        start,
        end,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧭 SmartRoute AI Navigation</h2>

      <input
        type="text"
        placeholder="Source"
        value={source}
        onChange={(e) => setSource(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={handleRoute}>
        Find Route
      </button>

      <br />
      <br />

      <MapComponent
        start={routeInfo?.start}
        end={routeInfo?.end}
      />
    </div>
  );
}

export default Navigation;
