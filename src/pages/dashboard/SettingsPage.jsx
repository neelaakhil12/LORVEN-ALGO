import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Crown,
  Globe,
  KeyRound,
  Lock,
  Monitor,
  Moon,
  Pencil,
  Phone,
  Settings,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sun,
  Trash2,
} from 'lucide-react';

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
        checked ? 'bg-emerald-600' : 'bg-slate-300'
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

const SETTINGS_NAV = [
  { id: 'account', label: 'Account Settings', icon: Settings },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'trading', label: 'Trading Preferences', icon: Sliders },
  { id: 'appearance', label: 'Appearance', icon: Monitor },
  { id: 'language', label: 'Language', icon: Globe },
  { id: 'billing', label: 'Billing & Invoices', icon: CreditCard },
  { id: 'delete', label: 'Delete Account', icon: Trash2, danger: true },
];

export function SettingsPage() {
  const [activeNav, setActiveNav] = useState('account');
  const [twoFA, setTwoFA] = useState(true);
  const [tradeAlerts, setTradeAlerts] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [promoUpdates, setPromoUpdates] = useState(false);
  const [theme, setTheme] = useState('System');
  const [lang, setLang] = useState('English');

  const scrollToSection = (id) => {
    setActiveNav(id);
    const el = document.getElementById(`settings-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Settings</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage your account, security, notifications and app preferences.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-emerald-200 px-4 py-1.5 text-xs font-bold text-emerald-700 shadow-sm">
          <CheckCircle2 className="w-4 h-4" /> Account Verified
        </span>
      </div>

      {/* Desktop 2-Column Layout (matching image 39) | Mobile Stacked (matching image 40) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Desktop Left Sub-Navigation Card */}
        <aside className="hidden lg:block lg:col-span-4 rounded-2xl bg-white border border-emerald-900/10 shadow-card p-3 space-y-1 sticky top-6">
          {SETTINGS_NAV.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  active
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80'
                    : item.danger
                    ? 'text-rose-600 hover:bg-rose-50'
                    : 'text-slate-700 hover:bg-[#f6faf7]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon
                    className={`w-4 h-4 ${
                      item.danger ? 'text-rose-500' : active ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  />
                  {item.label}
                </span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </button>
            );
          })}
        </aside>

        {/* Right Panels */}
        <div className="lg:col-span-8 space-y-5">
          {/* Account Summary Card */}
          <div id="settings-account" className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Account Settings</h2>
                <p className="text-xs text-slate-500">Update your personal information and account details.</p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/40 px-4 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-50 shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit Profile
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-2xl flex items-center justify-center shrink-0">
                  SL
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-lg font-extrabold text-slate-900">
                    Sri Latha <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  </div>
                  <div className="text-xs text-slate-500 truncate">srilatha@lorvenalgo.com</div>
                  <div className="text-xs font-semibold text-slate-700 mt-0.5">Client ID: LOR102458</div>
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0" /> +91 70362 28278
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-emerald-600 shrink-0" /> Member Since: Jan 10, 2026
                </div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <Crown className="w-4 h-4 text-emerald-600 shrink-0" /> Plan:{' '}
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    Pro Plan (Active)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Security */}
          <div id="settings-security" className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Security</h2>
                <p className="text-xs text-slate-500">Keep your account safe and secure.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-[#f6faf7] border border-emerald-900/10 p-3.5 flex items-center gap-3">
                <Lock className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="text-xs font-bold text-slate-800">Change Password</div>
              </div>

              <div className="rounded-xl bg-[#f6faf7] border border-emerald-900/10 p-3.5 flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-800">Two-Factor Auth (2FA)</div>
                <Toggle checked={twoFA} onChange={setTwoFA} />
              </div>

              <div className="rounded-xl bg-[#f6faf7] border border-emerald-900/10 p-3.5 flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-800">Login Devices</div>
                  <div className="text-[10px] text-slate-500">2 active devices</div>
                </div>
              </div>

              <div className="rounded-xl bg-[#f6faf7] border border-emerald-900/10 p-3.5 flex items-center gap-3">
                <KeyRound className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-800">API Access</div>
                  <div className="text-[10px] text-slate-500">Manage API keys</div>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div id="settings-notifications" className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Bell className="w-5 h-5 text-emerald-600" />
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Notifications</h2>
                <p className="text-xs text-slate-500">Choose what updates you want to receive.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Trade Alerts', desc: 'Real-time trade execution alerts', val: tradeAlerts, set: setTradeAlerts },
                { title: 'Push Notifications', desc: 'App notifications and trade alerts', val: pushNotifs, set: setPushNotifs },
                { title: 'Email Updates', desc: 'Account, billing and important updates', val: emailUpdates, set: setEmailUpdates },
                { title: 'Promotional Updates', desc: 'Tips, new features and plan offers', val: promoUpdates, set: setPromoUpdates },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#f6faf7] border border-emerald-900/10 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{item.title}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </div>
                  <Toggle checked={item.val} onChange={item.set} />
                </div>
              ))}
            </div>
          </div>

          {/* Appearance & Language */}
          <div id="settings-appearance" className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold text-slate-900">Appearance</div>
                <div className="text-xs text-slate-500">Choose your preferred theme.</div>
              </div>
              <div className="inline-flex flex-wrap rounded-2xl sm:rounded-full bg-[#f1f8f3] p-1 border border-emerald-900/10">
                {[
                  { id: 'Light', icon: Sun },
                  { id: 'Dark', icon: Moon },
                  { id: 'System', icon: Monitor },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      theme === t.id ? 'bg-emerald-700 text-white shadow' : 'text-slate-600'
                    }`}
                  >
                    <t.icon className="w-3.5 h-3.5" /> {t.id}
                  </button>
                ))}
              </div>
            </div>

            <div id="settings-language" className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-sm font-extrabold text-slate-900">Language</div>
                  <div className="text-xs text-slate-500">Select your app language.</div>
                </div>
              </div>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="rounded-xl border border-emerald-900/15 bg-[#f6faf7] px-3.5 py-2 text-xs font-bold text-slate-800"
              >
                <option>English</option>
                <option>Telugu (తెలుగు)</option>
                <option>Hindi (हिन्दी)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
