import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Gem,
  Headphones,
  Link2,
  Receipt,
  RefreshCw,
  Settings,
  Trophy,
  Wallet,
} from 'lucide-react';
import { DhanBadge } from '../../components/BrandLogo';
import { AnimatedCandlesticks, ScrollReveal } from '../../components/MotionPrimitives';
import { DASHBOARD_PNL_SERIES } from '../../data/mockData';
import { useDhan } from '../../context/DhanContext';

export function DashboardHome() {
  const [range, setRange] = useState('Today');
  const { status, summary, availableBalance, livePnl, fetchSummary } = useDhan();
  const chartData = DASHBOARD_PNL_SERIES[range];

  const displayName = status.connected && status.dhanClientName ? status.dhanClientName : 'Sri Latha';
  const displayClientId = status.connected && status.dhanClientId ? status.dhanClientId : '******4216';
  const todayPnlDisplay =
    status.connected && livePnl !== null
      ? `${livePnl >= 0 ? '+' : '-'}₹${Math.abs(livePnl).toLocaleString('en-IN')}`
      : '+₹18,420';
  const fundsDisplay =
    status.connected && availableBalance !== null
      ? `₹${Number(availableBalance).toLocaleString('en-IN')}`
      : '+₹1,24,360';
  const tradesCount =
    status.connected && Array.isArray(summary?.orders) ? summary.orders.length : 128;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Welcome Banner (matches images 27 & 28) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl hero-emerald-bg text-white p-5 sm:p-7 overflow-hidden border border-emerald-500/20 shadow-lg"
      >
        <AnimatedCandlesticks className="absolute right-0 top-0 w-72 opacity-55" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs sm:text-sm font-semibold text-emerald-300">Welcome Back,</div>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">{displayName} 👋</h1>
            <p className="text-xs sm:text-sm text-emerald-100/80 mt-1">
              {status.connected
                ? 'Synced live with your DhanHQ v2 trading account.'
                : "Here's your trading overview."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/75 border border-emerald-400/35 px-3 py-1 text-[11px] font-bold text-emerald-200">
              <span
                className={`w-2 h-2 rounded-full ${
                  status.connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                }`}
              />
              {status.connected ? 'Live Dhan Sync' : 'API Ready • Demo Mode'}
            </span>
            {status.connected && (
              <button
                type="button"
                onClick={fetchSummary}
                className="rounded-full bg-emerald-400/20 hover:bg-emerald-400/30 border border-emerald-400/40 px-3 py-1 text-[11px] font-bold text-white"
              >
                Refresh
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Unified Trading Overview Card (Desktop: Chart left + 2x2 KPIs right | Mobile: Header + Tabs + 2x2 KPIs matching image 27 & 28) */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-lg font-extrabold text-slate-900">Trading Overview</h2>
          <div className="inline-flex rounded-full bg-[#f1f8f3] p-1 border border-emerald-900/10">
            {['Today', '7 Days', '30 Days'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRange(tab)}
                className={`px-2.5 sm:px-3.5 py-1 rounded-full text-xs font-bold transition-all ${
                  range === tab
                    ? 'bg-emerald-700 text-white shadow'
                    : 'text-slate-600 hover:text-emerald-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-center">
          {/* Interactive Area Chart (Desktop & Tablet) */}
          <div className="hidden md:block xl:col-span-7 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="pnlGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5f2ea" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(v) => [`+₹${Number(v).toLocaleString('en-IN')}`, 'P&L']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid rgba(22,163,74,0.2)',
                    fontSize: '12px',
                    fontWeight: 700,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="pnl"
                  stroke="#16a34a"
                  strokeWidth={2.8}
                  fill="url(#pnlGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* 4 KPI Tiles */}
          <div className="xl:col-span-5 grid grid-cols-2 gap-3 sm:gap-3.5">
            <div className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-3 sm:p-4 flex flex-col justify-between min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-sm">
                <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="mt-2.5 min-w-0">
                <div className="text-[11px] sm:text-xs font-semibold text-slate-500">
                  Today&apos;s P&amp;L
                </div>
                <div className="text-base sm:text-xl font-extrabold text-emerald-700 mt-0.5 truncate">
                  {todayPnlDisplay}
                </div>
                <span className="inline-block mt-1 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-emerald-800">
                  ↑ +2.86%
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-3 sm:p-4 flex flex-col justify-between min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-sm">
                <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="mt-2.5 min-w-0">
                <div className="text-[11px] sm:text-xs font-semibold text-slate-500">
                  {status.connected ? 'Available Balance' : 'Total P&L'}
                </div>
                <div className="text-base sm:text-xl font-extrabold text-emerald-700 mt-0.5 truncate">
                  {fundsDisplay}
                </div>
                <span className="inline-block mt-1 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-emerald-800">
                  ↑ +12.40%
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-3 sm:p-4 flex flex-col justify-between min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-sm">
                <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="mt-2.5 min-w-0">
                <div className="text-[11px] sm:text-xs font-semibold text-slate-500">Total Trades</div>
                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                  {tradesCount}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-3 sm:p-4 flex flex-col justify-between min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 flex items-center justify-center shadow-sm">
                <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="mt-2.5 min-w-0">
                <div className="text-[11px] sm:text-xs font-semibold text-slate-500">Win Rate</div>
                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">78.1%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Details */}
      <ScrollReveal>
        <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
          <h3 className="text-base font-extrabold text-slate-900 mb-3">Subscription Details</h3>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Gem className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-extrabold text-slate-900">Pro Plan</span>
                  <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-bold">
                    Active
                  </span>
                </div>
                <div className="text-xs text-slate-500">Algo Trading + All Strategies</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-sm">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <div>
                <div className="text-[11px] text-slate-500">Valid Till</div>
                <div className="font-bold text-slate-900">Jan 27, 2027</div>
              </div>
            </div>

            <Link
              to="/dashboard/subscription"
              className="inline-flex items-center justify-center rounded-full border border-emerald-700/35 px-5 py-2 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-50"
            >
              View Details
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* Connected Broker */}
      <ScrollReveal>
        <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-extrabold text-slate-900">Connected Broker</h3>
            <span className="sm:hidden inline-flex items-center gap-1 rounded-full bg-emerald-600 text-white px-3 py-0.5 text-[11px] font-bold">
              <CheckCircle2 className="w-3 h-3" /> Connected
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <DhanBadge size="md" />
              <div>
                <div className="text-base font-extrabold text-slate-900">Dhan</div>
                <div className="text-xs text-slate-500">Client ID: {displayClientId}</div>
              </div>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 w-fit">
              <CheckCircle2 className="w-3.5 h-3.5" /> Connected
            </span>

            <Link
              to="/dashboard/connect-broker"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-700/35 px-5 py-2 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-50"
            >
              <Settings className="w-4 h-4" /> Manage Connection
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* Desktop Quick Nav Row (matching image 28; mobile puts these in Profile -> Quick Links matching image 27) */}
      <div className="hidden lg:grid grid-cols-4 gap-4">
        {[
          { label: 'Orders', desc: 'View & manage strategy orders', path: '/dashboard/orders', icon: ClipboardList },
          { label: 'Payment History', desc: 'Invoices & past payments', path: '/dashboard/payments', icon: Receipt },
          { label: 'Support', desc: 'Raise tickets & live chat', path: '/dashboard/support', icon: Headphones },
          { label: 'Settings', desc: 'App & trading preferences', path: '/dashboard/settings', icon: Settings },
        ].map((card) => (
          <Link
            key={card.label}
            to={card.path}
            className="rounded-2xl bg-white border border-emerald-900/10 shadow-card hover:shadow-card-hover p-4 flex items-center justify-between gap-3 transition-all hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <card.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-900">{card.label}</div>
                <div className="text-[11px] text-slate-500">{card.desc}</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </Link>
        ))}
      </div>

      {/* Connect Broker API Dark Banner */}
      <div className="rounded-2xl dark-banner-bg text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-emerald-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Link2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-base font-extrabold">Connect Broker API</div>
            <div className="text-xs text-emerald-100/75">
              Link your Dhan account to start automated trading.
            </div>
          </div>
        </div>
        <Link
          to="/dashboard/connect-broker"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-6 py-2.5 text-sm font-bold text-[#042411] shrink-0"
        >
          Connect Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
