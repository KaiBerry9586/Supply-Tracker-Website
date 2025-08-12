import { supabase } from "./supabase";
import { getUserId } from "../_lib/session";
import { showNotification } from "../_components/Notification";

export async function getSupplies() {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("supplies")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return data;
}

export async function addSupply(name, initialStock, lowThreshold, weeklyUsage) {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("supplies")
    .insert([
      {
        user_id: userId,
        name,
        current_stock: initialStock,
        low_threshold: lowThreshold,
        weekly_usage: weeklyUsage,
      },
    ])
    .select();

  if (error) throw new Error(error.message);

  const { error: insertLogError } = await supabase.from("supply_logs").insert([
    {
      user_id: userId,
      supply_id: data[0].id,
      amount: initialStock,
    },
  ]);

  if (insertLogError) throw new Error(insertLogError.message);

  return data;
}

export async function updateSupply(supplyId, updatedFields) {
  const userId = await getUserId();
  const { data, error } = await supabase
    .from("supplies")
    .update(updatedFields)
    .eq("id", supplyId);

  if (error) throw new Error(error.message);

  const today = new Date().toISOString().split("T")[0];

  const { data: existingLog, error: logFetchError } = await supabase
    .from("supply_logs")
    .select("id")
    .eq("supply_id", supplyId)
    .gte("created_at", `${today} 00:00:00`)
    .lt("created_at", `${today} 23:59:59`)
    .single();

  if (logFetchError && logFetchError.code !== "PGRST116") {
    throw new Error(logFetchError.message);
  }

  if (existingLog) {
    const { error: updateLogError } = await supabase
      .from("supply_logs")
      .update({ amount: updatedFields.current_stock })
      .eq("id", existingLog.id);

    if (updateLogError) throw new Error(updateLogError.message);
  } else {
    const { error: insertLogError } = await supabase
      .from("supply_logs")
      .insert([
        {
          user_id: userId,
          supply_id: supplyId,
          amount: updatedFields.current_stock,
        },
      ]);

    if (insertLogError) throw new Error(insertLogError.message);
  }
  return data;
}

export async function deleteSupply(supplyId) {
  const { data, error } = await supabase
    .from("supplies")
    .delete()
    .eq("id", supplyId);

  if (error) {
    throw new Error(error.message);
  } else showNotification("Supply deleted successfully");

  return data;
}
