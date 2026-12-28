import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Crown,
  KeyRound,
  Mail,
  Monitor,
  Pencil,
  Phone,
  Receipt,
  Settings,
  ShieldCheck,
  TrendingUp,
  User,
} from 'lucide-react';
import { AnimatedCandlesticks } from '../../components/MotionPrimitives';

const TABS = ['Overview', 'Personal Details', 'Security', 'Preferences', 'Subscription', 'Activity'];

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [autoRenew, setAutoRenew] = useState(true);
  const [copied, setCopied] = useState(false);

  const copyId = () => {
    navigator.clipboard?.writeText('LOR102458');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Profile</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          View and manage your personal information, account details and preferences.
        </p>
      </div>

      {/* Dark Emerald Profile Banner */}
      <div className="relative rounded-2xl hero-emerald-bg text-white p-6 overflow-hidden border border-emerald-500/20 shadow-lg">
        <AnimatedCandlesticks className="absolute right-10 top-0 w-64 opacity-40" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white text-emerald-900 font-extrabold text-2xl flex items-center justify-center shrink-0 shadow-lg">
              SL
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold">Sri Latha</h2>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-xs sm:text-sm text-emerald-100/80">srilatha@lorvenalgo.com</div>
              <button
                type="button"
                onClick={copyId}
                className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-white"
              >
                Client ID: LOR102458
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl bg-emerald-950/70 border border-emerald-400/25 px-4 py-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <Crown className="w-4 h-4" /> Pro Plan (Active)
              </div>
              <div className="text-[11px] text-emerald-100/75 mt-0.5">Valid till: Jan 10, 2027</div>
            </div>
            <Link
              to="/dashboard/settings"
              className="inline-flex items-center gap-1.5 rounded-full bg-white text-emerald-900 hover:bg-emerald-50 px-5 py-2.5 text-xs sm:text-sm font-bold shadow"
            >
              <Pencil className="w-3.5 h-3.5" /> Edit Profile
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setActiveTab(t)}
            className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === t
                ? 'bg-emerald-700 text-white shadow'
                : 'bg-white border border-emerald-900/10 text-slate-600 hover:text-emerald-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Account Overview + Personal Info */}
        <div className="xl:col-span-7 space-y-5">
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">Account Overview</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {[
                { label: 'Member Since', val: 'Jan 10, 2026', icon: Calendar, bg: 'bg-emerald-50 text-emerald-700' },
                { label: 'Current Plan', val: 'Pro Plan', icon: Crown, bg: 'bg-amber-50 text-amber-700' },
                { label: 'Total Orders', val: '248', icon: ClipboardList, bg: 'bg-sky-50 text-sky-700' },
                { label: 'Total P&L', val: '+₹18,420', icon: TrendingUp, bg: 'bg-green-50 text-emerald-700' },
              ].map((m) => (
                <div key={m.label} className={`rounded-xl p-3.5 ${m.bg.split(' ')[0]} border border-emerald-900/5`}>
                  <m.icon className={`w-5 h-5 mb-2 ${m.bg.split(' ')[1]}`} />
                  <div className="text-[11px] font-semibold text-slate-500">{m.label}</div>
                  <div className="text-sm font-extrabold text-slate-900 mt-0.5">{m.val}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">Personal Information</h3>
            <div className="divide-y divide-slate-100 text-sm">
              {[
                { label: 'Full Name', val: 'Sri Latha', icon: User },
                { label: 'Email Address', val: 'srilatha@lorvenalgo.com', icon: Mail },
                { label: 'Mobile Number', val: '+91 70362 28278', icon: Phone },
                { label: 'Date of Joining', val: 'Jan 10, 2026', icon: Calendar },
              ].map((row) => (
                <div key={row.label} className="py-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2.5 text-slate-500">
                    <row.icon className="w-4 h-4 text-emerald-600 shrink-0" />
                    {row.label}
                  </span>
                  <span className="font-bold text-slate-900 break-all">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Subscription Details + Quick Actions */}
        <div className="xl:col-span-5 space-y-5">
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold text-slate-900">
                <Crown className="w-5 h-5 text-emerald-600" /> Subscription Details
              </div>
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-0.5 text-xs font-bold">
                Active
              </span>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Plan</span>
                <span className="font-bold text-slate-900">Pro Plan</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-slate-500">Validity</span>
                <span className="font-bold text-slate-900 text-right">Jan 10, 2026 – Jan 10, 2027</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Auto Renewal</span>
                <button
                  type="button"
                  onClick={() => setAutoRenew((v) => !v)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                    autoRenew ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      autoRenew ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <Link
              to="/dashboard/subscription"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/35 py-2.5 text-sm font-bold text-emerald-800 hover:bg-emerald-50"
            >
              <Settings className="w-4 h-4" /> Manage Subscription
            </Link>
          </div>

          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-3">
              {[
                { label: 'Change Password', path: '/dashboard/settings', icon: KeyRound },
                { label: 'Enable 2FA', path: '/dashboard/settings', icon: ShieldCheck },
                { label: 'Login Devices', path: '/dashboard/settings', icon: Monitor },
                { label: 'My Invoices', path: '/dashboard/payments', icon: Receipt },
              ].map((a) => (
                <Link
                  key={a.label}
                  to={a.path}
                  className="rounded-xl bg-[#f4fbf6] hover:bg-emerald-50 border border-emerald-100 p-3.5 flex flex-col items-center text-center gap-1.5 transition-colors"
                >
                  <a.icon className="w-5 h-5 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-800">{a.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
