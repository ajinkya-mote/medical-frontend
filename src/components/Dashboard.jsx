import { useEffect, useState } from "react";
import { getMedicines } from "../services/api";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const [medicines, setMedicines] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getMedicines().then(setMedicines);
  }, []);

  const today = new Date();

  const total = medicines.length;

  const lowStockList = medicines.filter(
    m => m.quantity > 0 && m.quantity <= 5
  );

  const outOfStockList = medicines.filter(
    m => m.quantity === 0
  );

  const expiringSoonList = medicines.filter(m => {
    const diff =
      (new Date(m.expiryDate) - today) /
      (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 30;
  });

  const Card = ({ title, value, color, filter }) => (
    <div
      onClick={() => navigate(`/medicines?filter=${filter}`)}
      className={`p-6 rounded-xl shadow text-white cursor-pointer hover:scale-105 transition ${color}`}
    >
      <h3>{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Dashboard Overview
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        <Card
          title="Total Medicines"
          value={total}
          color="bg-blue-500"
          filter="all"
        />

        <Card
          title="Low Stock"
          value={lowStockList.length}
          color="bg-yellow-500"
          filter="low"
        />

        <Card
          title="Out of Stock"
          value={outOfStockList.length}
          color="bg-red-500"
          filter="out"
        />

        <Card
          title="Expiring Soon"
          value={expiringSoonList.length}
          color="bg-purple-500"
          filter="expiring"
        />
      </div>
    </div>
  );
};

export default DashboardPage;
