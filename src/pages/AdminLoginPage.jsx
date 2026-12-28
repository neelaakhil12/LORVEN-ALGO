import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Crown,
  Eye,
  EyeOff,
  Layers,
  Lock,
  Mail,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { EmeraldBullVisual } from '../components/TradingMockups';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);

  return (
    <div className="min-h-screen hero-emerald-bg text-white relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 trading-grid opacity-30 pointer-events-none" />

      <header className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/">
          <BrandLogo dark />
        </Link>
        <Link to="/login" className="text-xs font-bold text-emerald-300 hover:underline">
          ← Back to User Login
        </Link>
      </header>

      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-4 py-1.5 text-xs font-bold text-emerald-300">
            <ShieldCheck className="w-4 h-4" /> Admin Portal
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Admin <span className="text-emerald-400">Login</span>
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/80 max-w-lg">
            Manage users, strategies, subscriptions, platform content and system settings.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
            {[
              { title: 'User Management', desc: 'Manage subscribers and access', icon: Users },
              { title: 'Strategies & Plans', desc: 'Create, update and manage strategies', icon: Layers },
              { title: 'Reports & Analytics', desc: 'Track performance, revenue and usage', icon: BarChart3 },
              { title: 'Platform Settings', desc: 'Control content, integrations & configs', icon: Settings },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl glass-dark-card p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{item.title}</div>
                  <div className="text-xs text-emerald-100/70 mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <EmeraldBullVisual className="w-60 h-44" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl bg-white text-slate-900 p-7 sm:p-9 shadow-2xl">
            <div className="text-center">
              <BrandLogo className="mx-auto" />
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-extrabold text-emerald-800">
                <Crown className="w-3.5 h-3.5 text-emerald-600" /> Admin Portal
              </div>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-900">Login to Admin Panel</h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate('/dashboard');
              }}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    defaultValue="admin@lorvenalgo.com"
                    placeholder="Enter admin email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    required
                    defaultValue="••••••••••••"
                    placeholder="Enter password"
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 font-semibold text-slate-600">
                  <input type="checkbox" defaultChecked className="accent-emerald-600" />
                  Remember me
                </label>
                <button type="button" className="font-bold text-emerald-700 hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 py-3.5 text-sm font-bold text-white shadow-lg flex items-center justify-center gap-2"
              >
                Login to Admin <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
