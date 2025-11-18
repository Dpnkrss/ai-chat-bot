import React from 'react';
import './ChatBotStart.css';

const ChatBotStart = ({ onStartChat }) => {
  return (
    <div className='start-Page'>
      <button className='start-page-btn' onClick={onStartChat}>
        Chat AI
      </button>
    </div>
  );
};

export default ChatBotStart;
