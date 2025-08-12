import React, { useEffect, useState } from "react";
import {
  handleGetSuppliesForProfile,
  handleAddSupply,
  handleSupplyChange,
  handleRemoveSupply,
  handleSaveProfile,
} from "../_lib/profiles-actions";
import Button from "./Button";

function CreateOrderingProfile({ onProfilesUpdated }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [supplies, setSupplies] = useState([]);
  const [selectedSupplies, setSelectedSupplies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    handleGetSuppliesForProfile(setSupplies, setIsLoading);
  }, [isModalOpen]);

  const closeModal = () => {
    setProfileName("");
    setSelectedSupplies([]);
    setIsModalOpen(false);
  };

  const availableSupplies = supplies.filter(
    (s) => !selectedSupplies.some((selected) => selected.supply_id === s.id)
  );

  return (
    <div>
      <Button onClick={() => setIsModalOpen(true)}>Add Profile</Button>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              Create Reordering Profile
            </h2>

            {isLoading ? (
              <p>Loading supplies...</p>
            ) : (
              <>
                <div className="mb-4">
                  <label htmlFor="profileName" className="sr-only">
                    Profile name
                  </label>
                  <input
                    id="profileName"
                    type="text"
                    placeholder="Profile Name"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full border rounded p-2"
                  />
                </div>

                <div className="mb-4">
                  {selectedSupplies.map((supply, index) => (
                    <div key={index} className="flex items-center mb-2">
                      <label
                        htmlFor={`supplySelect-${index}`}
                        className="sr-only"
                      >
                        Select Supply
                      </label>
                      <select
                        id={`supplySelect-${index}`}
                        value={supply.supply_id}
                        onChange={(e) =>
                          handleSupplyChange(
                            index,
                            "supply_id",
                            e.target.value,
                            selectedSupplies,
                            setSelectedSupplies
                          )
                        }
                        className="mr-2 border rounded p-2 flex-grow"
                      >
                        <option value="">Select Supply</option>
                        {availableSupplies.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>

                      <label
                        htmlFor={`quantityInput-${index}`}
                        className="sr-only"
                      >
                        Quantity
                      </label>
                      <input
                        id={`quantityInput-${index}`}
                        type="number"
                        value={supply.quantity}
                        min="1"
                        onChange={(e) =>
                          handleSupplyChange(
                            index,
                            "quantity",
                            e.target.value,
                            selectedSupplies,
                            setSelectedSupplies
                          )
                        }
                        className="w-20 mr-2 border rounded p-2"
                      />

                      <Button
                        onClick={() =>
                          handleRemoveSupply(
                            index,
                            selectedSupplies,
                            setSelectedSupplies
                          )
                        }
                        type="Remove"
                      />
                    </div>
                  ))}

                  {availableSupplies.length > 0 && (
                    <Button
                      onClick={() =>
                        handleAddSupply(selectedSupplies, setSelectedSupplies)
                      }
                    >
                      + Add Supply
                    </Button>
                  )}
                </div>

                <div className="flex justify-end">
                  <Button onClick={closeModal} type="Cancel" />
                  <Button
                    onClick={() =>
                      handleSaveProfile(
                        profileName,
                        selectedSupplies,
                        onProfilesUpdated,
                        closeModal
                      )
                    }
                    type="Save"
                    disabled={!profileName || selectedSupplies.length === 0}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateOrderingProfile;
