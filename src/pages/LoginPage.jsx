import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { BrandLogo, DhanBadge } from '../components/BrandLogo';
import { AnimatedCandlesticks } from '../components/MotionPrimitives';
import { EmeraldBullVisual } from '../components/TradingMockups';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('srilatha@lorvenalgo.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen hero-emerald-bg text-white relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 trading-grid opacity-30 pointer-events-none" />
      <AnimatedCandlesticks className="absolute left-1/3 bottom-0 w-96 opacity-35" />

      {/* Top Mini Navbar */}
      <header className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/">
          <BrandLogo dark />
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-emerald-100/80">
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

      {/* Main Split Content */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Branding */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-4 py-1.5 text-xs font-semibold text-emerald-200">
            <Zap className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
            Automated • Smart • Disciplined
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            Trade Smarter with <span className="text-emerald-400">Algorithmic Trading</span>
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/80 max-w-lg">
            Automate, manage and grow your trades with proven strategies and seamless Dhan
            integration.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-6 space-y-4">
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
            <div className="sm:col-span-6">
              <EmeraldBullVisual className="w-full h-48 sm:h-56" />
            </div>
          </div>

          {/* Bottom 4 Metrics */}
          <div className="rounded-2xl glass-dark-card p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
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

        {/* Right White Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl bg-white text-slate-900 p-7 sm:p-9 shadow-2xl">
            <div className="text-center">
              <BrandLogo className="mx-auto" />
              <h2 className="mt-5 text-2xl font-extrabold text-slate-900">Welcome Back</h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Login to your account and continue your trading journey.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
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
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">Password</label>
                  <button type="button" className="text-xs font-bold text-emerald-700 hover:underline">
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
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-emerald-600 rounded" />
                Remember me
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all"
              >
                Login <ArrowRight className="w-4 h-4" />
              </button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-slate-200" />
                <span className="mx-3 text-xs text-slate-400">or</span>
                <div className="flex-grow border-t border-slate-200" />
              </div>

              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="w-full rounded-full border border-slate-200 hover:bg-emerald-50 py-3 text-sm font-bold text-slate-800 flex items-center justify-center gap-2.5 transition-colors"
              >
                <DhanBadge size="sm" />
                Login with Dhan
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-500">
              Don&apos;t have an account?{' '}
              <Link to="/pricing" className="font-bold text-emerald-700 hover:underline">
                Get Started
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
