export default function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        background: "linear-gradient(180deg, #0f172a, #020617)",
        color: "white",
        padding: "24px",
        boxShadow: "2px 0 10px rgba(0,0,0,0.15)"
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>DataPulse</h2>

      <p style={{ opacity: 0.8 }}>📊 Dashboard</p>
      <p style={{ opacity: 0.8 }}>📈 Analytics</p>
      <p style={{ opacity: 0.8 }}>📄 Reports</p>
    </div>
  );
}
