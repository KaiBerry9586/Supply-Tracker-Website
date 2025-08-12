import { showNotification } from "../_components/Notification";
import { deleteAccount } from "./account-service";
import { signOutAction } from "./actions";

export async function handleDeleteAccount() {
  await deleteAccount();
  signOutAction();
  showNotification("Account deleted successfully");
}
