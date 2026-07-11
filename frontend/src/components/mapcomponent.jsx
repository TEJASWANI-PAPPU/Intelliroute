
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { getRoute } from "../services/routeService";

function FitBounds({ routePoints }) {
  const map = useMap();

  useEffect(() => {
    if (routePoints.length > 0) {
      map.fitBounds(routePoints);
    }
  }, [routePoints, map]);

  return null;
}

function MapComponent({ start, end }) {
  const [routePoints, setRoutePoints] = useState([]);

  useEffect(() => {
    const fetchRoute = async () => {
      if (!start || !end) return;

      try {
        const data = await getRoute(start, end);

        if (
          data &&
          data.paths &&
          data.paths.length > 0
        ) {
          const coords =
            data.paths[0].points.coordinates.map(
              (point) => [point[1], point[0]]
            );

          setRoutePoints(coords);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchRoute();
  }, [start, end]);

  return (
    <MapContainer
      center={[17.6868, 83.2185]}
      zoom={10}
      style={{
        height: "500px",
        width: "100%",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {start && (
        <Marker
          position={[start.lat, start.lon]}
        >
          <Popup>🟢 Source</Popup>
        </Marker>
      )}

      {end && (
        <Marker
          position={[end.lat, end.lon]}
        >
          <Popup>🔴 Destination</Popup>
        </Marker>
      )}

      {routePoints.length > 0 && (
        <>
          <Polyline
            positions={routePoints}
            pathOptions={{
              color: "blue",
              weight: 6,
            }}
          />

          <FitBounds
            routePoints={routePoints}
          />
        </>
      )}
    </MapContainer>
  );
}

export default MapComponent;
