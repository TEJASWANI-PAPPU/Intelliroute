import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        padding: "15px",
        background: "#1976d2",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/" style={{ color: "white" }}>Home</Link>
      <Link to="/navigation" style={{ color: "white" }}>Navigation</Link>
      <Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link>
      <Link to="/history" style={{ color: "white" }}>History</Link>
      <Link to="/login" style={{ color: "white" }}>Login</Link>
    </nav>
  );
}

export default Navbar;