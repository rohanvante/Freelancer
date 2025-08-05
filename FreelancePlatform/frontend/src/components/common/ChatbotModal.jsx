
import React, { useState, useRef, useEffect } from 'react';
import aiService from '../../services/aiService'; // Path is correct relative to ChatbotModal.jsx

function ChatbotModal({ isOpen, onClose, initialMessage }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      if (initialMessage && messages[0]?.text !== initialMessage) {
        setMessages([{ sender: 'ai', text: initialMessage }]);
        if (initialMessage !== "Hi there! I'm your AI assistant. How can I help you today?") {
            handleSendMessage(initialMessage);
        }
      } else if (messages.length === 0) {
        setMessages([{ sender: 'ai', text: "Hi there! I'm your AI assistant. How can I help you today?" }]);
      }
    }
  }, [isOpen, initialMessage]);

  const handleSendMessage = async (messageToSend = input) => {
    if (messageToSend.trim() === '') return;

    const userMessage = { sender: 'user', text: messageToSend.trim() };
    if (messageToSend === input) {
        setMessages((prevMessages) => [...prevMessages, userMessage]);
    }
    setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await aiService.getAiResponse(messageToSend.trim());
      setMessages((prevMessages) => [...prevMessages, { sender: 'ai', text: aiResponse }]);
    } catch (error) {
      console.error('Failed to get AI response:', error);
      setMessages((prevMessages) => [...prevMessages, { sender: 'ai', text: "Oops! Something went wrong. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-gray-800 rounded-lg shadow-xl w-11/12 md:w-2/3 lg:w-1/3 h-3/4 flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h3 className="text-xl font-bold text-white">AI Assistant</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors duration-200">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
          {messages.map((msg, index) => (
            <div key={index} className={`flex mb-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-lg ${
                msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-200'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start mb-3">
              <div className="max-w-[80%] p-3 rounded-lg bg-gray-700 text-gray-200">
                <div className="animate-pulse flex space-x-2">
                  <div className="rounded-full bg-gray-500 h-2 w-2"></div>
                  <div className="rounded-full bg-gray-500 h-2 w-2"></div>
                  <div className="rounded-full bg-gray-500 h-2 w-2"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-gray-700 flex">
          <input
            type="text"
            className="flex-1 bg-gray-700 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
          <button
            onClick={() => handleSendMessage()}
            className="ml-3 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatbotModal;
