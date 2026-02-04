import { useEffect, useState } from "react";
import { addMedicine, updateMedicine } from "../services/api";

const MedicineForm = ({ refresh, selected, clearSelection }) => {
  const [form, setForm] = useState({
    id: null,
    name: "",
    category: "",
    price: "",
    quantity: "",
    expiryDate: "",
  });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const action = form.id ? updateMedicine : addMedicine;

    action(form).then(() => {
      refresh();
      clearSelection();
      setForm({
        id: null,
        name: "",
        category: "",
        price: "",
        quantity: "",
        expiryDate: "",
      });
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-xl p-6 mb-6"
    >
      <h3 className="text-xl font-bold mb-4">
        {form.id ? "Edit" : "Add"} Medicine
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <input className="input" name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input className="input" name="category" value={form.category} onChange={handleChange} placeholder="Category" />
        <input className="input" name="price" value={form.price} onChange={handleChange} placeholder="Price" />
        <input className="input" name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantity" />
        <input className="input col-span-2" type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} />
      </div>

      <button className="btn-primary mt-4 w-full">
        {form.id ? "Update" : "Add"} Medicine
      </button>
    </form>
  );
};

export default MedicineForm;
