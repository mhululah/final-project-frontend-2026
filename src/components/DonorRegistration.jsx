import DonorRegistration from './DonorRegistration';
import { useState } from 'react';



const DonorRegistration = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    bloodGroup: '',
    contact: '',
    email: '',
    address: '',
    healthConditions: '',
    lastDonationDate: ''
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
    console.log('Donor registration data:', formData);
    setSubmitted(true);
    alert('Registration submitted for doctor approval');
  };

  if (submitted) {
    return (
      <div className="registration-container">
        <h2>Donor Registration Submitted</h2>
        <div className="success-message">
          <i className="fas fa-check-circle"></i>
          <p>Thank you for registering as a donor!</p>
          <p>Your application has been sent to a doctor for approval.</p>
          <p>You will be notified once your registration is reviewed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="registration-container">
      <h2>Become a Blood Donor</h2>
      <p className="subtitle">Join our lifesaving community by registering as a blood donor</p>
      
      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="age">Age *</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              min="18"
              max="65"
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="bloodGroup">Blood Group *</label>
            <select
              id="bloodGroup"
              name="bloodGroup"
              value={formData.bloodGroup}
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
          
          <div className="form-group">
            <label htmlFor="contact">Phone Number *</label>
            <input
              type="tel"
              id="contact"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="address">Address *</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            required
          ></textarea>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="healthConditions">Health Conditions</label>
            <textarea
              id="healthConditions"
              name="healthConditions"
              value={formData.healthConditions}
              onChange={handleChange}
              rows="3"
              placeholder="List any known health conditions or allergies"
            ></textarea>
          </div>
          
          <div className="form-group">
            <label htmlFor="lastDonationDate">Last Donation Date (if any)</label>
            <input
              type="date"
              id="lastDonationDate"
              name="lastDonationDate"
              value={formData.lastDonationDate}
              onChange={handleChange}
            />
          </div>
        </div>
        
        <div className="form-footer">
          <p className="required-note">* Required fields</p>
          <button type="submit" className="submit-btn">Register as Donor</button>
        </div>
      </form>
    </div>
  );
};

export default DonorRegistration;