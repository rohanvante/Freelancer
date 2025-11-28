import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ onOpenChat }) {
  return (
    <header className="bg-[#111518] p-4 md:px-8 flex items-center justify-between shadow-lg z-10">
      <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em]">
        Freelance<span className="text-indigo-400">Hub</span>
      </h2>

      <nav className="hidden md:flex space-x-6">
        <Link to="/" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">
          Home
        </Link>
        <Link to="/features" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">
          Features
        </Link>
        <Link to="/services" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">
          Services
        </Link>
        <Link to="/contact" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-200">
          Contact
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        <button
          onClick={() => onOpenChat && onOpenChat("Hello! How can I help you with FreelanceHub today?")}
          className="bg-purple-600 text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-purple-700 transition-all duration-300 ease-in-out shadow-md flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
            <path d="M216,40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H88v32a8,8,0,0,0,13.66,5.66L152,192h64a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM208,176H145.34L104,217.34V184H40V56H208Z"></path>
          </svg>
          AI Chat
        </button>

        {/* Find Work must lead to login page */}
        <Link to="/login" className="bg-indigo-600 text-white px-5 py-2 rounded-full font-bold text-base hover:bg-indigo-700 transition-all duration-300 ease-in-out shadow-md hidden md:block">
          Find Work
        </Link>
      </div>

      {/* mobile menu placeholder */}
      <button className="md:hidden flex items-center justify-center h-12 w-12 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded-full">
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" viewBox="0 0 256 256">
          <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"></path>
        </svg>
      </button>
    </header>
  );
}
