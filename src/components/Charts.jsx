import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

const data = [
  { month: "Jan", users: 400, revenue: 24000 },
  { month: "Feb", users: 600, revenue: 30000 },
  { month: "Mar", users: 800, revenue: 28000 },
  { month: "Apr", users: 700, revenue: 35000 },
  { month: "May", users: 1000, revenue: 42000 }
];

function Charts() {
  return (
    <div style={{ marginTop: "30px" }}>
      <h3>User Growth</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="users"
            stroke="#4f46e5"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>

      <h3 style={{ marginTop: "40px" }}>Revenue</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" fill="#22c55e" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Charts;

