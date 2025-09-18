import React, { useEffect, useState } from 'react';
import axios from 'axios';

function DoctorDashboard() {
  const [donors, setDonors] = useState([]);
  const [recipients, setRecipients] = useState([]);

  useEffect(() => {
    fetchPendingDonors();
    fetchBloodRequests();
  }, []);

  const fetchPendingDonors = async () => {
    try {
      const response = await axios.get('/api/donors/');
      const pending = response.data.filter(donor => donor.approval_status === 'Pending');
      setDonors(pending);
    } catch (error) {
      console.error('Error fetching donors:', error);
    }
  };

  const fetchBloodRequests = async () => {
    try {
      const response = await axios.get('/api/recipients/'); // Adjust endpoint if needed
      setRecipients(response.data);
    } catch (error) {
      console.error('Error fetching recipients:', error);
    }
  };

  const handleApproval = async (donorId, status) => {
    try {
      await axios.patch(`/api/donors/${donorId}/`, { approval_status: status });
      fetchPendingDonors();
    } catch (error) {
      console.error('Approval failed:', error);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-blue-800">Doctor Dashboard</h1>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 text-red-600">Pending Donor Applications</h2>
        {donors.length === 0 ? (
          <p>No pending donors at the moment.</p>
        ) : (
          <div className="space-y-4">
            {donors.map(donor => (
              <div key={donor.id} className="border p-4 rounded bg-white shadow">
                <p><strong>Name:</strong> {donor.full_name}</p>
                <p><strong>Age:</strong> {donor.age}</p>
                <p><strong>Blood Group:</strong> {donor.blood_group}</p>
                <div className="mt-3 space-x-2">
                  <button
                    onClick={() => handleApproval(donor.id, 'Approved')}
                    className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleApproval(donor.id, 'Rejected')}
                    className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2 text-blue-700">Incoming Blood Requests</h2>
        {recipients.length === 0 ? (
          <p>No blood requests available.</p>
        ) : (
          <div className="space-y-4">
            {recipients.map(recipient => (
              <div key={recipient.id} className="border p-4 rounded bg-white shadow">
                <p><strong>Name:</strong> {recipient.full_name}</p>
                <p><strong>Blood Group Needed:</strong> {recipient.blood_group}</p>
                <p><strong>Location:</strong> {recipient.location}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default DoctorDashboard;
        