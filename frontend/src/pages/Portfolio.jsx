import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ChatbotModal from '../components/common/ChatbotModal';

export default function Portfolio() {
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

  // sample portfolio items
  const items = [
    { id: 1, title: 'Mobile App - Foodie', desc: 'React Native app for food ordering', tags: ['React Native','Firebase'] },
    { id: 2, title: 'E-commerce Dashboard', desc: 'Admin dashboard built with React & Tailwind', tags: ['React','Tailwind'] },
    { id: 3, title: 'Branding Package', desc: 'Logo + identity for startup', tags: ['Branding','Design'] },
    { id: 4, title: 'Data Visuals', desc: 'Interactive charts for analytics', tags: ['D3','React'] },
  ];

  return (
    <div className="relative flex min-h-screen flex-col bg-[#111518] text-white overflow-x-hidden">
      {/* Header */}
      <header className="bg-[#111518] p-4 md:px-8 flex items-center justify-between shadow-lg z-10">
        <h2 className="text-white text-2xl font-bold">Freelance<span className="text-indigo-400">Hub</span></h2>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="text-gray-300 hover:text-indigo-400">Home</Link>
          <Link to="/features" className="text-gray-300 hover:text-indigo-400">Features</Link>
          <Link to="/services" className="text-gray-300 hover:text-indigo-400">Services</Link>
          <Link to="/contact" className="text-gray-300 hover:text-indigo-400">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={() => openChatbotWithPrompt("Show me portfolio highlights")} className="bg-purple-600 px-4 py-2 rounded-full text-white">AI Chat</button>
          <Link to="/login" className="bg-indigo-600 px-5 py-2 rounded-full text-white hidden md:block">Find Work</Link>
        </div>
      </header>

      <main className="flex-grow py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-extrabold">Portfolio</h1>
            <div className="text-sm text-gray-400">Explore recent projects and case studies</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((it) => (
              <article key={it.id} className="bg-[#071827] border border-[#0f2732] rounded-xl p-5 hover:shadow-lg">
                <div className="h-40 rounded-md bg-gradient-to-br from-indigo-600 to-purple-600 mb-4 flex items-center justify-center text-white font-bold text-xl">
                  {it.title.split(' ')[0]}
                </div>
                <h3 className="text-lg font-semibold">{it.title}</h3>
                <p className="text-gray-400 text-sm mt-2">{it.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {it.tags.map((t) => <span key={t} className="text-xs bg-[#021826] py-1 px-2 rounded text-indigo-200">{t}</span>)}
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="px-3 py-2 rounded-md bg-indigo-600 text-white">View Case</button>
                  <Link to="/contact" className="px-3 py-2 rounded-md border border-gray-600">Contact</Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/login" className="bg-indigo-600 px-6 py-3 rounded-full text-white">Get Started</Link>
          </div>
        </div>
      </main>

      <footer className="bg-[#111518] px-5 py-10 text-center border-t border-[#3b4854]">
        <div className="max-w-6xl mx-auto text-[#9cabba]">© {new Date().getFullYear()} FreelanceHub. All rights reserved.</div>
      </footer>

      <ChatbotModal isOpen={isChatbotOpen} onClose={handleCloseChatbot} initialMessage={initialChatbotPrompt} />
    </div>
  );
}
