
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "rgba(15, 23, 42, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <h2
        style={{
          color: "#60a5fa",
          margin: 0,
        }}
      >
        🧭 IntelliRoute
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          to="/navigation"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Navigation
        </Link>

        <Link
          to="/dashboard"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/history"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          History
        </Link>

        <Link
          to="/favorites"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Favorites
        </Link>

        <Link
          to="/login"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Login
        </Link>

        <Link
          to="/register"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

