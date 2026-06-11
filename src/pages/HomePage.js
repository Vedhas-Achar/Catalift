// src/pages/HomePage.js
import React from 'react';
import Header from '../components/Header';

const HomePage = ({ onShowResults }) => {
  return (
    <div className="container">
      <Header />
      <main className="homepage">
        {/* 1. Add a wrapper div around the upload sections */}
        <div className="upload-container">
          <div className="upload-section">
            <h2>Add Mentors</h2>
            <div className="drop-box">Drag & Drop Mentor PDFs here</div>
            <p>or</p>
            <button className="btn-secondary">Browse Files</button>
          </div>
          <div className="upload-section">
            <h2>Add Mentee</h2>
            <div className="drop-box">Drag & Drop Mentee PDF here</div>
            <p>or</p>
            <button className="btn-secondary">Browse File</button>
          </div>
        </div>

        {/* 2. The button is now a separate item in the main layout */}
        <button className="btn-primary" onClick={onShowResults}>
          Compare Matches
        </button>
      </main>
    </div>
  );
};

export default HomePage;