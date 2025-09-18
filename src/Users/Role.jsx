import React from "react";
import { useNavigate } from "react-router-dom";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h2 className="text-2xl font-semibold mb-6">Select Your Role</h2>
      <div className="space-x-4">
        <button
          className="bg-red-700 text-white px-6 py-3 rounded"
          onClick={() => navigate("/donor-form")}
        >
          I'm a Donor
        </button>
        <button
          className="bg-blue-700 text-white px-6 py-3 rounded"
          onClick={() => navigate("/recipient-form")}
        >
          I'm a Recipient
        </button>
      </div>
    </div>
  );
}

export default RoleSelection;
