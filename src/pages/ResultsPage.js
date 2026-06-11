// src/pages/ResultsPage.js
import React from 'react';
import Header from '../components/Header';
import MentorCard from '../components/MentorCard';
import PeerCard from '../components/PeerCard'; // <-- 1. Import PeerCard
import AttributeComparison from '../components/AttributeComparison';
import Visualizations from '../components/Visualizations';
//      2. Import similarPeers data V
import { mentorMatches, menteeProfile, similarPeers } from '../mockData';

const ResultsPage = ({ onGoBack }) => {
  const topMentor = mentorMatches[0];

  return (
    <div className="container">
      <Header />
      <button onClick={onGoBack} className="btn-back">← Back to Upload</button>
      <main className="results-page">
        <h2>Top 5 Mentor Matches for {menteeProfile.name}</h2>
        <div className="mentor-cards-container">
          {mentorMatches.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>

        {/* 3. ADD THE NEW PEERS SECTION HERE */}
        <h2 className="section-title">Peers with Similar Interests</h2>
        <div className="peer-cards-container">
          {similarPeers.map((peer) => (
            <PeerCard key={peer.id} peer={peer} />
          ))}
        </div>
        {/* END OF NEW SECTION */}

        <div className="results-details">
          <AttributeComparison mentee={menteeProfile} mentor={topMentor} />
          <Visualizations mentors={mentorMatches} />
        </div>
      </main>
    </div>
  );
};

export default ResultsPage;