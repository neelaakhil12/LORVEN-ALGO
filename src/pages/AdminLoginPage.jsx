import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Crown,
  Eye,
  EyeOff,
  Layers,
  Lock,
  LogOut,
  Mail,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { EmeraldBullVisual } from '../components/TradingMockups';

const ADMIN_USERS = [
  { id: 'LOR102458', name: 'Sri Latha', plan: 'Pro Plan', broker: 'Dhan', status: 'Active', pnl: '+₹1,24,360' },
  { id: 'LOR102461', name: 'Rahul Verma', plan: 'Premium Plan', broker: 'Dhan', status: 'Active', pnl: '+₹2,48,900' },
  { id: 'LOR102464', name: 'Ananya Reddy', plan: 'Basic Plan', broker: 'Dhan', status: 'Active', pnl: '+₹42,150' },
  { id: 'LOR102472', name: 'Karthik Nair', plan: 'Pro Plan', broker: 'Pending', status: 'Pending', pnl: '₹0' },
];

export function AdminLoginPage() {
  const [showPwd, setShowPwd] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState('Overview');

  if (authenticated) {
    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f4f9f6] flex flex-col lg:flex-row">
        {/* Admin Sidebar */}
        <aside className="lg:w-64 shrink-0 sidebar-emerald-bg text-white p-5 flex flex-col justify-between border-r border-emerald-500/15">
          <div>
            <div className="flex items-center justify-between mb-6">
              <BrandLogo dark compact />
              <span className="rounded-full bg-emerald-400/20 border border-emerald-400/40 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300">
                ADMIN
              </span>
            </div>

            <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
              {[
                { label: 'Overview', icon: BarChart3 },
                { label: 'Users', icon: Users },
                { label: 'Strategies', icon: Layers },
                { label: 'Settings', icon: Settings },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveSection(item.label)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    activeSection === item.label
                      ? 'bg-gradient-to-r from-emerald-400 to-green-400 text-[#042411] shadow'
                      : 'text-emerald-100/80 hover:bg-emerald-500/15'
                  }`}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <button
            type="button"
            onClick={() => setAuthenticated(false)}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 py-2.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/15"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </aside>

        {/* Admin Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-3 py-0.5 text-xs font-bold">
                <Crown className="w-3.5 h-3.5" /> Admin Control Center
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                {activeSection}
              </h1>
            </div>
            <Link
              to="/"
              className="rounded-full border border-emerald-700/30 bg-white px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-50"
            >
              Visit Main Site →
            </Link>
          </div>

          {/* Admin KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Active Subscribers', val: '642', icon: Users },
              { label: 'Monthly Revenue', val: '₹14.8L', icon: TrendingUp },
              { label: 'Live Strategies', val: '18', icon: Layers },
              { label: 'System Uptime', val: '99.98%', icon: ShieldCheck },
            ].map((k) => (
              <div key={k.label} className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2">
                  <k.icon className="w-5 h-5" />
                </div>
                <div className="text-xs font-semibold text-slate-500">{k.label}</div>
                <div className="text-xl font-extrabold text-slate-900 mt-0.5">{k.val}</div>
              </div>
            ))}
          </div>

          {/* Subscribers Table */}
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h2 className="text-base font-extrabold text-slate-900 mb-4">Subscriber Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-xs text-slate-500 bg-[#f6faf7]">
                    <th className="py-3 px-3">Client ID</th>
                    <th className="py-3 px-3">Name</th>
                    <th className="py-3 px-3">Plan</th>
                    <th className="py-3 px-3">Broker</th>
                    <th className="py-3 px-3">Total P&amp;L</th>
                    <th className="py-3 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ADMIN_USERS.map((u) => (
                    <tr key={u.id} className="hover:bg-emerald-50/35">
                      <td className="py-3 px-3 font-bold text-slate-900">{u.id}</td>
                      <td className="py-3 px-3 font-semibold text-slate-800">{u.name}</td>
                      <td className="py-3 px-3 text-slate-600">{u.plan}</td>
                      <td className="py-3 px-3 text-slate-600">{u.broker}</td>
                      <td className="py-3 px-3 font-extrabold text-emerald-700">{u.pnl}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            u.status === 'Active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" /> {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-none hero-emerald-bg text-white relative flex flex-col">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 trading-grid opacity-30" />
      </div>

      <header className="hidden lg:flex relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 h-20 items-center justify-between">
        <Link to="/">
          <BrandLogo dark />
        </Link>
      </header>

      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center justify-center lg:grid lg:grid-cols-12 lg:gap-10">
        <div className="hidden lg:block lg:col-span-7 space-y-6">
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
          className="w-full max-w-[420px] lg:max-w-none lg:col-span-5"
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
                setAuthenticated(true);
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
