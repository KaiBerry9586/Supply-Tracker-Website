import { supabase } from "./supabase";
import { getSession } from "next-auth/react";

export async function getSetting(key) {
  try {
    const session = await getSession();

    if (!session || !session.user || !session.user.userId) {
      console.error("No session or user signed in");
      return null;
    }

    const userId = session.user.userId;

    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("settings_id")
      .eq("id", userId)
      .single();

    if (userError || !userData) {
      console.error("Error fetching user's settings ID:", userError);
      return null;
    }

    const settingsId = userData.settings_id;
    const { data: settingData, error: settingError } = await supabase
      .from("settings")
      .select(key)
      .eq("id", settingsId)
      .single();

    if (settingError || !settingData) {
      console.error(`Error fetching setting "${key}":`, settingError);
      return null;
    }

    return settingData[key];
  } catch (error) {
    console.error("Unexpected error in getSetting:", error);
    return null;
  }
}

export async function updateSetting(key, value) {
  try {
    const session = await getSession();

    if (!session || !session.user || !session.user.userId) {
      console.error("No session or user signed in");
      return;
    }

    const userId = session.user.userId;

    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("settings_id")
      .eq("id", userId)
      .single();

    if (userError || !userData) {
      console.error("Error fetching user's settings ID:", userError);
      return;
    }

    const settingsId = userData.settings_id;

    const { error: updateError } = await supabase
      .from("settings")
      .update({ [key]: value })
      .eq("id", settingsId);

    if (updateError) {
      console.error(`Error updating setting "${key}":`, updateError);
      throw updateError;
    }
  } catch (error) {
    console.error("Unexpected error in updateSetting:", error);
    throw error;
  }
}
