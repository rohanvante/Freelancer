import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] bg-gray-100 text-gray-800 p-4">
      <h1 className="text-6xl md:text-9xl font-extrabold text-indigo-600">404</h1>
      <p className="text-2xl md:text-3xl font-semibold mt-4 mb-6">Page Not Found</p>
      <p className="text-lg text-center max-w-md">
        Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
      </p>
      <Link
        to="/"
        className="mt-8 bg-indigo-600 text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-indigo-700 transition-colors duration-200 shadow-md"
      >
        Go to Homepage
      </Link>
    </div>
  );
}

export default NotFoundPage;
