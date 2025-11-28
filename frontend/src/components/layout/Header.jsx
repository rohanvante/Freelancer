import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-white shadow-sm p-4 md:px-8 flex justify-between items-center rounded-b-lg">
      <div className="text-2xl font-bold text-indigo-700">
        Freelance<span className="text-gray-800">Hub</span>
      </div>
      <nav className="space-x-4">
        <Link to="/" className="text-gray-600 hover:text-indigo-700 font-medium">Home</Link>
        <Link to="/features" className="text-gray-600 hover:text-indigo-700 font-medium">Features</Link>
        <Link to="/contact" className="text-gray-600 hover:text-indigo-700 font-medium">Contact</Link>
        <Link to="/login" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-200">
          Find Work
        </Link>
      </nav>
    </header>
  );
}

export default Header;
