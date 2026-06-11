import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import ResultsPage from './pages/ResultsPage';
import Chatbot from './components/Chatbot'; // <-- 1. Import Chatbot
import './index.css';

function App() {
  const [showResults, setShowResults] = useState(false);

  return (
    <div className="App">
      {showResults ? (
        <ResultsPage onGoBack={() => setShowResults(false)} />
      ) : (
        <HomePage onShowResults={() => setShowResults(true)} />
      )}
      <Chatbot /> {/* <-- 2. Add Chatbot here */}
    </div>
  );
}

export default App;