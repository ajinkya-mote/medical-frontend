import MedicineCard from "./MedicineCard";

const MedicineList = ({ medicines, refresh, setSelected }) => {
  if (medicines.length === 0) {
    return <p className="text-gray-500">No medicines found</p>;
  }

  return (
    <div className="grid gap-4">
      {medicines.map((med) => (
        <MedicineCard
          key={med.id}
          medicine={med}
          refresh={refresh}
          setSelected={setSelected}
        />
      ))}
    </div>
  );
};

export default MedicineList;
