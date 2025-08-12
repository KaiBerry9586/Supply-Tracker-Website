"use client";

import { toast } from "react-toastify";
import { handleDeleteAccount } from "../_lib/account-actions";

function DeleteAccountButton() {
  const handleDelete = () => {
    toast.warn(
      <div className="p-4">
        <p className="text-sm font-medium text-gray-800">
          Are you sure you want to delete your account and all data?
        </p>
        <div className="flex justify-center gap-3 mt-3 flex-wrap">
          <button
            onClick={() => {
              handleDeleteAccount();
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
    <div className="flex justify-center mt-6">
      <button
        className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md transition duration-300 ease-in-out transform hover:bg-red-700 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-400"
        onClick={() => handleDelete()}
      >
        Delete Account
      </button>
    </div>
  );
}

export default DeleteAccountButton;
