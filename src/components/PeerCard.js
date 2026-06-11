// src/components/PeerCard.js
import React from 'react';

const PeerCard = ({ peer }) => {
  return (
    <div className="peer-card">
      <h4>{peer.name}</h4>
      <p>Shared Interests:</p>
      <div className="interests-pills">
        {peer.sharedInterests.map((interest, index) => (
          <span key={index} className="pill">{interest}</span>
        ))}
      </div>
    </div>
  );
};

export default PeerCard;