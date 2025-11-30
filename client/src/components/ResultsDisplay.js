import React, { useState } from 'react';
import './ResultsDisplay.css';

function ResultsDisplay({ results }) {
  const [expandedCard, setExpandedCard] = useState(null);

  if (!results || !results.customers || results.customers.length === 0) {
    return (
      <div className="results-container">
        <div className="no-results">
          <p>No customers found matching your criteria.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>🎉 Found {results.relevantResults} Potential Customers</h2>
        <p className="results-subtitle">
          Out of {results.totalFound} businesses searched
        </p>
      </div>

      <div className="customers-grid">
        {results.customers.map((customer, index) => (
          <CustomerCard
            key={index}
            customer={customer}
            isExpanded={expandedCard === index}
            onToggle={() => setExpandedCard(expandedCard === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
}

function CustomerCard({ customer, isExpanded, onToggle }) {
  const getMatchColor = (score) => {
    if (score >= 70) return '#4caf50';
    if (score >= 50) return '#ff9800';
    return '#f44336';
  };

  const getQualityColor = (quality) => {
    const colors = {
      excellent: '#4caf50',
      good: '#8bc34a',
      fair: '#ff9800',
      poor: '#f44336',
      none: '#9e9e9e',
      unknown: '#9e9e9e'
    };
    return colors[quality] || colors.unknown;
  };

  return (
    <div className="customer-card" onClick={onToggle}>
      <div className="card-header">
        <div className="card-title-section">
          <h3>{customer.businessName}</h3>
          <div 
            className="match-badge"
            style={{ backgroundColor: getMatchColor(customer.matchScore) }}
          >
            {customer.matchScore}% Match
          </div>
        </div>
        {customer.ownerName !== 'Not available' && (
          <p className="owner-name">👤 {customer.ownerName}</p>
        )}
      </div>

      <div className="card-body">
        <div className="info-row">
          <span className="info-label">📍 Location:</span>
          <span className="info-value">{customer.address}</span>
        </div>

        {customer.phone !== 'Not available' && (
          <div className="info-row">
            <span className="info-label">📞 Phone:</span>
            <span className="info-value">{customer.phone}</span>
          </div>
        )}

        <div className="info-row">
          <span className="info-label">🌐 Website:</span>
          <span className="info-value">
            {customer.hasWebsite ? (
              <a 
                href={customer.website} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {customer.website}
              </a>
            ) : (
              <span className="no-website">No website</span>
            )}
          </span>
        </div>

        {customer.hasWebsite && (
          <div className="info-row">
            <span className="info-label">Quality:</span>
            <span 
              className="quality-badge"
              style={{ backgroundColor: getQualityColor(customer.websiteQuality) }}
            >
              {customer.websiteQuality}
            </span>
            {customer.isOutdated && (
              <span className="outdated-badge">⚠️ Outdated</span>
            )}
          </div>
        )}

        <div className="social-presence">
          <span className="info-label">📱 Online Presence:</span>
          <div className="social-badges">
            {customer.socialMediaPresence.facebook && (
              <span className="social-badge facebook">Facebook</span>
            )}
            {customer.socialMediaPresence.instagram && (
              <span className="social-badge instagram">Instagram</span>
            )}
            {customer.socialMediaPresence.linkedin && (
              <span className="social-badge linkedin">LinkedIn</span>
            )}
            {customer.socialMediaPresence.maps && (
              <span className="social-badge maps">Google Maps</span>
            )}
          </div>
        </div>

        <div className="presence-score">
          <span className="info-label">Online Presence Score:</span>
          <div className="score-bar">
            <div 
              className="score-fill"
              style={{ width: `${customer.onlinePresenceScore}%` }}
            ></div>
            <span className="score-text">{customer.onlinePresenceScore}%</span>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="card-expanded">
          <div className="why-section">
            <h4>Why they need your service:</h4>
            <ul>
              {customer.whyTheyNeedService && customer.whyTheyNeedService.length > 0 ? (
                customer.whyTheyNeedService.map((reason, idx) => (
                  <li key={idx}>{reason}</li>
                ))
              ) : (
                <li>Potential match based on location and business type</li>
              )}
            </ul>
          </div>

          {customer.websiteLastUpdated && (
            <div className="info-row">
              <span className="info-label">Last Updated:</span>
              <span className="info-value">
                {new Date(customer.websiteLastUpdated).toLocaleDateString()}
              </span>
            </div>
          )}

          <div className="verified-info">
            <span className="verified-badge">
              {customer.verified ? '✅ Verified' : '⚠️ Unverified'}
            </span>
            <span className="verified-date">
              Last checked: {new Date(customer.lastVerified).toLocaleString()}
            </span>
          </div>
        </div>
      )}

      <div className="card-footer">
        <button className="expand-button">
          {isExpanded ? '▲ Show Less' : '▼ Show More Details'}
        </button>
      </div>
    </div>
  );
}

export default ResultsDisplay;

