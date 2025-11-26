import React from 'react';

const ChatBot: React.FC = () => {
  return (
    <div className="flex flex-col h-[600px] border rounded-lg shadow-lg">
      <div className="flex-grow p-4 overflow-y-auto bg-gray-50">
        {/* Chat messages will go here */}
        <div className="flex justify-end mb-2">
          <div className="bg-blue-500 text-white rounded-lg p-3 max-w-xs">
            Hello! How can I help you today?
          </div>
        </div>
        <div className="flex justify-start mb-2">
          <div className="bg-gray-200 text-gray-800 rounded-lg p-3 max-w-xs">
            Hi there! I have a question.
          </div>
        </div>
      </div>
      <div className="p-4 border-t">
        <div className="flex">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-grow px-3 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
