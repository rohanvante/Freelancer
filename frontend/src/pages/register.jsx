// frontend/src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('freelancer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      // after successful register
await authService.register({ email, password, role });
navigate('/dashboard');

    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gray-900 font-sans">
      <div className="relative z-10 flex w-full max-w-5xl overflow-hidden rounded-3xl bg-gray-800 shadow-2xl">
        <div className="hidden w-1/2 p-10 lg:flex flex-col justify-center items-center bg-cover bg-center" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCLSKiQ_v-KbldbxIysLfaqDLOx_tMpspKqjECw-RqktFRZLf5ay7cgzNWoTnJmXI3sqlwQZjOOKF_8K9_WqpOoGFqbUSETq-ANOPJvqD0UOEZ7v7IrGCuNtnG1xf1q9jVtvqjZXosiRTa_3ibSD9fNmYTWs1XRA_rkDwBMsLlQLVZdmujZ9lQr6yf8MoS8mismbhBep6dZNoXubMGzRP6SA0Mecqn6lMSavzArghB3_QbMSpTTKVhHfIc4bUcgHJdZ8-6HoWUw950")' }}>
          <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">Join Our Community</h1>
          <p className="text-xl text-gray-200 text-center drop-shadow-lg px-8">Sign up to get started on your freelance journey.</p>
        </div>

        <div className="w-full lg:w-1/2 p-8 md:p-16 bg-gray-900 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-white mb-2 text-center">Create an Account</h2>
          <p className="text-gray-400 mb-8 text-center">Get started by providing your details below.</p>

          <form onSubmit={handleRegister} className="space-y-6">
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
              <input placeholder="you@example.com" type="email" className="w-full rounded-xl border-gray-700 bg-gray-800 text-white p-3" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
              <input placeholder="••••••••" type="password" className="w-full rounded-xl border-gray-700 bg-gray-800 text-white p-3" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Confirm Password</label>
              <input placeholder="••••••••" type="password" className="w-full rounded-xl border-gray-700 bg-gray-800 text-white p-3" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>

            <div className="flex justify-between items-center bg-gray-800 rounded-full h-12 p-1">
              <button type="button" onClick={() => setRole('client')} className={`flex-1 h-full rounded-full font-semibold ${role === 'client' ? 'bg-gray-700 text-white' : 'text-gray-400'}`}>Client</button>
              <button type="button" onClick={() => setRole('freelancer')} className={`flex-1 h-full rounded-full font-semibold ${role === 'freelancer' ? 'bg-gray-700 text-white' : 'text-gray-400'}`}>Freelancer</button>
            </div>

            <button type="submit" disabled={loading} className="w-full rounded-full bg-indigo-600 text-white py-3 font-bold text-lg hover:bg-indigo-700 transition">
              {loading ? 'Signing up...' : 'Sign up'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-400">Already have an account? <Link to="/login" className="font-semibold text-indigo-500">Log in</Link></div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
