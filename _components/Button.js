function Button({ onClick, type, children, disabled = false, aria }) {
  const getButtonClass = () => {
    let baseClass =
      "px-4 py-2 rounded transition-colors duration-200 ease-in-out";

    if (disabled) {
      return baseClass + " bg-gray-400 text-gray-200 cursor-not-allowed";
    }

    if (type === "Add" || type === "Save") {
      return baseClass + " bg-green-500 text-white hover:bg-green-600";
    } else if (type === "Cancel") {
      return baseClass + " bg-gray-300 text-gray-800 hover:bg-gray-400";
    } else if (type === "Edit") {
      return "text-gray-500 hover:text-gray-800";
    } else if (type === "Delete") {
      return "text-red-500 hover:text-red-700";
    }

    return baseClass + " bg-blue-500 text-white hover:bg-blue-600";
  };

  return (
    <button
      onClick={onClick}
      className={`${getButtonClass()} flex items-center`}
      disabled={disabled}
      aria-label={aria}
    >
      {children || type}
    </button>
  );
}

export default Button;
