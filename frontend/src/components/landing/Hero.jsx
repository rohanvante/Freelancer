import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-20 px-4 md:px-8 text-center rounded-lg shadow-lg mt-8 mx-4">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
        Your Gateway to <span className="text-yellow-300">Freelance Success</span>
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
        Connect with top talent and exciting projects. Streamline your freelance journey from discovery to delivery.
      </p>
      <div className="space-x-4">
        <Link to="/find-jobs" className="bg-white text-indigo-700 px-6 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-200 shadow-md">
          Find Work
        </Link>
        <Link to="/contact" className="border-2 border-white text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-indigo-700 transition-colors duration-200 shadow-md">
          Contact Us
        </Link>
      </div>
    </section>
  );
}

export default Hero;
