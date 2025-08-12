import React, { useEffect, useState } from "react";
import SupplyInputField from "./SupplyInputField";
import Button from "./Button";
import { getSetting } from "../_lib/settings-service";
import InfoButton from "./InfoButton";

function CreateSupply({ onAddSupply, onCancel }) {
  const [newSupply, setNewSupply] = useState({
    name: "",
    initialStock: "",
    lowThreshold: "",
    weeklyUsage: "",
  });
  const [isAddDisabled, setIsAddDisabled] = useState(true);

  function handleAdd() {
    const { name, initialStock, lowThreshold, weeklyUsage } = newSupply;

    onAddSupply({
      name,
      initialStock: Number(initialStock),
      lowThreshold: Number(lowThreshold),
      weeklyUsage: Number(weeklyUsage),
    });

    setNewSupply({
      name: "",
      initialStock: "",
      lowThreshold: "",
      weeklyUsage: "",
    });
  }

  useEffect(() => {
    async function fetchReorderTime() {
      const reorderTimeValue = await getSetting("reorder_time");
      if (reorderTimeValue !== null && newSupply.weeklyUsage) {
        setNewSupply((prev) => ({
          ...prev,
          lowThreshold: Math.ceil(prev.weeklyUsage * (reorderTimeValue / 7)),
        }));
      }
    }
    fetchReorderTime();
  }, [newSupply.weeklyUsage]);

  useEffect(() => {
    const { name, initialStock, lowThreshold, weeklyUsage } = newSupply;
    setIsAddDisabled(!name || !initialStock || !lowThreshold || !weeklyUsage);
  }, [newSupply]);

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-lg font-bold mb-4">Add New Supply</h2>
        <SupplyInputField
          label={"Name"}
          type={"text"}
          value={newSupply.name}
          onChange={(e) => setNewSupply({ ...newSupply, name: e.target.value })}
        />
        <SupplyInputField
          label={"Initial Stock"}
          type={"number"}
          value={newSupply.initialStock}
          onChange={(e) =>
            setNewSupply({ ...newSupply, initialStock: e.target.value })
          }
        />
        <div className="flex items-center gap-2">
          <SupplyInputField
            label={"Low Threshold"}
            type={"number"}
            value={newSupply.lowThreshold}
            onChange={(e) =>
              setNewSupply({ ...newSupply, lowThreshold: e.target.value })
            }
          />
          <InfoButton
            title="Low Threshold Info"
            content="The Low Threshold is the minimum stock level before reordering is reccomended. It is automatically calculated based on the delivery time setting. You may change this but if set too low, you may run out of supplies."
          />
        </div>
        <SupplyInputField
          label={"Weekly Usage"}
          type={"number"}
          value={newSupply.weeklyUsage}
          onChange={(e) =>
            setNewSupply({ ...newSupply, weeklyUsage: e.target.value })
          }
        />

        <div className="flex justify-end gap-2">
          <Button onClick={onCancel} type={"Cancel"} />
          <Button onClick={handleAdd} type={"Add"} disabled={isAddDisabled} />
        </div>
      </div>
    </div>
  );
}

export default CreateSupply;
