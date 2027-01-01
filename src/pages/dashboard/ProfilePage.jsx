import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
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
import { useDhan } from '../../context/DhanContext';

const PROFILE_TABS = [
  { id: 'Overview', mobileLabel: 'Overview', desktopLabel: 'Overview', icon: User },
  { id: 'Personal', mobileLabel: 'Personal', desktopLabel: 'Personal Details', icon: UserSquare2 },
  { id: 'Security', mobileLabel: 'Security', desktopLabel: 'Security', icon: ShieldCheck },
  { id: 'Preferences', mobileLabel: 'Preferences', desktopLabel: 'Preferences', icon: Sliders },
  { id: 'Subscription', mobileLabel: 'Subscription', desktopLabel: 'Subscription', icon: Crown },
  { id: 'Activity', mobileLabel: 'Activity', desktopLabel: 'Activity', icon: Clock },
];

const QUICK_LINKS = [
  { label: 'Orders', path: '/dashboard/orders', icon: ShoppingCart },
  { label: 'Payment History', path: '/dashboard/payments', icon: CreditCard },
  { label: 'Support', path: '/dashboard/support', icon: Headphones },
  { label: 'Settings', path: '/dashboard/settings', icon: Settings },
];

const ACTION_ITEMS = [
  { label: 'Change Password', path: '/dashboard/settings', icon: KeyRound },
  { label: 'Enable 2FA', path: '/dashboard/settings', icon: ShieldCheck },
  { label: 'Login Devices', path: '/dashboard/settings', icon: Monitor },
  { label: 'My Invoices', path: '/dashboard/payments', icon: Receipt },
];

export function ProfilePage() {
  const { status } = useDhan();
  const [activeTab, setActiveTab] = useState('Overview');
  const [autoRenew, setAutoRenew] = useState(true);
  const [copied, setCopied] = useState(false);

  const profileName = status.connected && status.dhanClientName ? status.dhanClientName : 'Sri Latha';
  const profileClientId = status.connected && status.dhanClientId ? status.dhanClientId : 'LOR102458';

  const copyId = () => {
    navigator.clipboard?.writeText('LOR102458');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Top Header Row — Desktop adds Notification Bell + SL Sri Latha pill */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Profile</h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            View and manage your personal information, account details and preferences.
          </p>
        </div>

        {/* Desktop Top-Right User Pill & Bell */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="Notifications"
            className="relative w-10 h-10 rounded-full bg-white border border-emerald-900/10 shadow-sm flex items-center justify-center text-slate-700 hover:bg-emerald-50"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-rose-500" />
          </button>

          <Link
            to="/dashboard/settings"
            className="inline-flex items-center gap-2.5 rounded-full bg-white border border-emerald-900/10 shadow-sm pl-1.5 pr-3.5 py-1.5 hover:bg-emerald-50 transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center">
              SL
            </span>
            <span className="text-sm font-bold text-slate-900">Sri Latha</span>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </Link>
        </div>
      </div>

      {/* Dark Emerald Profile Banner (Responsive: Desktop 3-part row / Mobile compact stack) */}
      <div className="relative rounded-2xl hero-emerald-bg text-white p-4 sm:p-6 overflow-hidden border border-emerald-500/25 shadow-lg">
        <AnimatedCandlesticks className="absolute left-1/2 -translate-x-1/2 lg:left-[42%] bottom-0 w-52 opacity-45" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-xl sm:text-2xl font-extrabold truncate">{profileName}</h2>
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0 fill-emerald-500/20" />
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm text-emerald-100/85">
                <Mail className="w-3.5 h-3.5 text-emerald-300 shrink-0 lg:hidden" />
                <span className="truncate">srilatha@lorvenalgo.com</span>
              </div>
              <button
                type="button"
                onClick={copyId}
                className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-emerald-100/90 hover:text-white"
              >
                <Calendar className="w-3.5 h-3.5 text-emerald-300 shrink-0 lg:hidden" />
                <span>Client ID: {profileClientId}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-emerald-300/80" />
                )}
              </button>
            </div>
          </div>

          {/* Right: Plan Pill + Valid Till + Edit Profile (horizontal on lg+) */}
          <div className="lg:border-l lg:border-emerald-400/20 lg:pl-6 flex flex-row items-center justify-between lg:justify-end gap-3 sm:gap-6 pt-3 lg:pt-0 border-t lg:border-t-0 border-emerald-400/20 shrink-0">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/80 border border-emerald-400/50 px-3.5 py-1 text-[11px] sm:text-xs font-bold text-emerald-200">
                <Crown className="w-3.5 h-3.5 text-emerald-400" />
                Pro Plan (Active)
              </div>
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-emerald-100/80">
                <Calendar className="w-3.5 h-3.5 text-emerald-300 shrink-0 lg:hidden" />
                Valid till: Jan 10, 2027
              </div>
            </div>

            <Link
              to="/dashboard/settings"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white text-emerald-900 hover:bg-emerald-50 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold shadow shrink-0"
            >
              <Pencil className="w-3.5 h-3.5 text-emerald-700" />
              Edit Profile
            </Link>
          </div>
        </div>
      </div>

      {/* 6 Tabs: Stacked Icon Cards on Mobile (< lg) | Horizontal Pills on Desktop (lg+) */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 lg:flex lg:items-center lg:justify-between lg:gap-2.5">
        {PROFILE_TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-2xl lg:rounded-full py-2.5 px-2 lg:px-5 lg:flex-1 flex flex-col lg:flex-row items-center justify-center gap-1 lg:gap-2 text-[11px] sm:text-xs lg:text-[13px] font-bold transition-all border ${
                active
                  ? 'bg-emerald-800 text-white border-emerald-800 shadow-md shadow-emerald-900/20'
                  : 'bg-white text-slate-800 border-emerald-900/10 hover:border-emerald-400 hover:bg-emerald-50/40'
              }`}
            >
              <t.icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-slate-700'}`} />
              <span className="lg:hidden truncate max-w-full">{t.mobileLabel}</span>
              <span className="hidden lg:inline whitespace-nowrap">{t.desktopLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Grid — Desktop 2 Columns (7 + 5) | Mobile Single Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* LEFT COLUMN (Desktop: Account Overview + Personal Information) */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          {/* Account Overview */}
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-3.5">
              Account Overview
            </h3>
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

          {/* Mobile-Only Quick Links (since Desktop already has the left sidebar) */}
          <div className="lg:hidden rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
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
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                Personal Information
              </h3>
              <Link
                to="/dashboard/settings"
                className="lg:hidden inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-emerald-700 hover:underline"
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
                <div key={row.label} className="py-3 grid grid-cols-12 gap-2 items-center">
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
        </div>

        {/* RIGHT COLUMN (Desktop: Subscription Details + Quick Actions) */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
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

            <div className="flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-stretch justify-between gap-4">
              <div className="flex-1 divide-y divide-slate-100 text-xs sm:text-sm">
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-slate-600 font-medium">
                    <Layers className="w-4 h-4 text-slate-700 shrink-0" /> Plan
                  </span>
                  <span className="font-extrabold text-slate-900">Pro Plan</span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-slate-600 font-medium">
                    <Calendar className="w-4 h-4 text-slate-700 shrink-0" /> Validity
                  </span>
                  <span className="font-bold text-slate-900 text-right">
                    Jan 10, 2026 – Jan 10, 2027
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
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
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/50 bg-white hover:bg-emerald-50 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-emerald-800 shrink-0 lg:w-full"
              >
                <Settings className="w-4 h-4" />
                Manage Subscription
              </Link>
            </div>
          </div>

          {/* Quick Actions (Desktop) / More Actions (Mobile) */}
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-3.5">
              <span className="lg:hidden">More Actions</span>
              <span className="hidden lg:inline">Quick Actions</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {ACTION_ITEMS.map((a) => (
                <Link
                  key={a.label}
                  to={a.path}
                  className="rounded-xl bg-[#eaf8ee] hover:bg-emerald-100/80 border border-emerald-200/70 p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-colors"
                >
                  <a.icon className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 leading-tight">
                    {a.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
