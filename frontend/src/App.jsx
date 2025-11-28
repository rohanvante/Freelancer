// frontend/src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// IMPORTANT: adjust these imports to match your actual filenames (case sensitive)
import HomePage from "./pages/index";         // <-- should exist
import FeaturesPage from "./pages/FeaturesPage"; // <-- should exist
import ServicesPage from "./pages/ServicesPage"; // <-- should exist
import ContactPage from "./pages/ContactPage"; 
import About from './pages/About';
import Portfolio from './pages/Portfolio';
  // <-- should exist
import LoginPage from "./pages/login";           // <-- adapt path/casing if needed
import NotFoundPage from "./pages/404";          // <-- your 404 page

// Optional other pages
import AdminPanel from "./pages/AdminPanel";
import FreelancerPanel from "./pages/FreelancerPanel";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public pages used by the navbar */}
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />

        {/* Optional pages */}
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/freelancer" element={<FreelancerPanel />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* 404 / fallback (must be last) */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Router>
  );
}
