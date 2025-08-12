"use client";
import { useState } from "react";
import OrderingProfileList from "./OrderingProfileList";
import Supplies from "./Supplies";

function SupplyAndProfileProvider() {
  const [suppliesUpdated, setSuppliesUpdated] = useState(false);
  const [profilesUpdated, setProfilesUpdated] = useState(false);

  const handleSuppliesUpdated = () => {
    setSuppliesUpdated((prev) => !prev);
  };

  const handleProfilesUpdated = () => {
    setProfilesUpdated((prev) => !prev);
  };

  return (
    <div>
      <OrderingProfileList
        onSuppliesUpdated={handleSuppliesUpdated}
        onProfilesUpdated={handleProfilesUpdated}
        profilesUpdated={profilesUpdated}
      />
      <div className="my-8" />
      <Supplies suppliesUpdated={suppliesUpdated} />
    </div>
  );
}

export default SupplyAndProfileProvider;
