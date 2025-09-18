// src/components/DonorDashboard.jsx
import { useState } from 'react'

const DonorDashboard = ({ user }) => {
  const [registered, setRegistered] = useState(false)
  const [approvalStatus, setApprovalStatus] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    bloodGroup: '',
    contact: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would send data to the backend
    setRegistered(true)
    setApprovalStatus('Pending')
    alert('Registration submitted for doctor approval')
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!registered) {
    return (
      <div className="dashboard">
        <h2>Donor Registration</h2>
        <form onSubmit={handleSubmit} className="donor-form">
          <div className="form-group">
            <label>Full Name:</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Age:</label>
            <input 
              type="number" 
              name="age" 
              value={formData.age} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Blood Group:</label>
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
            <label>Contact Info:</label>
            <input 
              type="text" 
              name="contact" 
              value={formData.contact} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <button type="submit">Register as Donor</button>
        </form>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <h2>Donor Dashboard</h2>
      <div className="status-container">
        <h3>Registration Status: {approvalStatus}</h3>
        {approvalStatus === 'Pending' && (
          <p>Your application is under review by a doctor.</p>
        )}
      </div>
    </div>
  )
}

export default DonorDashboard