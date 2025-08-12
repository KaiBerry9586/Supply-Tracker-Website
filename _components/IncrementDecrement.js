"use client";
import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";

function IncrementDecrement({ value, onChange, children }) {
  const handleIncrement = () => {
    onChange(value + 1);
  };

  const handleDecrement = () => {
    if (value > 0) {
      onChange(value - 1);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleDecrement}
        className=" hover:bg-gray-300 text-gray w-6 h-6 flex items-center justify-center rounded-full"
        aria-label={`Decrease ${children} by one`}
      >
        <FiMinusCircle className="text-xl" />
      </button>
      <span>{children}</span>
      <button
        onClick={handleIncrement}
        className=" hover:bg-gray-300 text-gray w-6 h-6 flex items-center justify-center rounded-full"
        aria-label={`Increase ${children} by one`}
      >
        <FiPlusCircle className="text-xl" />
      </button>
    </div>
  );
}

export default IncrementDecrement;
