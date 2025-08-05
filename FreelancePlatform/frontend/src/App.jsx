
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/index'; // Import the new HomePage (from index.jsx)
import LoginPage from './pages/login';
import RegisterPage from './pages/register';
import NotFoundPage from './pages/404';

function App() {
  return (
    <Router>
      {/* The HomePage now includes its own header and footer and full layout */}
      <Routes>
        <Route path="/" element={<HomePage />} /> {/* Render HomePage for the root path */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* Add more routes here as we build them */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;

