import React from "react";
import { Link } from "react-router-dom";

function DonorRegistrationForm() {
  return (
    <div>
      <main className="p-3 px-6 max-w-3xl mx-auto">
        <section className="bg-white p-8 border-4 rounded-md">
          <h2 className="text-2xl font-bold mb-6 text-red-600 text-center">
            Donor Registration Form
          </h2>

          <form id="donor-form" className="space-y-5">
            <div className="row">
              {/* Full Name */}
              <div className="col-md-6 mb-3">
                <label htmlFor="fullName" className="block font-medium mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter full name"
                  required
                  className="w-full border border-gray-300 p-2 rounded"
                />
              </div>

              {/* Age */}
              <div className="col-md-6 mb-3">
                <label htmlFor="age" className="block font-medium mb-1">
                  Age <span className="text-red-500">*</span>
                </label>
                <input
                  id="age"
                  type="number"
                  placeholder="Enter age"
                  min="18"
                  max="65"
                  required
                  className="w-full border border-gray-300 p-2 rounded"
                />
              </div>
            </div>

            {/* Blood Group */}
            <div className="mb-3">
              <label htmlFor="bloodGroup" className="block font-medium mb-1">
                Blood Group <span className="text-red-500">*</span>
              </label>
              <select
                id="bloodGroup"
                required
                className="w-full border border-gray-300 p-2 rounded"
              >
                <option value="">Select blood group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            {/* Contact Number */}
            <div className="mb-3">
              <label htmlFor="contact" className="block font-medium mb-1">
                Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                id="contact"
                type="tel"
                placeholder="Enter contact number"
                required
                className="w-full border border-gray-300 p-2 rounded"
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label htmlFor="email" className="block font-medium mb-1">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter email (optional)"
                className="w-full border border-gray-300 p-2 rounded"
              />
            </div>

            {/* Approval Status (Read-only or default false) */}
            <div className="mb-3">
              <label htmlFor="approval" className="block font-medium mb-1">
                Approval Status
              </label>
              <input
                id="approval"
                type="text"
                value="Pending"
                readOnly
                className="w-full border border-yellow-400 p-2 rounded bg-yellow-100"
              />
            </div>

            <button
              type="submit"
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Submit for Approval
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

