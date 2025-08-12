import React, { useEffect, useState } from "react";
import { handleGetProfiles } from "../_lib/profiles-actions";
import Profile from "./Profile";
import CreateOrderingProfile from "./CreateOrderingProfile";

function OrderingProfileList({
  onSuppliesUpdated,
  onProfilesUpdated,
  profilesUpdated,
}) {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    handleGetProfiles(setProfiles, setLoading);
  }, [profilesUpdated]);

  if (loading)
    return <p className="text-center text-gray-500">Loading profiles...</p>;

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Reordering Profiles
      </h2>
      {profiles.length > 0 ? (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile) => (
            <Profile
              key={profile.id}
              profile={profile}
              onSuppliesUpdated={onSuppliesUpdated}
              onProfilesUpdated={onProfilesUpdated}
            />
          ))}
        </ul>
      ) : (
        <p className="text-gray-600 text-center">
          No profiles found. Create one to get started.
        </p>
      )}
      <div className="mt-6 flex justify-center">
        <CreateOrderingProfile onProfilesUpdated={onProfilesUpdated} />
      </div>
    </div>
  );
}

export default OrderingProfileList;
