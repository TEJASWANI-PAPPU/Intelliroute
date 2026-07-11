
import { useState, useEffect } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    setFavorites(data);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>❤️ Favorite Routes</h2>

      {favorites.length === 0 ? (
        <p>No favorite routes yet.</p>
      ) : (
        favorites.map((route, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "10px",
            }}
          >
            <p>
              <strong>From:</strong>{" "}
              {route.source}
            </p>

            <p>
              <strong>To:</strong>{" "}
              {route.destination}
            </p>

            <p>
              <strong>Vehicle:</strong>{" "}
              {route.vehicle}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Favorites;
