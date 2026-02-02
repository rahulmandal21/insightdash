export default function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        width: "220px",
        borderRadius: "16px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        transition: "transform 0.2s"
      }}
    >
      <h4 style={{ color: "#64748b", marginBottom: "10px" }}>
        {title}
      </h4>
      <h2 style={{ margin: 0 }}>{value}</h2>
    </div>
  );
}
