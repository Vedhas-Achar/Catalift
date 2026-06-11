// src/components/Chatbot.js
import React, { useState } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button className="chatbot-toggler" onClick={() => setIsOpen(!isOpen)}>
        <span>💬</span>
      </button>

      {isOpen && (
        <div className="chatbot-window">
          <div className="chat-header">
            <h5>Catalift Assistant</h5>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <div className="chat-body">
            <p className="bot-message">Hello! How can I help you find the perfect mentor today?</p>
          </div>
          <div className="chat-footer">
            <input type="text" placeholder="Type a message..." />
            <button>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;