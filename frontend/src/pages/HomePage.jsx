// frontend/src/pages/HomePage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ChatbotModal from "../components/common/ChatbotModal";

function HomePage() {
  const navigate = useNavigate();
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [initialChatbotPrompt, setInitialChatbotPrompt] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const openChatbotWithPrompt = (prompt) => {
    setInitialChatbotPrompt(prompt);
    setIsChatbotOpen(true);
    setMobileOpen(false);
  };

  const handleCloseChatbot = () => {
    setIsChatbotOpen(false);
    setInitialChatbotPrompt("");
  };

  // helper for mobile links to both navigate and close mobile menu
  const navTo = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#111518] text-white overflow-x-hidden">
      {/* Header/Navbar */}
      <header className="bg-[#111518] p-4 md:px-8 flex items-center justify-between shadow-lg z-10">
        <div className="flex items-center gap-6">
          <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">Freelance<span className="text-indigo-400">Hub</span></h2>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">Home</Link>
          <Link to="/features" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">Features</Link>
          <Link to="/services" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">Services</Link>
          <Link to="/contact" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          {/* AI Chatbot Button */}
          <button
            onClick={() => openChatbotWithPrompt("Hello! How can I help you with FreelanceHub today?")}
            className="bg-purple-600 text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-purple-700 transition-all duration-300 ease-in-out shadow-md flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
              <path d="M216,40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H88v32a8,8,0,0,0,13.66,5.66L152,192h64a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM208,176H145.34L104,217.34V184H40V56H208Z"></path>
            </svg>
            AI Chat
          </button>

          {/* Find Work button -> /login */}
          <button
            onClick={() => navigate("/login")}
            className="bg-indigo-600 text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-indigo-700 hidden md:inline-block"
          >
            Find Work
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen((s) => !s)}
            className="md:hidden flex items-center justify-center h-10 w-10 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded-full"
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
              <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"></path>
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu (slide down) */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0c1114] border-b border-[#14242a] p-4 space-y-3 z-20">
          <button onClick={() => navTo("/")} className="w-full text-left text-gray-300 hover:text-white p-2 rounded-md">Home</button>
          <button onClick={() => navTo("/features")} className="w-full text-left text-gray-300 hover:text-white p-2 rounded-md">Features</button>
          <button onClick={() => navTo("/services")} className="w-full text-left text-gray-300 hover:text-white p-2 rounded-md">Services</button>
          <button onClick={() => navTo("/contact")} className="w-full text-left text-gray-300 hover:text-white p-2 rounded-md">Contact</button>
          <button onClick={() => { setMobileOpen(false); navigate("/login"); }} className="w-full text-left text-white bg-indigo-600 px-3 py-2 rounded-md">Find Work</button>
          <button onClick={() => openChatbotWithPrompt("Hello! How can I help you with FreelanceHub today?")} className="w-full text-left text-gray-300 p-2 rounded-md">AI Chat</button>
        </div>
      )}

      <main className="flex-grow">
        {/* Hero Section */}
        <section
          className="relative flex min-h-[500px] md:min-h-[600px] flex-col justify-end px-4 pb-12 md:px-10 md:pb-20 bg-cover bg-center bg-no-repeat rounded-b-xl shadow-xl mx-auto mt-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=60")',
          }}
        >
          <div className="max-w-4xl mx-auto text-center md:text-left">
            <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight mb-4">
              Your Gateway to <span className="text-yellow-300">Freelance Success</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto md:mx-0 opacity-90">
              Connect with top talent and exciting projects. Streamline your freelance journey from discovery to delivery.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              {/* Find Work -> login */}
              <button
                onClick={() => navigate("/login")}
                className="bg-indigo-600 text-white px-7 py-3 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105"
              >
                Find Work
              </button>

              {/* Contact Us -> /contact */}
              <Link to="/contact" className="border-2 border-white text-white px-7 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-indigo-700 transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Services preview (click opens chatbot) */}
        <section id="services" className="px-4 py-16 md:px-10 md:py-24 bg-[#111518]">
          <div className="max-w-6xl mx-auto flex flex-col gap-12">
            <div className="text-center md:text-left">
              <h2 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">Our Services</h2>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto md:mx-0">We offer a comprehensive suite of services to help you succeed in the digital landscape.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceCard title="Design" desc="We create visually stunning and user-friendly designs that captivate your audience." onClick={() => openChatbotWithPrompt("Tell me about your design services")} />
              <ServiceCard title="Development" desc="We build robust and scalable applications using the latest technologies." onClick={() => openChatbotWithPrompt("Tell me about your development services")} />
              <ServiceCard title="Strategy" desc="We develop tailored strategies to help you achieve your business goals." onClick={() => openChatbotWithPrompt("Tell me about strategy services")} />
            </div>
          </div>
        </section>

        {/* Features & CTA */}
        <section id="features" className="px-4 py-16 md:px-10 md:py-24 bg-[#111518]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">Features</h2>
            <p className="text-gray-300 text-lg mb-8">Explore our platform's features designed to enhance collaboration and productivity for both clients and freelancers.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FeatureCard title="For Clients" desc="Connect with top-tier freelancers, manage projects seamlessly, and ensure timely payments." />
              <FeatureCard title="For Freelancers" desc="Showcase your skills, find exciting projects, and get paid securely and on time." />
            </div>
          </div>
        </section>

        <section className="px-4 py-16 md:px-10 md:py-24 bg-[#111518] text-center">
          <div className="max-w-4xl mx-auto flex flex-col gap-8">
            <h2 className="text-white text-4xl md:text-5xl font-extrabold leading-tight">Ready to Elevate Your Digital Presence?</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">Let's discuss your project and how we can help you achieve your goals.</p>
            <div className="flex justify-center">
              {/* Get Started -> login */}
              <button onClick={() => navigate("/login")} className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105">
                Get Started
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#111518] px-5 py-10 text-center border-t border-[#3b4854]">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <Link to="/about" className="text-[#9cabba] hover:text-indigo-400">About Us</Link>
            <Link to="/services" className="text-[#9cabba] hover:text-indigo-400">Services</Link>
            <Link to="/portfolio" className="text-[#9cabba] hover:text-indigo-400">Portfolio</Link>
            <Link to="/contact" className="text-[#9cabba] hover:text-indigo-400">Contact</Link>
          </div>

          <p className="text-[#9cabba] text-base">© {new Date().getFullYear()} FreelanceHub. All rights reserved.</p>
        </div>
      </footer>

      {/* Chatbot Modal */}
      <ChatbotModal isOpen={isChatbotOpen} onClose={handleCloseChatbot} initialMessage={initialChatbotPrompt} />
    </div>
  );
}

function ServiceCard({ title, desc, onClick }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-[#3b4854] bg-[#1b2127] p-6 transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md cursor-pointer" onClick={onClick}>
      <div className="text-indigo-400">●</div>
      <h3 className="text-white text-xl font-bold leading-tight">{title}</h3>
      <p className="text-[#9cabba]">{desc}</p>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="bg-[#071827] border border-[#0f2732] p-6 rounded-xl">
      <h3 className="text-white text-xl font-semibold">{title}</h3>
      <p className="text-gray-300 mt-2">{desc}</p>
    </div>
  );
}

export default HomePage;
