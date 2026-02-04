import { deleteMedicine } from "../services/api";

const MedicineCard = ({ medicine, refresh, setSelected, showToast }) => {

  const handleDelete = () => {
    const ok = window.confirm("Delete this medicine?");
    if (!ok) return;

    deleteMedicine(medicine.id).then(() => {
      refresh();
      showToast("Deleted successfully");
    });
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-5">
      <h4 className="font-bold text-lg">{medicine.name}</h4>

      <p>Category: {medicine.category}</p>
      <p>Price: ₹{medicine.price}</p>
      <p>Qty: {medicine.quantity}</p>
      <p>Expiry: {medicine.expiryDate}</p>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setSelected(medicine)}
          className="bg-yellow-400 px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default MedicineCard;
