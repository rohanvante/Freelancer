import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ChatbotModal from '../components/common/ChatbotModal';

export default function About() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [initialChatbotPrompt, setInitialChatbotPrompt] = useState('');

  const openChatbotWithPrompt = (prompt) => {
    setInitialChatbotPrompt(prompt);
    setIsChatbotOpen(true);
  };
  const handleCloseChatbot = () => {
    setIsChatbotOpen(false);
    setInitialChatbotPrompt('');
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#111518] text-white overflow-x-hidden">
      {/* Header */}
      <header className="bg-[#111518] p-4 md:px-8 flex items-center justify-between shadow-lg z-10">
        <h2 className="text-white text-2xl font-bold leading-tight">Freelance<span className="text-indigo-400">Hub</span></h2>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="text-gray-300 hover:text-indigo-400">Home</Link>
          <Link to="/features" className="text-gray-300 hover:text-indigo-400">Features</Link>
          <Link to="/services" className="text-gray-300 hover:text-indigo-400">Services</Link>
          <Link to="/contact" className="text-gray-300 hover:text-indigo-400">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => openChatbotWithPrompt("Hello! Tell me about FreelanceHub")}
            className="bg-purple-600 px-4 py-2 rounded-full text-white text-sm flex items-center gap-2"
          >
            AI Chat
          </button>
          <Link to="/login" className="bg-indigo-600 px-5 py-2 rounded-full text-white hidden md:block">Find Work</Link>
        </div>
      </header>

      <main className="flex-grow">
        <section className="max-w-6xl mx-auto p-6 md:p-12">
          <div className="bg-[#071827] border border-[#0f2732] rounded-xl p-8">
            <h1 className="text-4xl font-extrabold mb-4">About Us</h1>
            <p className="text-gray-300 leading-relaxed mb-6">
              FreelanceHub is a platform that connects talented freelancers with clients
              who need high-quality, reliable work. Our mission is to simplify hiring,
              improve project delivery, and create a fair marketplace for both sides.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-[#03151a] rounded-lg border border-[#08222a]">
                <h3 className="text-lg font-semibold">Our Vision</h3>
                <p className="text-gray-400 text-sm mt-2">To be the most trusted freelance marketplace for professionals and businesses worldwide.</p>
              </div>
              <div className="p-4 bg-[#03151a] rounded-lg border border-[#08222a]">
                <h3 className="text-lg font-semibold">Our Values</h3>
                <p className="text-gray-400 text-sm mt-2">Quality, transparency, fairness, and timeliness.</p>
              </div>
              <div className="p-4 bg-[#03151a] rounded-lg border border-[#08222a]">
                <h3 className="text-lg font-semibold">How We Work</h3>
                <p className="text-gray-400 text-sm mt-2">We match skills to jobs using AI recommendations and let freelancers submit deliverables through built-in flows.</p>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-semibold mb-4">Meet the Team</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {['Rohan', 'Pooja', 'Shreedevi'].map((name) => (
                  <div key={name} className="bg-[#021826] rounded-lg p-4 text-center border border-[#08303a]">
                    <div className="w-20 h-20 rounded-full bg-indigo-600 mx-auto flex items-center justify-center text-white font-bold mb-3">{name[0]}</div>
                    <div className="text-white font-medium">{name} </div>
                    <div className="text-xs text-gray-400">Team Member</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <Link to="/contact" className="bg-indigo-600 px-5 py-2 rounded-md">Contact Us</Link>
              <Link to="/login" className="border border-white px-5 py-2 rounded-md">Get Started</Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#111518] px-5 py-10 text-center border-t border-[#3b4854]">
        <div className="max-w-6xl mx-auto text-[#9cabba]">© {new Date().getFullYear()} FreelanceHub. All rights reserved.</div>
      </footer>

      <ChatbotModal isOpen={isChatbotOpen} onClose={handleCloseChatbot} initialMessage={initialChatbotPrompt} />
    </div>
  );
}
