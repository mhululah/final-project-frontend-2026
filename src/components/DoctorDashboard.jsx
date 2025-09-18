// src/components/DoctorDashboard.jsx
import { useState } from 'react'

const DoctorDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('donors')
  
  // Sample data - in a real app, this would come from a backend
  const [donors, setDonors] = useState([
    { id: 1, name: 'John Doe', age: 28, bloodGroup: 'A+', status: 'Pending' },
    { id: 2, name: 'Jane Smith', age: 32, bloodGroup: 'O-', status: 'Approved' },
    { id: 3, name: 'Mike Johnson', age: 24, bloodGroup: 'B+', status: 'Pending' }
  ])
  
  const [requests, setRequests] = useState([
    { id: 1, bloodGroup: 'A+', location: 'City Hospital', urgency: 'High' },
    { id: 2, bloodGroup: 'O-', location: 'Central Clinic', urgency: 'Medium' }
  ])

  const handleApprove = (id) => {
    setDonors(donors.map(donor => 
      donor.id === id ? {...donor, status: 'Approved'} : donor
    ))
  }

  const handleReject = (id) => {
    setDonors(donors.map(donor => 
      donor.id === id ? {...donor, status: 'Rejected'} : donor
    ))
  }

  return (
    <div className="dashboard">
      <h2>Welcome, Dr. {user.username}</h2>
      
      <div className="tabs">
        <button 
          className={activeTab === 'donors' ? 'active' : ''} 
          onClick={() => setActiveTab('donors')}
        >
          Donor Management
        </button>
        <button 
          className={activeTab === 'requests' ? 'active' : ''} 
          onClick={() => setActiveTab('requests')}
        >
          Blood Requests
        </button>
      </div>
      
      {activeTab === 'donors' && (
        <div className="tab-content">
          <h3>Donor Registrations</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Blood Group</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donors.map(donor => (
                <tr key={donor.id}>
                  <td>{donor.name}</td>
                  <td>{donor.age}</td>
                  <td>{donor.bloodGroup}</td>
                  <td>{donor.status}</td>
                  <td>
                    {donor.status === 'Pending' && (
                      <>
                        <button onClick={() => handleApprove(donor.id)}>Approve</button>
                        <button onClick={() => handleReject(donor.id)}>Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {activeTab === 'requests' && (
        <div className="tab-content">
          <h3>Blood Requests</h3>
          <table>
            <thead>
              <tr>
                <th>Blood Group</th>
                <th>Location</th>
                <th>Urgency</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(request => (
                <tr key={request.id}>
                  <td>{request.bloodGroup}</td>
                  <td>{request.location}</td>
                  <td>{request.urgency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default DoctorDashboard