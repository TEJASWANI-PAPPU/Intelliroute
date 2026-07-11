
import { useEffect, useState } from "react";

function History() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const history =
      JSON.parse(
        localStorage.getItem("routeHistory")
      ) || [];

    setTrips(history.reverse());
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📜 Travel History</h2>

      {trips.length === 0 ? (
        <p>No routes searched yet.</p>
      ) : (
        trips.map((trip, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "10px",
            }}
          >
            <p>
              <strong>From:</strong>{" "}
              {trip.source}
            </p>

            <p>
              <strong>To:</strong>{" "}
              {trip.destination}
            </p>

            <p>
              <strong>Vehicle:</strong>{" "}
              {trip.vehicle}
            </p>

            <p>
              <strong>Distance:</strong>{" "}
              {trip.distance} km
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {trip.date}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default History;
