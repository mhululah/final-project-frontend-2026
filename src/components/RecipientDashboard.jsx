// src/components/RecipientDashboard.jsx
import { useState } from 'react'

const RecipientDashboard = ({ user }) => {
  const [requestSent, setRequestSent] = useState(false)
  const [requestStatus, setRequestStatus] = useState('Pending')
  const [formData, setFormData] = useState({
    bloodGroup: '',
    units: '',
    urgency: 'Medium',
    location: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would send data to the backend
    setRequestSent(true)
    alert('Blood request submitted for approval')
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!requestSent) {
    return (
      <div className="dashboard">
        <h2>Request Blood</h2>
        <form onSubmit={handleSubmit} className="request-form">
          <div className="form-group">
            <label>Blood Group Needed:</label>
            <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Units Required:</label>
            <input 
              type="number" 
              name="units" 
              value={formData.units} 
              onChange={handleChange} 
              required 
              min="1"
            />
          </div>
          
          <div className="form-group">
            <label>Urgency:</label>
            <select name="urgency" value={formData.urgency} onChange={handleChange}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Location/Hospital:</label>
            <input 
              type="text" 
              name="location" 
              value={formData.location} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <button type="submit">Submit Request</button>
        </form>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <h2>Recipient Dashboard</h2>
      <div className="status-container">
        <h3>Request Status: {requestStatus}</h3>
        {requestStatus === 'Pending' ? (
          <p>Your request is being reviewed by a doctor.</p>
        ) : (
          <p>Your request has been {requestStatus.toLowerCase()}.</p>
        )}
      </div>
    </div>
  )
}

export default RecipientDashboard