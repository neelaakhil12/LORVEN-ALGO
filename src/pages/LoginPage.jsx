import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { AnimatedCandlesticks } from '../components/MotionPrimitives';
import { EmeraldBullVisual } from '../components/TradingMockups';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-none hero-emerald-bg text-white relative flex flex-col">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 trading-grid opacity-30" />
        {/* Top & bottom glowing emerald waves (matches mobile login screenshot) */}
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-emerald-500/25 blur-3xl" />
        <AnimatedCandlesticks className="hidden lg:block absolute left-1/3 bottom-0 w-96 opacity-35" />
      </div>

      {/* Desktop Top Mini Navbar (hidden on mobile so login card opens immediately first) */}
      <header className="hidden lg:flex relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 h-20 items-center justify-between">
        <Link to="/">
          <BrandLogo dark />
        </Link>
        <div className="flex items-center gap-6 text-sm font-semibold text-emerald-100/80">
          <Link to="/" className="hover:text-emerald-300">Home</Link>
          <Link to="/how-it-works" className="hover:text-emerald-300">How It Works</Link>
          <Link to="/strategies" className="hover:text-emerald-300">Strategies</Link>
          <Link to="/pricing" className="hover:text-emerald-300">Pricing</Link>
          <Link to="/about" className="hover:text-emerald-300">About Us</Link>
        </div>
        <Link
          to="/pricing"
          className="rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-4 py-1.5 text-xs font-bold text-[#042411] hover:from-emerald-300 hover:to-green-300"
        >
          Get Started
        </Link>
      </header>

      {/* Main Content — Mobile fits cleanly in 100dvh (scrolls only when keyboard opens); Desktop shows split screen */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center justify-center lg:grid lg:grid-cols-12 lg:gap-10">
        {/* Left Branding (Desktop only) */}
        <div className="hidden lg:block lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-4 py-1.5 text-xs font-semibold text-emerald-200">
            <Zap className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
            Automated • Smart • Disciplined
          </div>
          <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight">
            Trade Smarter with <span className="text-emerald-400">Algorithmic Trading</span>
          </h1>
          <p className="text-base text-emerald-100/80 max-w-lg">
            Automate, manage and grow your trades with proven strategies and seamless Dhan
            integration.
          </p>

          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-6 space-y-4">
              {[
                { title: 'Automated Trading', desc: 'Rule-based, disciplined execution', icon: Zap },
                { title: 'Proven Strategies', desc: 'Tested and optimized for results', icon: BarChart3 },
                { title: 'Risk Management', desc: 'Trade with control and confidence', icon: ShieldCheck },
              ].map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <f.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{f.title}</div>
                    <div className="text-xs text-emerald-100/70">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-span-6">
              <EmeraldBullVisual className="w-full h-56" />
            </div>
          </div>

          <div className="rounded-2xl glass-dark-card p-4 grid grid-cols-4 gap-4 text-xs">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="font-extrabold text-white">600+</div>
                <div className="text-emerald-200/70">Active Subscribers</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="font-extrabold text-white">24/7</div>
                <div className="text-emerald-200/70">Automated Trading</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="font-extrabold text-white">99.9%</div>
                <div className="text-emerald-200/70">Platform Uptime</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="font-extrabold text-white">Trusted</div>
                <div className="text-emerald-200/70">&amp; Compliant</div>
              </div>
            </div>
          </div>
        </div>

        {/* White Login Card (First & centered on Mobile; Right side on Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-[420px] lg:max-w-none lg:col-span-5"
        >
          <div className="rounded-[26px] bg-white text-slate-900 px-5 py-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="text-center">
              <Link to="/" className="inline-block">
                <BrandLogo className="mx-auto" />
              </Link>
              <h2 className="mt-3.5 sm:mt-5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Welcome Back
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-[270px] mx-auto leading-snug">
                Login to your account and continue your trading journey.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 sm:mt-6 space-y-3.5 sm:space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-800 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300/90 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-extrabold text-slate-800">Password</label>
                  <button
                    type="button"
                    className="text-xs font-bold text-emerald-700 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300/90 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 accent-emerald-700 rounded"
                />
                Remember me
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#0b7a1f] to-[#086619] hover:from-emerald-800 hover:to-green-800 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-emerald-800/25 flex items-center justify-center gap-2 transition-all"
              >
                Login <ArrowRight className="w-4 h-4" />
              </button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-slate-200" />
                <span className="mx-3 text-xs font-medium text-slate-500">or</span>
                <div className="flex-grow border-t border-slate-200" />
              </div>

              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="w-full rounded-full border border-slate-300 hover:bg-slate-50 py-3 text-sm font-bold text-slate-800 flex items-center justify-center gap-2.5 transition-colors"
              >
                <GoogleIcon />
                Sign in with Google
              </button>
            </form>

            <p className="mt-6 text-center text-xs sm:text-sm text-slate-600">
              Don&apos;t have an account?{' '}
              <Link to="/pricing" className="font-extrabold text-emerald-700 hover:underline">
                Get Started
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
