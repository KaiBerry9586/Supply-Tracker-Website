"use client";
import { useEffect, useState } from "react";
import { supabase } from "../_lib/supabase";
import { useSession } from "next-auth/react";

function ConditionalSettings({ settingKey, children, text }) {
  const { data: session, status } = useSession();
  const [showSettings, setShowSettings] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "authenticated" && session?.user?.userId) {
      const fetchSettingsId = async () => {
        try {
          const { data: userData, error: userError } = await supabase
            .from("users")
            .select("settings_id")
            .eq("id", session.user.userId)
            .single();

          if (userError) throw userError;

          if (userData) {
            const settingsId = userData.settings_id;

            const { data: settingsData, error: settingsError } = await supabase
              .from("settings")
              .select(settingKey)
              .eq("id", settingsId)
              .single();

            if (settingsError) throw settingsError;

            setShowSettings(settingsData?.[settingKey] || false);
          }
        } catch (error) {
          console.error("Error fetching setting:", error.message);
        } finally {
          setLoading(false);
        }
      };

      fetchSettingsId();
    } else {
      setLoading(false);
    }
  }, [session?.user?.userId, settingKey, status]);

  const toggleSetting = async () => {
    if (!session?.user?.userId) return;

    try {
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("settings_id")
        .eq("id", session.user.userId)
        .single();

      if (userError) throw userError;

      if (userData) {
        const settingsId = userData.settings_id;

        const { error: updateError } = await supabase
          .from("settings")
          .update({ [settingKey]: !showSettings })
          .eq("id", settingsId);

        if (updateError) throw updateError;

        setShowSettings((prev) => !prev);
      }
    } catch (error) {
      console.error("Error updating setting:", error.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="text-black p-4 space-y-4">
      <label className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={showSettings}
          onChange={toggleSetting}
          className="w-5 h-5"
        />
        <span>{`Enable ${text}`}</span>
      </label>
      {showSettings && children}
    </div>
  );
}

export default ConditionalSettings;
