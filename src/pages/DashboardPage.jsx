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

  const lowStock = medicines.filter(
    m => m.quantity > 0 && m.quantity <= 5
  );

  const outOfStock = medicines.filter(
    m => m.quantity === 0
  );

  const expiring = medicines.filter(m => {
    const diff =
      (new Date(m.expiryDate) - today) /
      (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 30;
  });

  const Card = ({ title, value, color, type }) => (
    <div
      onClick={() => navigate(`/medicines?type=${type}`)}
      className={`p-6 rounded-xl shadow text-white cursor-pointer hover:scale-105 transition ${color}`}
    >
      <h3>{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Dashboard Overview
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        <Card title="All" value={medicines.length} color="bg-blue-500" type="all"/>
        <Card title="Low Stock" value={lowStock.length} color="bg-yellow-500" type="low"/>
        <Card title="Out of Stock" value={outOfStock.length} color="bg-red-500" type="out"/>
        <Card title="Expiring Soon" value={expiring.length} color="bg-purple-500" type="exp"/>
      </div>
    </div>
  );
};

export default DashboardPage;
