import Button from "./Button";
import { FiTrash2 } from "react-icons/fi";
import {
  handleApplyProfile,
  handleDeleteProfile,
} from "../_lib/profiles-actions";
import { toast } from "react-toastify";

function Profile({ profile, onSuppliesUpdated, onProfilesUpdated }) {
  const handleDelete = () => {
    toast.warn(
      <div className="p-4">
        <p className="text-sm font-medium text-gray-800">
          Are you sure you want to delete{" "}
          <strong>&quot;{profile.name}&quot;</strong>?
        </p>
        <div className="flex justify-center gap-3 mt-3 flex-wrap">
          <button
            onClick={() => {
              handleDeleteProfile(profile.id, onProfilesUpdated);
              toast.dismiss();
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
          >
            Yes, delete
          </button>
          <button
            onClick={() => toast.dismiss()}
            className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-md text-sm"
          >
            Cancel
          </button>
        </div>
      </div>,
      {
        position: "bottom-center",
        autoClose: true,
        closeOnClick: false,
        draggable: false,
        theme: "light",
        className: "w-[300px] md:w-[350px] text-center",
      }
    );
  };

  return (
    <li className="bg-gray-100 border border-gray-300 rounded-xl p-5 shadow-md transition hover:shadow-lg">
      <h3 className="text-lg font-semibold text-gray-800">{profile.name}</h3>

      <ul className="mt-3 space-y-1 text-gray-700">
        {profile.profile_items.map((item, index) => (
          <li key={index} className="text-sm">
            <span className="font-medium text-gray-900">Supply:</span>{" "}
            {item.supplies.name},
            <span className="font-medium text-gray-900"> Quantity:</span>{" "}
            {item.quantity}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3 mt-4">
        <Button
          onClick={() => handleApplyProfile(profile.id, onSuppliesUpdated)}
          type={"Apply Profile"}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-lg"
        >
          Apply
        </Button>

        <Button
          onClick={() => handleDelete()}
          type={"Delete"}
          className="bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FiTrash2 className="text-xl" />
          Delete
        </Button>
      </div>
    </li>
  );
}

export default Profile;
