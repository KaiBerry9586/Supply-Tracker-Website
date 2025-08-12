import { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import SupplyInputField from "./SupplyInputField";
import Button from "./Button";
import IncrementDecrement from "./IncrementDecrement";
import { toast } from "react-toastify";

function Supply({
  supply,
  onUpdate,
  onDelete,
  recommendedUsage,
  recommendedUsageEnabled,
}) {
  const { id, name, current_stock, low_threshold, weekly_usage } = supply;
  const [isEditing, setIsEditing] = useState(false);
  const [editedStock, setEditedStock] = useState(current_stock);
  const [editedThreshold, setEditedThreshold] = useState(low_threshold);
  const [editedUsage, setEditedUsage] = useState(weekly_usage);

  const handleDelete = () => {
    toast.warn(
      <div className="p-4">
        <p className="text-sm font-medium text-gray-800">
          Are you sure you want to delete{" "}
          <strong>&quot;{supply.name}&quot;</strong>?
        </p>
        <div className="flex justify-center gap-3 mt-3 flex-wrap">
          <button
            onClick={() => {
              onDelete(supply.id);
              toast.dismiss();
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
          >
            Yes, delete
          </button>
          <button
            onClick={() => toast.dismiss()}
            className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-md text-sm"
          >
            Cancel
          </button>
        </div>
      </div>,
      {
        position: "bottom-center",
        autoClose: true,
        closeOnClick: false,
        draggable: false,
        theme: "light",
        className: "w-[300px] md:w-[350px] text-center",
      }
    );
  };

  function handleSave() {
    setIsEditing(false);
    onUpdate(id, {
      current_stock: editedStock,
      low_threshold: editedThreshold,
      weekly_usage: editedUsage,
    });
  }

  return (
    <div
      className={`border rounded-lg p-5 my-4 shadow-lg transition-all duration-300 ${
        current_stock <= low_threshold ? "bg-red-50" : "bg-green-50"
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">{name}</h2>
        <div className="flex items-center gap-4">
          <Button
            onClick={() => setIsEditing(!isEditing)}
            type={"Edit"}
            aria="Edit supply"
          >
            <FiEdit className="text-xl" />
          </Button>
          <Button onClick={handleDelete} type={"Delete"} aria="Delete supply">
            <FiTrash2 className="text-xl" />
          </Button>
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <SupplyInputField
            label="Current Stock"
            type="number"
            value={editedStock}
            onChange={(e) => setEditedStock(Number(e.target.value))}
          />
          <SupplyInputField
            label="Low Threshold"
            type="number"
            value={editedThreshold}
            onChange={(e) => setEditedThreshold(Number(e.target.value))}
          />
          <SupplyInputField
            label="Weekly Usage"
            type="number"
            value={editedUsage}
            onChange={(e) => setEditedUsage(Number(e.target.value))}
          />
          <Button
            onClick={handleSave}
            className="bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-lg"
            aria="Save supply"
          >
            Save
          </Button>
        </div>
      ) : (
        <div className="mt-4 space-y-2 text-gray-700">
          <p className="flex items-center gap-4">
            <span className="font-medium ">Current Stock:</span>
            <IncrementDecrement
              value={current_stock}
              onChange={(newValue) => {
                setEditedStock(newValue);
                onUpdate(id, { current_stock: newValue });
              }}
            >
              {current_stock}
            </IncrementDecrement>
          </p>

          <p className="flex items-center gap-4">
            <span className="font-medium">Low Threshold:</span>
            <IncrementDecrement
              value={low_threshold}
              onChange={(newValue) => {
                setEditedThreshold(newValue);
                onUpdate(id, { low_threshold: newValue });
              }}
            >
              {low_threshold}
            </IncrementDecrement>
          </p>
          <p className="flex items-center gap-4">
            <span className="font-medium">Weekly Usage:</span>
            <IncrementDecrement
              value={weekly_usage}
              onChange={(newValue) => {
                setEditedUsage(newValue);
                onUpdate(id, { weekly_usage: newValue });
              }}
            >
              {weekly_usage}
            </IncrementDecrement>
          </p>

          {recommendedUsageEnabled === true ? (
            recommendedUsage !== -1 ? (
              recommendedUsage === weekly_usage ? (
                <p className="text-green-600 mt-2">
                  ✅ Your current weekly usage is in line with recommendations!
                </p>
              ) : (
                <p className="text-blue-600 mt-2">
                  📊 Recommended Weekly Usage:{" "}
                  <strong>{recommendedUsage}</strong>
                </p>
              )
            ) : (
              <p className="text-red-600 mt-2">
                Not enough data to recommend weekly usage
              </p>
            )
          ) : null}

          {current_stock <= low_threshold && (
            <p className="text-red-600 mt-2">
              ⚠️ Low stock! Consider reordering.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Supply;
