// frontend/src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // attempt login (keep your existing auth flow)
      await authService.login({ email, password });

      // store email (and optionally other user info) locally so Dashboard can read it
      localStorage.setItem('userEmail', email);
      // If you have a name returned from authService, store it too:
      // localStorage.setItem('userName', returnedName);

      // redirect to dashboard after successful login
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gray-900 font-sans">
      <div className="relative z-10 flex w-full max-w-5xl overflow-hidden rounded-3xl bg-gray-800 shadow-2xl">
        <div className="hidden w-1/2 p-10 lg:flex flex-col justify-center items-center bg-cover bg-center transition-all duration-500 ease-in-out transform hover:scale-105" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCyCPiCDlzHtl0gCF8pKVmzVH6UarUp2gefLAIwIRKDPWyzfxW5BfbtOQzlC1MIbqi_Vb1ExfHIQtTYP3phK_CS4fDKt_yRnzyEf0zQFRpFlqF5n9Q_Y39bykzUobPXCPjmf8PPr3SeI5-nF4JWYzqo39e5I-XpYEOLk7-bMNXVgRhbPGo5-RfffEmpOVhWxg6dqF3szVwsfFS1ESlbwsXcxifj2xh95IqyZbdrIyS4JwnlLnu3Y3WPg1oc6lqTsODYO1C302CmeM4")' }}>
          <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">Login to Your World</h1>
          <p className="text-xl text-gray-200 text-center drop-shadow-lg px-8">Your gateway to freelance success. Log in and find your next big project.</p>
        </div>

        <div className="w-full lg:w-1/2 p-8 md:p-16 bg-gray-900 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-white mb-2 text-center">Welcome Back!</h2>
          <p className="text-gray-400 mb-8 text-center">Log in to your account to continue.</p>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
              <input placeholder="you@example.com" type="email" className="w-full rounded-xl border-gray-700 bg-gray-800 text-white p-3" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
              <input placeholder="••••••••" type="password" className="w-full rounded-xl border-gray-700 bg-gray-800 text-white p-3" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <button type="submit" disabled={loading} className="w-full rounded-full bg-indigo-600 text-white py-3 font-bold text-lg hover:bg-indigo-700 transition">
              {loading ? 'Logging in...' : 'Log in'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-400">Forgot your password? <Link to="#" className="font-semibold text-indigo-500">Reset it</Link></p>

          <div className="mt-4 text-center text-sm text-gray-400">Don't have an account? <Link to="/register" className="font-semibold text-indigo-500">Sign up</Link></div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
