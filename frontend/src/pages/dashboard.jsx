
function Dashboard() {
  const cards = [
    { title: "🛣 Routes", value: "24" },
    { title: "📏 Distance", value: "1450 km" },
    { title: "🚗 Vehicle", value: "Car" },
    { title: "⭐ Score", value: "89/100" },
    { title: "💰 Cost", value: "₹12,450" },
    { title: "🌦 Weather Checks", value: "42" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
        padding: "30px",
        color: "white",
      }}
    >
      <h1>📊 Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              padding: "25px",
              borderRadius: "20px",
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(12px)",
            }}
          >
            <h3>{card.title}</h3>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;

