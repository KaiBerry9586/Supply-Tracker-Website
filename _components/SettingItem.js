"use client";

import { useState, useEffect } from "react";
import { updateSetting, getSetting } from "../_lib/settings-service";

function SettingItem({ settingKey, label, description }) {
  const [value, setValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function fetchSetting() {
      const currentValue = await getSetting(settingKey);
      if (currentValue) setValue(currentValue);
    }
    fetchSetting();
  }, [settingKey]);

  const handleChange = async (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    setIsSaving(true);

    await updateSetting(settingKey, newValue);
    setIsSaving(false);
  };

  return (
    <div className="border p-4 rounded-lg shadow-md">
      <label htmlFor={label} className="block text-lg font-medium mb-1">
        {label}
      </label>
      <p className="text-gray-600 mb-2">{description}</p>
      <input
        id={label}
        type="text"
        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
        value={value}
        onChange={handleChange}
        placeholder="Enter value"
      />
      {isSaving && <p className="text-sm text-gray-500 mt-1">Saving...</p>}
    </div>
  );
}

export default SettingItem;
