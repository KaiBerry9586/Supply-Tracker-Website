import { supabase } from "./supabase";
import { getUserId } from "../_lib/session";

export async function createProfile(profileName, supplies) {
  const userId = await getUserId();

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .insert([{ user_id: userId, name: profileName }])
    .select()
    .single();

  if (profileError) throw new Error(profileError.message);

  const profileId = profile.id;

  const { error: itemsError } = await supabase.from("profile_items").insert(
    supplies.map((supply) => ({
      profile_id: profileId,
      supply_id: supply.supply_id,
      quantity: supply.quantity,
    }))
  );

  if (itemsError) throw new Error(itemsError.message);

  return profile;
}

export async function getProfiles() {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("profiles")
    .select(
      "id, name, created_at, profile_items (supply_id, quantity, supplies: supply_id (name))"
    )
    .eq("user_id", userId);

  if (error) throw new Error(error.message);

  return data;
}

export async function applyProfile(profileId) {
  const userId = await getUserId();

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", profileId)
    .eq("user_id", userId)
    .single();

  if (profileError || !profile) throw new Error("Profile not found");

  const { data: items, error: itemsError } = await supabase
    .from("profile_items")
    .select("supply_id, quantity")
    .eq("profile_id", profileId);

  if (itemsError) throw new Error(itemsError.message);

  const today = new Date().toISOString().split("T")[0];

  const updates = items.map(async (item) => {
    const { data: supply, error: supplyError } = await supabase
      .from("supplies")
      .select("current_stock")
      .eq("id", item.supply_id)
      .eq("user_id", userId)
      .single();

    if (supplyError)
      throw new Error(`Failed to fetch supply: ${supplyError.message}`);

    const updatedStock = (supply.current_stock || 0) + item.quantity;

    const { error: updateError } = await supabase
      .from("supplies")
      .update({ current_stock: updatedStock })
      .eq("id", item.supply_id)
      .eq("user_id", userId);

    if (updateError)
      throw new Error(`Failed to update supply: ${updateError.message}`);

    const { data: existingLog, error: logFetchError } = await supabase
      .from("supply_logs")
      .select("id")
      .eq("supply_id", item.supply_id)
      .gte("created_at", `${today} 00:00:00`)
      .lt("created_at", `${today} 23:59:59`)
      .single();

    if (logFetchError && logFetchError.code !== "PGRST116") {
      throw new Error(logFetchError.message);
    }

    if (existingLog) {
      const { error: updateLogError } = await supabase
        .from("supply_logs")
        .update({ amount: updatedStock })
        .eq("id", existingLog.id);

      if (updateLogError) throw new Error(updateLogError.message);
    } else {
      const { error: insertLogError } = await supabase
        .from("supply_logs")
        .insert([
          {
            supply_id: item.supply_id,
            amount: updatedStock,
          },
        ]);

      if (insertLogError) throw new Error(insertLogError.message);
    }
  });

  await Promise.all(updates);
  return "Profile applied successfully";
}

export async function deleteProfile(profileId) {
  const { error: itemsError } = await supabase
    .from("profile_items")
    .delete()
    .eq("profile_id", profileId);

  if (itemsError) {
    console.error("Error deleting profile_items:", itemsError.message);
    throw new Error("Failed to delete profile_items.");
  }
  const { error: profileError } = await supabase
    .from("profiles")
    .delete()
    .eq("id", profileId);

  if (profileError) {
    console.error("Error deleting profile:", profileError.message);
    throw new Error("Failed to delete profile.");
  }
}
