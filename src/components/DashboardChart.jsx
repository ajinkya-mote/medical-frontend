import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#3b82f6", "#ef4444", "#facc15", "#fb923c"];

const DashboardChart = ({ medicines }) => {
  const today = new Date();

  const expired = medicines.filter(
    (m) => new Date(m.expiryDate) < today
  ).length;

  const expiringSoon = medicines.filter((m) => {
    const diff =
      (new Date(m.expiryDate) - today) /
      (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 7;
  }).length;

  const outOfStock = medicines.filter(
    (m) => m.quantity === 0
  ).length;

  const safe =
    medicines.length - expired - expiringSoon;

  const data = [
    { name: "Safe", value: safe },
    { name: "Expired", value: expired },
    { name: "Expiring Soon", value: expiringSoon },
    { name: "Out of Stock", value: outOfStock },
  ];

  return (
    <div className="bg-white p-4 rounded shadow mt-6">
      <h2 className="font-semibold mb-4">
        Medicine Status Overview
      </h2>

      <div className="h-64">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={90}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardChart;
