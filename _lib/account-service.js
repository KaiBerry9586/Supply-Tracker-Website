import { getUserId } from "./session";
import { supabase } from "./supabase";

export async function deleteAccount() {
  const userId = await getUserId();

  const { data: userData, error: fetchUserError } = await supabase
    .from("users")
    .select("settings_id")
    .eq("id", userId)
    .single();

  if (fetchUserError) throw new Error(fetchUserError.message);

  const settingsId = userData?.settings_id;

  const { data: profiles, error: fetchProfilesError } = await supabase
    .from("profiles")
    .select("id")
    .eq("user_id", userId);

  if (fetchProfilesError) throw new Error(fetchProfilesError.message);

  const profileIds = profiles.map((profile) => profile.id);

  if (profileIds.length > 0) {
    const { error: profileItemsError } = await supabase
      .from("profile_items")
      .delete()
      .in("profile_id", profileIds);

    if (profileItemsError) throw new Error(profileItemsError.message);
  }

  const { error: supplyLogsError } = await supabase
    .from("supply_logs")
    .delete()
    .eq("user_id", userId);
  if (supplyLogsError) throw new Error(supplyLogsError.message);

  const { error: profilesError } = await supabase
    .from("profiles")
    .delete()
    .eq("user_id", userId);
  if (profilesError) throw new Error(profilesError.message);

  const { error: suppliesError } = await supabase
    .from("supplies")
    .delete()
    .eq("user_id", userId);
  if (suppliesError) throw new Error(suppliesError.message);

  const { error: userError } = await supabase
    .from("users")
    .delete()
    .eq("id", userId);
  if (userError) throw new Error(userError.message);

  if (settingsId) {
    const { error: settingsError } = await supabase
      .from("settings")
      .delete()
      .eq("id", settingsId);

    if (settingsError) throw new Error(settingsError.message);
  }

  return;
}
