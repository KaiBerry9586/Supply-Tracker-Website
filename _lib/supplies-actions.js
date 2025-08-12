import {
  addSupply,
  updateSupply,
  deleteSupply,
  getSupplies,
} from "../_lib/supplies-service";

export async function handleGetSupplies(setSupplies, setLoading) {
  const data = await getSupplies();
  setSupplies(data || []);
  setLoading(false);
}

export async function handleUpdateSupply(id, updatedFields, setSupplies) {
  const data = await updateSupply(id, updatedFields);
  setSupplies((prevSupplies) =>
    prevSupplies.map((supply) =>
      supply.id === id ? { ...supply, ...updatedFields } : supply
    )
  );
}

export async function handleAddSupply(newSupply, setSupplies, setShowModal) {
  const data = await addSupply(
    newSupply.name,
    newSupply.initialStock,
    newSupply.lowThreshold,
    newSupply.weeklyUsage
  );
  if (data) {
    setSupplies((prevSupplies) => [...prevSupplies, ...data]);
    setShowModal(false);
  }
}

export async function handleDeleteSupply(id, setSupplies) {
  await deleteSupply(id);
  setSupplies((prevSupplies) =>
    prevSupplies.filter((supply) => supply.id !== id)
  );
}
