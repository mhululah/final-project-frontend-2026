import { useState } from 'react';
import RecipientDashboard from './RecipientDashboard';

const RecipientRegistration = () => {
  const [formData, setFormData] = useState({
    patientName: '',
    hospitalName: '',
    hospitalAddress: '',
    requiredBloodGroup: '',
    unitsNeeded: '',
    urgency: 'Medium',
    contactPerson: '',
    contactNumber: '',
    contactEmail: '',
    neededByDate: '',
    medicalCase: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to the backend
    console.log('Recipient request data:', formData);
    setSubmitted(true);
    alert('Blood request submitted for approval');
  };

  if (submitted) {
    return (
      <div className="registration-container">
        <h2>Blood Request Submitted</h2>
        <div className="success-message">
          <i className="fas fa-check-circle"></i>
          <p>Thank you for submitting your blood request!</p>
          <p>Your request has been sent for approval.</p>
          <p>You will be notified once your request is reviewed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="registration-container">
      <h2>Request Blood</h2>
      <p className="subtitle">Submit a request for blood transfusion</p>
      
      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="patientName">Patient Name *</label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="requiredBloodGroup">Blood Group Needed *</label>
            <select
              id="requiredBloodGroup"
              name="requiredBloodGroup"
              value={formData.requiredBloodGroup}
              onChange={handleChange}
              required
            >
              <option value="">Select Blood Type</option>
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
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="unitsNeeded">Units Needed *</label>
            <input
              type="number"
              id="unitsNeeded"
              name="unitsNeeded"
              value={formData.unitsNeeded}
              onChange={handleChange}
              min="1"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="urgency">Urgency *</label>
            <select
              id="urgency"
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              required
            >
              <option value="Low">Low (Within 1 week)</option>
              <option value="Medium">Medium (Within 3 days)</option>
              <option value="High">High (Within 24 hours)</option>
              <option value="Critical">Critical (Immediate)</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="hospitalName">Hospital Name *</label>
          <input
            type="text"
            id="hospitalName"
            name="hospitalName"
            value={formData.hospitalName}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="hospitalAddress">Hospital Address *</label>
          <textarea
            id="hospitalAddress"
            name="hospitalAddress"
            value={formData.hospitalAddress}
            onChange={handleChange}
            rows="3"
            required
          ></textarea>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contactPerson">Contact Person *</label>
            <input
              type="text"
              id="contactPerson"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="contactNumber">Contact Number *</label>
            <input
              type="tel"
              id="contactNumber"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="contactEmail">Contact Email *</label>
          <input
            type="email"
            id="contactEmail"
            name="contactEmail"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="neededByDate">Needed By Date *</label>
            <input
              type="date"
              id="neededByDate"
              name="neededByDate"
              value={formData.neededByDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="medicalCase">Medical Case Details</label>
            <textarea
              id="medicalCase"
              name="medicalCase"
              value={formData.medicalCase}
              onChange={handleChange}
              rows="3"
              placeholder="Brief description of the medical case"
            ></textarea>
          </div>
        </div>
        
        <div className="form-footer">
          <p className="required-note">* Required fields</p>
          <button type="submit" className="submit-btn">Submit Request</button>
        </div>
      </form>
    </div>
  );
};

export default RecipientRegistration;