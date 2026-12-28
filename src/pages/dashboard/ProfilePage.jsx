import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  Copy,
  CreditCard,
  Crown,
  Headphones,
  Info,
  KeyRound,
  Layers,
  Mail,
  Monitor,
  Pencil,
  Phone,
  Receipt,
  RefreshCw,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Sliders,
  TrendingUp,
  User,
  UserSquare2,
} from 'lucide-react';
import { AnimatedCandlesticks } from '../../components/MotionPrimitives';

const PROFILE_TABS = [
  { id: 'Overview', label: 'Overview', icon: User },
  { id: 'Personal', label: 'Personal', icon: UserSquare2 },
  { id: 'Security', label: 'Security', icon: ShieldCheck },
  { id: 'Preferences', label: 'Preferences', icon: Sliders },
  { id: 'Subscription', label: 'Subscription', icon: Crown },
  { id: 'Activity', label: 'Activity', icon: Clock },
];

const QUICK_LINKS = [
  { label: 'Orders', path: '/dashboard/orders', icon: ShoppingCart },
  { label: 'Payment History', path: '/dashboard/payments', icon: CreditCard },
  { label: 'Support', path: '/dashboard/support', icon: Headphones },
  { label: 'Settings', path: '/dashboard/settings', icon: Settings },
];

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
    <div className="space-y-4 sm:space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Profile</h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
          View and manage your personal information, account details and preferences.
        </p>
      </div>

      {/* Dark Emerald Profile Banner (exact match to mobile mockup) */}
      <div className="relative rounded-2xl hero-emerald-bg text-white p-4 sm:p-6 overflow-hidden border border-emerald-500/25 shadow-lg">
        <AnimatedCandlesticks className="absolute right-0 bottom-0 w-56 opacity-45" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Left: Avatar + User Info */}
          <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
            <div className="relative shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-emerald-900 font-extrabold text-2xl sm:text-3xl flex items-center justify-center shadow-lg border-2 border-emerald-200/80">
                SL
              </div>
              <Link
                to="/dashboard/settings"
                aria-label="Update avatar"
                className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-emerald-600 border-2 border-white text-white flex items-center justify-center shadow"
              >
                <Camera className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="sm:border-l sm:border-emerald-400/20 sm:pl-5 min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-xl sm:text-2xl font-extrabold truncate">Sri Latha</h2>
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0 fill-emerald-500/20" />
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm text-emerald-100/85">
                <Mail className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span className="truncate">srilatha@lorvenalgo.com</span>
              </div>
              <button
                type="button"
                onClick={copyId}
                className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-emerald-100/90 hover:text-white"
              >
                <Calendar className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>Client ID: LOR102458</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-emerald-300/80" />
                )}
              </button>
            </div>
          </div>

          {/* Right: Pro Plan Pill + Valid Till + Edit Profile Button */}
          <div className="sm:border-l sm:border-emerald-400/20 sm:pl-5 flex flex-row sm:flex-col items-center sm:items-end justify-between gap-2.5 pt-3 sm:pt-0 border-t sm:border-t-0 border-emerald-400/20 shrink-0">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/80 border border-emerald-400/50 px-3 py-1 text-[11px] sm:text-xs font-bold text-emerald-200">
                <Crown className="w-3.5 h-3.5 text-emerald-400" />
                Pro Plan (Active)
              </div>
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-emerald-100/80">
                <Calendar className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                Valid till: Jan 10, 2027
              </div>
            </div>

            <Link
              to="/dashboard/settings"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white text-emerald-900 hover:bg-emerald-50 px-4 py-2 text-xs font-extrabold shadow shrink-0"
            >
              <Pencil className="w-3.5 h-3.5 text-emerald-700" />
              Edit Profile
            </Link>
          </div>
        </div>
      </div>

      {/* 6 Stacked Icon Tabs (Overview, Personal, Security, Preferences, Subscription, Activity) */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {PROFILE_TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-2xl py-2.5 px-2 flex flex-col items-center justify-center gap-1 text-[11px] sm:text-xs font-bold transition-all border ${
                active
                  ? 'bg-emerald-800 text-white border-emerald-800 shadow-md shadow-emerald-900/20'
                  : 'bg-white text-slate-800 border-emerald-900/10 hover:border-emerald-400 hover:bg-emerald-50/40'
              }`}
            >
              <t.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${active ? 'text-white' : 'text-slate-700'}`} />
              <span className="truncate max-w-full">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Account Overview */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-3.5">Account Overview</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              label: 'Member Since',
              val: 'Jan 10, 2026',
              icon: Calendar,
              cardBg: 'bg-[#edf9f0] border-emerald-200/70',
              iconColor: 'text-emerald-700',
              valColor: 'text-slate-900',
            },
            {
              label: 'Current Plan',
              val: 'Pro Plan',
              icon: Crown,
              cardBg: 'bg-[#fef7e6] border-amber-200/70',
              iconColor: 'text-amber-500',
              valColor: 'text-slate-900',
            },
            {
              label: 'Total Orders',
              val: '248',
              icon: ClipboardList,
              cardBg: 'bg-[#edf6fe] border-sky-200/70',
              iconColor: 'text-sky-600',
              valColor: 'text-slate-900',
            },
            {
              label: 'Total P&L',
              val: '+₹18,420',
              icon: TrendingUp,
              cardBg: 'bg-[#eaf8ee] border-emerald-200/70',
              iconColor: 'text-emerald-600',
              valColor: 'text-emerald-800',
            },
          ].map((m) => (
            <div key={m.label} className={`rounded-xl p-3.5 border ${m.cardBg} min-w-0`}>
              <m.icon className={`w-5 h-5 mb-2 ${m.iconColor}`} />
              <div className="text-[11px] font-semibold text-slate-600 truncate">{m.label}</div>
              <div className={`text-sm sm:text-base font-extrabold mt-0.5 truncate ${m.valColor}`}>
                {m.val}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links (Orders, Payment History, Support, Settings) */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">Quick Links</h3>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-700 hover:underline"
          >
            View All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className="rounded-xl border border-emerald-900/10 bg-[#fbfdfb] hover:bg-emerald-50/70 hover:border-emerald-300 px-3 py-2.5 flex items-center justify-between gap-2 transition-colors min-w-0"
            >
              <div className="flex items-center gap-2 min-w-0">
                <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800 leading-tight truncate">
                  {item.label}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </Link>
          ))}
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">Personal Information</h3>
          <Link
            to="/dashboard/settings"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-emerald-700 hover:underline"
          >
            <Pencil className="w-3.5 h-3.5" /> Edit
          </Link>
        </div>

        <div className="divide-y divide-slate-100 text-xs sm:text-sm">
          {[
            { label: 'Full Name', val: 'Sri Latha', icon: User },
            { label: 'Email Address', val: 'srilatha@lorvenalgo.com', icon: Mail },
            { label: 'Mobile Number', val: '+91 70362 28278', icon: Phone },
            { label: 'Date of Joining', val: 'Jan 10, 2026', icon: Calendar },
          ].map((row) => (
            <div key={row.label} className="py-2.5 grid grid-cols-12 gap-2 items-center">
              <span className="col-span-5 sm:col-span-4 flex items-center gap-2 text-slate-600 font-medium">
                <row.icon className="w-4 h-4 text-slate-700 shrink-0" />
                <span className="truncate">{row.label}</span>
              </span>
              <span className="col-span-7 sm:col-span-8 font-bold text-slate-900 break-all sm:break-normal">
                {row.val}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Details */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <Crown className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Subscription Details
            </h3>
          </div>
          <span className="rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-0.5 text-xs font-bold">
            Active
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 divide-y divide-slate-100 text-xs sm:text-sm">
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-slate-600 font-medium">
                <Layers className="w-4 h-4 text-slate-700 shrink-0" /> Plan
              </span>
              <span className="font-extrabold text-slate-900">Pro Plan</span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-slate-600 font-medium">
                <Calendar className="w-4 h-4 text-slate-700 shrink-0" /> Validity
              </span>
              <span className="font-bold text-slate-900 text-right">
                Jan 10, 2026 – Jan 10, 2027
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-slate-600 font-medium">
                <RefreshCw className="w-4 h-4 text-slate-700 shrink-0" /> Auto Renewal
                <Info className="w-3.5 h-3.5 text-slate-400" />
              </span>
              <button
                type="button"
                onClick={() => setAutoRenew((v) => !v)}
                aria-label="Toggle Auto Renewal"
                className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                  autoRenew ? 'bg-emerald-700' : 'bg-slate-300'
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
            className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/50 bg-white hover:bg-emerald-50 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-emerald-800 shrink-0"
          >
            <Settings className="w-4 h-4" />
            Manage Subscription
          </Link>
        </div>
      </div>

      {/* More Actions */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-3.5">More Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Change Password', path: '/dashboard/settings', icon: KeyRound },
            { label: 'Enable 2FA', path: '/dashboard/settings', icon: ShieldCheck },
            { label: 'Login Devices', path: '/dashboard/settings', icon: Monitor },
            { label: 'My Invoices', path: '/dashboard/payments', icon: Receipt },
          ].map((a) => (
            <Link
              key={a.label}
              to={a.path}
              className="rounded-xl bg-[#eaf8ee] hover:bg-emerald-100/80 border border-emerald-200/70 p-3.5 flex flex-col items-center justify-center text-center gap-1.5 transition-colors"
            >
              <a.icon className="w-5 h-5 text-emerald-700" />
              <span className="text-xs font-extrabold text-slate-900 leading-tight">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
