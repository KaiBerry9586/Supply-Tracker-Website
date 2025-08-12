function SupplyInputField({ label, type, value, onChange }) {
  return (
    <label className="block mb-2">
      <span className="font-bold">{label}:</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="mt-1 w-full border rounded p-2"
        min={1}
      />
    </label>
  );
}

export default SupplyInputField;
