
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { getRoute } from "../services/routeService";

function MapComponent({ start, end }) {
  const [routePoints, setRoutePoints] = useState([]);

  useEffect(() => {
    const fetchRoute = async () => {
      if (!start || !end) return;

      const data = await getRoute(start, end);

      console.log("GRAPH DATA:", data);

      if (
        data &&
        data.paths &&
        data.paths.length > 0
      ) {
        const coords =
          data.paths[0].points.coordinates.map(
            (p) => [p[1], p[0]]
          );

        console.log("ROUTE COORDS:", coords);

        setRoutePoints(coords);
      }
    };

    fetchRoute();
  }, [start, end]);

  return (
    <MapContainer
      center={[17.6868, 83.2185]}
      zoom={8}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {start && (
        <Marker position={[start.lat, start.lon]}>
          <Popup>Source</Popup>
        </Marker>
      )}

      {end && (
        <Marker position={[end.lat, end.lon]}>
          <Popup>Destination</Popup>
        </Marker>
      )}

      {routePoints.length > 0 && (
        <Polyline positions={routePoints} />
      )}
    </MapContainer>
  );
}

export default MapComponent;

