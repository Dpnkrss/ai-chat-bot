import React, { useState } from 'react';
import ChatBotStart from './Components/ChatBotStart';
import ChatBotApp from './Components/ChatBotApp';

const App = () => {
  const [isChatting, setIsChatting] = useState(false);

  //Handler
  // To go to start chat page
  const handleStartChat = () => {
    setIsChatting(true);
  };

  // To go back to start page from chat page
  const handleGoBack = () => {
    setIsChatting(false);
  };

  return (
    <div className='container'>
      {/*<ChatBotStart />*/}
      <ChatBotApp />
    </div>
  );
};

export default App;
