import { supabase } from "./supabase";

export async function getSupplyLogs(supplyId = "id") {
  const { data, error } = await supabase
    .from("supply_logs")
    .select("amount, created_at")
    .eq("supply_id", supplyId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return data;
}

export async function createSupplyLogs() {
  const { data: supplies, error: fetchError } = await supabase
    .from("supplies")
    .select("id, user_id, current_stock");

  if (fetchError) throw new Error(`Fetch error: ${fetchError.message}`);

  if (!supplies || supplies.length === 0) {
    console.log("No supplies found to log.");
    return;
  }

  const logs = supplies.map((supply) => ({
    user_id: supply.user_id,
    supply_id: supply.id,
    amount: supply.current_stock,
  }));

  const { error: insertError } = await supabase
    .from("supply_logs")
    .insert(logs);

  if (insertError) throw new Error(`Insert error: ${insertError.message}`);
}
