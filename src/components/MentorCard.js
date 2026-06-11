// src/components/MentorCard.js
import React from 'react';

const getScoreBadgeColor = (score) => {
  if (score >= 80) return 'excellent';
  if (score >= 60) return 'good';
  return 'moderate';
};

const MentorCard = ({ mentor }) => {
  const badgeColorClass = getScoreBadgeColor(mentor.matchScore);

  return (
    <div className="mentor-card">
      <div className="mentor-card-header">
        <h3>{mentor.name}</h3>
        <p>{mentor.role}</p>
      </div>
      <div className="match-score">
        <span className={`score-badge ${badgeColorClass}`}>{mentor.matchScore}%</span>
        <p>Match Score</p>
      </div>
      <div className="similarity-reasons">
        <h4>Top Similarity Reasons:</h4>
        <ul>
          {mentor.similarityReasons.map((reason, index) => (
            <li key={index}>{reason}</li>
          ))}
        </ul>
      </div>
      <button className="btn-primary">View Profile</button>
    </div>
  );
};

export default MentorCard;