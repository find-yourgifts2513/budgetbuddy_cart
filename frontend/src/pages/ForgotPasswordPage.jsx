import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Sparkles, Mail, AlertCircle, Loader2, CheckCircle2, ArrowLeft } from 'lucide-react';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) { setError('Please enter your email address.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email.'); return; }

    setLoading(true);
    setError('');
    // Simulate API call (mock — no real password reset endpoint needed for demo)
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 px-4 py-12">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/3 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-3 mb-4">
            <ShoppingCart className="w-6 h-6 text-purple-400" />
            <span className="text-white font-bold text-xl">BudgetBuddy</span>
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">Forgot Password?</h1>
          <p className="text-slate-400">We'll send you a reset link</p>
        </div>

        {/* Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
          {!sent ? (
            <>
              {error && (
                <div className="flex items-center gap-2 bg-red-500/20 border border-red-500/40 text-red-200 rounded-xl px-4 py-3 mb-5 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-1.5">Your Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setError(''); }}
                      placeholder="you@example.com"
                      autoFocus
                      className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-500 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-60 text-white font-semibold rounded-xl py-3 flex items-center justify-center gap-2 transition-all duration-200 shadow-lg"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                  {loading ? 'Sending…' : 'Send Reset Link'}
                </button>
              </form>

              <div className="mt-5 bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-slate-400">
                <p className="font-medium text-slate-300 mb-1">📋 For this demo project:</p>
                <p>Use <span className="text-emerald-400">user@budgetbuddy.com</span> or <span className="text-amber-400">admin@budgetbuddy.com</span> to request a reset link. The email is simulated.</p>
              </div>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full mb-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Check Your Inbox!</h2>
              <p className="text-slate-400 text-sm mb-1">
                A password reset link has been sent to:
              </p>
              <p className="text-purple-400 font-medium mb-5">{email}</p>
              <p className="text-xs text-slate-500">
                (For this demo, the email is simulated. Use the demo login buttons to access the app.)
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={() => { setSent(false); setEmail(''); }}
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-slate-300 font-medium rounded-xl py-2.5 text-sm transition"
                >
                  Try Again
                </button>
                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-xl py-2.5 text-sm transition"
                >
                  Back to Login
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-slate-500 text-sm mt-6">
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-medium transition inline-flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
