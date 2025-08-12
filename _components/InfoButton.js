import { useState } from "react";

export default function InfoButton({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(true)}
        className="w-6 h-6 flex items-center justify-center bg-gray-300 hover:bg-gray-400 text-black rounded-full text-sm font-bold"
      >
        ?
      </button>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-lg font-semibold mb-2 text-black">{title}</h2>
            <p className="text-gray-700">{content}</p>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
