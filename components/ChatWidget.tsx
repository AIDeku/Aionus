
import React, { useState } from 'react';
import { ChatBubbleIcon, PaperAirplaneIcon, XIcon } from './Icons';
import Tooltip from './Tooltip';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Chat Bubble Button */}
      {!isOpen && (
        <Tooltip text="Open Chat">
          <button
            onClick={toggleChat}
            data-magnetic="true"
            className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-transform duration-300 transform hover:scale-110"
            aria-label="Open chat"
          >
            <ChatBubbleIcon className="h-8 w-8" />
          </button>
        </Tooltip>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 h-[28rem] bg-gray-800 border border-gray-700 rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-in-out transform origin-bottom-right">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-gray-900/50 border-b border-gray-700 rounded-t-lg">
            <h3 className="text-lg font-bold text-white">AIONUS Support</h3>
            <Tooltip text="Close Chat">
              <button
                onClick={toggleChat}
                data-magnetic="true"
                className="text-gray-400 hover:text-white"
                aria-label="Close chat"
              >
                <XIcon className="h-6 w-6" />
              </button>
            </Tooltip>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            <div className="flex">
              <div className="bg-indigo-600 text-white p-3 rounded-lg max-w-xs">
                <p className="text-sm">Hi there! How can I help you today?</p>
              </div>
            </div>
             <div className="flex justify-end">
              <div className="bg-gray-700 text-white p-3 rounded-lg max-w-xs">
                <p className="text-sm">I have a question about pricing.</p>
              </div>
            </div>
             <div className="flex">
              <div className="bg-indigo-600 text-white p-3 rounded-lg max-w-xs">
                <p className="text-sm">Of course! I can help with that. What would you like to know?</p>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400"
                aria-label="Chat input"
              />
              <Tooltip text="Send Message">
                <button data-magnetic="true" className="bg-indigo-600 text-white p-2 rounded-md hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:opacity-50" aria-label="Send message">
                  <PaperAirplaneIcon className="h-5 w-5" />
                </button>
              </Tooltip>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;