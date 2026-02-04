let medicines = [
  {
    id: 1,
    name: "Paracetamol",
    category: "Tablet",
    price: 20,
    quantity: 50,
    expiryDate: "2026-05-10",
  },
];

// GET
export const getMedicines = () => Promise.resolve([...medicines]);

// ADD
export const addMedicine = (medicine) => {
  medicines.push({ ...medicine, id: Date.now() });
  return Promise.resolve();
};

// DELETE
export const deleteMedicine = (id) => {
  medicines = medicines.filter((m) => m.id !== id);
  return Promise.resolve();
};

// ✅ UPDATE
export const updateMedicine = (updatedMed) => {
  medicines = medicines.map((m) =>
    m.id === updatedMed.id ? updatedMed : m
  );
  return Promise.resolve();
};
