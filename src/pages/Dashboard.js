import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import Charts from "../components/Charts";
import DataTable from "../components/DataTable";

export default function Dashboard() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "20px" }}>
        <Navbar />

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <StatCard title="Users" value="1,250" />
          <StatCard title="Revenue" value="₹75,000" />
          <StatCard title="Growth" value="18%" />
        </div>

        <Charts />
        <DataTable />
      </div>
    </div>
  );
}

