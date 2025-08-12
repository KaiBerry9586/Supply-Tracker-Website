import { supabase } from "./supabase";

export async function fetchAllUserData(userId) {
  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId);
  if (profilesError) return { error: profilesError };

  const profileIds = profiles.map((profile) => profile.id);

  const { data: profileItems, error: profileItemsError } = await supabase
    .from("profile_items")
    .select("*")
    .in("profile_id", profileIds);
  if (profileItemsError) return { error: profileItemsError };

  const { data: supplies, error: suppliesError } = await supabase
    .from("supplies")
    .select("*")
    .eq("user_id", userId);
  if (suppliesError) return { error: suppliesError };

  const { data: logs, error: logsError } = await supabase
    .from("supply_logs")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (logsError) return { error: logsError };

  return { profiles, profileItems, supplies, logs };
}
