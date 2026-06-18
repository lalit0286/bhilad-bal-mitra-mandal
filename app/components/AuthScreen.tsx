'use client';
import { useState } from 'react';
import { Eye, EyeOff, LogIn, Loader2, AlertCircle, Info } from 'lucide-react';
import { signIn, DEMO_EMAIL, DEMO_PASSWORD, AuthUser } from '../lib/supabase';

interface Props {
  onLogin: (user: AuthUser) => void;
}

export default function AuthScreen({ onLogin }: Props) {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please enter both email and password.'); return; }
    setLoading(true); setError('');
    const { user, error: err } = await signIn(email, password);
    setLoading(false);
    if (err || !user) { setError(err || 'Login failed.'); return; }
    // Persist demo session
    if (user.id === 'demo-user') localStorage.setItem('bmm_demo_session', JSON.stringify(user));
    onLogin(user);
  };

  const fillDemo = () => { setEmail(DEMO_EMAIL); setPassword(DEMO_PASSWORD); setError(''); };

  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-950 px-4 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 rangoli-bg opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-indigo-600/20 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md">
        {/* Logo card */}
        <div className="text-center mb-8">
          <div className="inline-flex w-20 h-20 rounded-3xl marigold-gradient items-center justify-center text-4xl shadow-2xl shadow-amber-500/30 mb-4">
            🕉
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Bal Mitra Mandal</h1>
          <p className="text-amber-400 font-semibold text-sm mt-1 tracking-widest uppercase">Bhilad · 2026</p>
          <p className="text-indigo-400 text-sm mt-2">Ganesh Utsav Management System</p>
        </div>

        {/* Login card */}
        <div className="bg-white rounded-3xl shadow-2xl shadow-black/30 overflow-hidden">
          {/* Card header band */}
          <div className="marigold-gradient px-6 py-4">
            <p className="font-black text-indigo-900 text-lg">Welcome back 🙏</p>
            <p className="text-amber-800 text-xs font-medium mt-0.5">Sign in to manage your event</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl border-2 border-indigo-100 bg-indigo-50/50 text-indigo-900 placeholder:text-indigo-300 text-sm font-medium focus:outline-none focus:border-indigo-400 focus:bg-white transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-12 rounded-xl border-2 border-indigo-100 bg-indigo-50/50 text-indigo-900 placeholder:text-indigo-300 text-sm font-medium focus:outline-none focus:border-indigo-400 focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-indigo-300 hover:text-indigo-600 transition"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 text-red-600 rounded-xl px-4 py-3 text-sm">
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl marigold-gradient font-black text-indigo-900 text-sm shadow-md shadow-amber-200 hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading
                ? <><Loader2 size={16} className="animate-spin" /> Signing in…</>
                : <><LogIn size={16} /> Sign In</>
              }
            </button>
          </form>

          {/* Demo account hint */}
          <div className="mx-6 mb-6 bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Info size={13} className="text-indigo-400 shrink-0" />
              <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Demo Account</p>
            </div>
            <div className="space-y-1 mb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-indigo-400">Email</span>
                <code className="text-xs font-mono bg-white border border-indigo-100 px-2 py-0.5 rounded-lg text-indigo-700">{DEMO_EMAIL}</code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-indigo-400">Password</span>
                <code className="text-xs font-mono bg-white border border-indigo-100 px-2 py-0.5 rounded-lg text-indigo-700">{DEMO_PASSWORD}</code>
              </div>
            </div>
            <button
              type="button"
              onClick={fillDemo}
              className="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition active:scale-[0.98]"
            >
              Use Demo Account
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-indigo-600 text-xs mt-6">
          Jai Shree Ganesh 🙏 · Bal Mitra Mandal Bhilad
        </p>
      </div>
    </div>
  );
}
