
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          marginBottom: "10px",
        }}
      >
        🧭 IntelliRoute
      </h1>

      <h2
        style={{
          color: "#cbd5e1",
          marginBottom: "20px",
        }}
      >
        AI Powered Smart Navigation Assistant
      </h2>

      <p
        style={{
          maxWidth: "700px",
          fontSize: "18px",
          lineHeight: "1.8",
          color: "#e2e8f0",
        }}
      >
        Navigate smarter with AI-driven route
        planning, weather insights, travel cost
        estimation, voice navigation and smart
        transport recommendations.
      </p>

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "30px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Link to="/navigation">
          <button
            style={{
              padding: "14px 30px",
              border: "none",
              borderRadius: "30px",
              background: "#3b82f6",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            🚀 Start Navigation
          </button>
        </Link>

        <Link to="/dashboard">
          <button
            style={{
              padding: "14px 30px",
              border: "none",
              borderRadius: "30px",
              background: "#10b981",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            📊 Dashboard
          </button>
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          width: "90%",
          maxWidth: "1100px",
          marginTop: "60px",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "20px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
          }}
        >
          🌦 Weather-Aware Navigation
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "20px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
          }}
        >
          🚗 Smart Vehicle Suggestions
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "20px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
          }}
        >
          📏 Distance & Time Prediction
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "20px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
          }}
        >
          💰 Travel Cost Estimation
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "20px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
          }}
        >
          🎤 Voice Navigation
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "20px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
          }}
        >
          🤖 AI Travel Assistant
        </div>
      </div>
    </div>
  );
}

export default Home;

