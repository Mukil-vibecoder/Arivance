import React, { useState } from 'react';
import './SearchForm.css';

function SearchForm({ onSearch, loading }) {
  const [formData, setFormData] = useState({
    serviceDescription: '',
    location: '',
    customerCriteria: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.serviceDescription && formData.location && formData.customerCriteria) {
      onSearch(formData);
    }
  };

  return (
    <div className="search-form-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="form-group">
          <label htmlFor="serviceDescription">
            <span className="label-icon">💼</span>
            What service do you provide?
          </label>
          <textarea
            id="serviceDescription"
            name="serviceDescription"
            value={formData.serviceDescription}
            onChange={handleChange}
            placeholder="e.g., I am a web designer specializing in modern, responsive websites"
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">
            <span className="label-icon">📍</span>
            Your Business Location
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Chennai, Tamil Nadu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="customerCriteria">
            <span className="label-icon">🎯</span>
            What type of customers are you looking for?
          </label>
          <textarea
            id="customerCriteria"
            name="customerCriteria"
            value={formData.customerCriteria}
            onChange={handleChange}
            placeholder="e.g., Small shops and business owners who have an outdated website or do not have a website"
            rows="3"
            required
          />
        </div>

        <button 
          type="submit" 
          className="search-button"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Searching...
            </>
          ) : (
            <>
              🔍 Search for Customers
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default SearchForm;

