import { showNotification } from "../_components/Notification";
import {
  getProfiles,
  applyProfile,
  createProfile,
  deleteProfile,
} from "../_lib/profile-service";
import { getSupplies } from "../_lib/supplies-service";

export async function handleGetProfiles(setProfiles, setLoading) {
  const data = await getProfiles();
  setProfiles(data || []);
  setLoading(false);
}

export async function handleApplyProfile(profileId, onSuppliesUpdated) {
  const message = await applyProfile(profileId);
  showNotification(message);
  onSuppliesUpdated();
}

export async function handleGetSuppliesForProfile(setSupplies, setIsLoading) {
  setIsLoading(true);
  const data = await getSupplies();
  setSupplies(data || []);
  setIsLoading(false);
}

export function handleAddSupply(selectedSupplies, setSelectedSupplies) {
  setSelectedSupplies([...selectedSupplies, { supply_id: "", quantity: 0 }]);
}

export function handleSupplyChange(
  index,
  field,
  value,
  selectedSupplies,
  setSelectedSupplies
) {
  const updatedSupplies = [...selectedSupplies];
  updatedSupplies[index][field] = field === "quantity" ? Number(value) : value;
  setSelectedSupplies(updatedSupplies);
}

export function handleRemoveSupply(
  index,
  selectedSupplies,
  setSelectedSupplies
) {
  setSelectedSupplies(selectedSupplies.filter((_, i) => i !== index));
}

export async function handleSaveProfile(
  profileName,
  selectedSupplies,
  onProfilesUpdated,
  closeModal
) {
  if (selectedSupplies.length === 0) {
    showNotification(
      "Please select at least one supply before saving the profile"
    );
    return;
  }

  if (selectedSupplies.some((supply) => supply.quantity <= 0)) {
    showNotification(
      "Please ensure all selected supplies have a quantity greater than 0"
    );
    return;
  }

  await createProfile(profileName, selectedSupplies);
  onProfilesUpdated();
  closeModal();
  showNotification("Profile created successfully");
}

export async function handleDeleteProfile(profileId, onProfilesUpdated) {
  await deleteProfile(profileId);
  onProfilesUpdated();
  showNotification("Profile deleted successfully");
}
