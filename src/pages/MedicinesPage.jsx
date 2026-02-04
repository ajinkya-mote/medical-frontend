import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MedicineForm from "../components/MedicineForm";
import MedicineCard from "../components/MedicineCard";
import Modal from "../components/Modal";
import Toast from "../components/Toast";
import { getMedicines } from "../services/api";

const MedicinesPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState("");

  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");

  const loadMedicines = () =>
    getMedicines().then(setMedicines);

  useEffect(() => {
    loadMedicines();
  }, []);

  const showToastMsg = msg => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const today = new Date();

  let filtered = medicines;

  if (type === "low") {
    filtered = medicines.filter(
      m => m.quantity > 0 && m.quantity <= 5
    );
  }

  if (type === "out") {
    filtered = medicines.filter(
      m => m.quantity === 0
    );
  }

  if (type === "exp") {
    filtered = medicines.filter(m => {
      const diff =
        (new Date(m.expiryDate) - today) /
        (1000 * 60 * 60 * 24);
      return diff >= 0 && diff <= 30;
    });
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <Toast message={toast} show={toast} />

      <h2 className="text-3xl font-bold mb-6">
        Medicines
      </h2>

      {/* ADD BUTTON BACK */}
      <button
        onClick={() => {
          setSelected(null);
          setShowModal(true);
        }}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
      >
        + Add Medicine
      </button>

      {/* MODAL FORM */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <MedicineForm
            selected={selected}
            clearSelection={() => setSelected(null)}
            refresh={() => {
              loadMedicines();
              setShowModal(false);
              showToastMsg("Saved successfully");
            }}
          />
        </Modal>
      )}

      {/* MEDICINE LIST */}
      <div className="grid md:grid-cols-3 gap-5">
        {filtered.map(med => (
          <MedicineCard
            key={med.id}
            medicine={med}
            refresh={loadMedicines}
            setSelected={m => {
              setSelected(m);
              setShowModal(true);
            }}
            showToast={showToastMsg}
          />
        ))}
      </div>
    </div>
  );
};

export default MedicinesPage;
