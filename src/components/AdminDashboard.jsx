// src/components/AdminDashboard.jsx
import { useState } from 'react'

const AdminDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('users')
  
  // Sample data - in a real app, this would come from a backend
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', type: 'donor', status: 'Active' },
    { id: 2, name: 'Jane Smith', type: 'recipient', status: 'Active' },
    { id: 3, name: 'Mike Johnson', type: 'donor', status: 'Inactive' }
  ])
  
  const [requests, setRequests] = useState([
    { id: 1, bloodGroup: 'A+', units: 2, recipient: 'Jane Smith', status: 'Pending' },
    { id: 2, bloodGroup: 'O-', units: 1, recipient: 'Robert Brown', status: 'Approved' }
  ])

  const handleApproveRequest = (id) => {
    setRequests(requests.map(req => 
      req.id === id ? {...req, status: 'Approved'} : req
    ))
  }

  const handleRejectRequest = (id) => {
    setRequests(requests.map(req => 
      req.id === id ? {...req, status: 'Rejected'} : req
    ))
  }

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      
      <div className="tabs">
        <button 
          className={activeTab === 'users' ? 'active' : ''} 
          onClick={() => setActiveTab('users')}
        >
          Manage Users
        </button>
        <button 
          className={activeTab === 'requests' ? 'active' : ''} 
          onClick={() => setActiveTab('requests')}
        >
          Manage Blood Requests
        </button>
        <button 
          className={activeTab === 'reports' ? 'active' : ''} 
          onClick={() => setActiveTab('reports')}
        >
          Reports
        </button>
      </div>
      
      {activeTab === 'users' && (
        <div className="tab-content">
          <h3>User Management</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.type}</td>
                  <td>{user.status}</td>
                  <td>
                    <button>Edit</button>
                    <button>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="add-btn">Add New User</button>
        </div>
      )}
      
      {activeTab === 'requests' && (
        <div className="tab-content">
          <h3>Blood Request Management</h3>
          <table>
            <thead>
              <tr>
                <th>Blood Group</th>
                <th>Units</th>
                <th>Recipient</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req.id}>
                  <td>{req.bloodGroup}</td>
                  <td>{req.units}</td>
                  <td>{req.recipient}</td>
                  <td>{req.status}</td>
                  <td>
                    {req.status === 'Pending' && (
                      <>
                        <button onClick={() => handleApproveRequest(req.id)}>Approve</button>
                        <button onClick={() => handleRejectRequest(req.id)}>Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {activeTab === 'reports' && (
        <div className="tab-content">
          <h3>Reports</h3>
          <div className="report-section">
            <h4>Donation History</h4>
            <p>Sample report data would appear here.</p>
          </div>
          <div className="report-section">
            <h4>Receipt History</h4>
            <p>Sample report data would appear here.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard