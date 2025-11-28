// frontend/src/components/common/ChatbotModal.jsx
import React, { useState, useRef, useEffect } from 'react';
import aiService from '../../services/aiService'; // adjust path if needed

function ChatbotModal({ isOpen, onClose, initialMessage }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    // If initialMessage provided, show it as first AI message and also send it (if not default greeting)
    if (initialMessage) {
      // If initialMessage already present as first message, don't duplicate
      if (messages.length === 0 || messages[0]?.text !== initialMessage) {
        setMessages([{ sender: 'ai', text: initialMessage }]);
        if (initialMessage !== "Hi there! I'm your AI assistant. How can I help you today?") {
          // trigger AI handling for the prompt (keeps behavior you had)
          handleSendMessage(initialMessage, { skipUserEcho: true });
        }
      }
    } else {
      // default greeting if nothing else
      if (messages.length === 0) {
        setMessages([{ sender: 'ai', text: "Hi there! I'm your AI assistant. How can I help you today?" }]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialMessage]);

  // messageToSend param and options lets us reuse the function for initial prompts without echoing user UI message
  const handleSendMessage = async (messageToSend = input, options = { skipUserEcho: false }) => {
    if (!messageToSend || messageToSend.trim() === '') return;

    const trimmed = messageToSend.trim();

    // Optionally add the user's message bubble to UI (skipUserEcho used for initial AI prompts)
    if (!options.skipUserEcho) {
      setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    }

    // clear input only if the message came from input
    if (messageToSend === input) setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await aiService.getAiResponse(trimmed);
      setMessages((prev) => [...prev, { sender: 'ai', text: aiResponse }]);
    } catch (err) {
      console.error('Failed to get AI response:', err);
      setMessages((prev) => [...prev, { sender: 'ai', text: "Oops! Something went wrong. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // If closed, render nothing (parent controls persistence). Panel remains visible until onClose() is called.
  if (!isOpen) return null;

  return (
    // Right-side panel container (no full-screen overlay)
    <div
      className="fixed right-0 top-0 h-full z-50 flex"
      aria-hidden={!isOpen}
      aria-live="polite"
    >
      {/* panel */}
      <aside
        role="dialog"
        aria-modal="false"
        aria-label="AI Assistant"
        className="transform translate-x-0 transition-transform duration-300 ease-out
                   w-[360px] md:w-[400px] lg:w-[420px] h-full bg-gray-900 shadow-2xl flex flex-col"
        style={{ minWidth: 320 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              AI
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">AI Assistant</h3>
              <p className="text-xs text-gray-400">I'm here to help — ask me anything</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Minimize placeholder - you can implement minimize logic if desired */}
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close chat"
              className="p-2 rounded hover:bg-gray-800 transition-colors text-gray-300"
              title="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] break-words p-3 rounded-lg ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-md rounded-tl-md'
                  : 'bg-gray-800 text-gray-200 rounded-bl-md rounded-tr-md'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[60%] p-3 rounded-lg bg-gray-800 text-gray-200">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full animate-pulse bg-gray-500" />
                  <div className="h-2 w-2 rounded-full animate-pulse bg-gray-500" />
                  <div className="h-2 w-2 rounded-full animate-pulse bg-gray-500" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-3 py-3 border-t border-gray-800 bg-gray-900">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              placeholder="Type your message..."
              className="flex-1 bg-gray-800 text-white placeholder-gray-400 border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Type your message"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isLoading}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Send message"
            >
              Send
            </button>
          </div>
        </div>
      </aside>

      {/* Optional clickable slim area to the left of the panel to allow user to click to close - commented out
          <div className="w-4 h-full cursor-pointer" onClick={onClose} />
        */}
    </div>
  );
}

export default ChatbotModal;
