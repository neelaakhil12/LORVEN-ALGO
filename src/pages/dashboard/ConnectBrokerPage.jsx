import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Link2,
  Lock,
  Settings,
  ShieldCheck,
  Star,
  Unlink,
  Zap,
} from 'lucide-react';
import { DhanBadge } from '../../components/BrandLogo';

export function ConnectBrokerPage() {
  const [connected, setConnected] = useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Connect Broker</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Link your trading account to enable automated trading with our strategies.
        </p>
      </div>

      {/* Dark Hero Banner */}
      <div className="rounded-2xl hero-emerald-bg text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-emerald-500/20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Link2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Connect Your <span className="text-emerald-400">Broker</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
              Integrate with Dhan and start automated trading in minutes.
            </p>
          </div>
        </div>
        <DhanBadge size="lg" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Supported Broker + Connection Status */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">Supported Broker</h3>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <DhanBadge size="lg" />
                <div>
                  <div className="text-lg font-extrabold text-slate-900">Dhan</div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Connect your Dhan trading account via secure API (OAuth).
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-bold shrink-0">
                <Star className="w-3.5 h-3.5 fill-emerald-600" /> Recommended
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">Connection Status</h3>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <DhanBadge size="md" />
                <div>
                  <div className="text-base font-extrabold text-slate-900">Dhan</div>
                  <div className="text-xs text-slate-500">Client ID: ******4216</div>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                  connected
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-600 border border-rose-200'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {connected ? 'Connected' : 'Disconnected'}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setConnected(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-700/35 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-50"
              >
                <Settings className="w-4 h-4" /> Manage Connection
              </button>
              <button
                type="button"
                onClick={() => setConnected((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-rose-300 py-2.5 text-xs sm:text-sm font-bold text-rose-600 hover:bg-rose-50"
              >
                <Unlink className="w-4 h-4" /> {connected ? 'Disconnect' : 'Reconnect'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: How It Works + Connect CTA + Security */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">How It Works?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { step: '1. Authorize', desc: 'Login to your Dhan account.', icon: Link2 },
                { step: '2. Grant Access', desc: 'Allow trading access (API).', icon: ShieldCheck },
                { step: '3. Connected', desc: 'Start using strategies.', icon: CheckCircle2 },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-3.5 text-center"
                >
                  <div className="w-9 h-9 mx-auto rounded-full bg-emerald-700 text-white flex items-center justify-center mb-2">
                    <s.icon className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">{s.step}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{s.desc}</div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setConnected(true)}
              className="mt-5 w-full rounded-full bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 py-3.5 text-sm font-bold text-white shadow-lg flex items-center justify-center gap-2"
            >
              <Link2 className="w-4 h-4" />
              {connected ? 'Re-Authorize Dhan Account' : 'Connect Dhan Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="rounded-2xl bg-[#f1f6fb] border border-slate-200 p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-extrabold text-slate-900">Your Data is Secure</div>
              <p className="text-xs text-slate-600 mt-0.5">
                We use Dhan&apos;s official OAuth connection. Your credentials are never stored on
                our servers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Security Highlights */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Secure & Official OAuth', icon: Lock },
          { label: 'Enable Automated Trading', icon: Zap },
          { label: 'Real-time Execution', icon: BarChart3 },
          { label: 'Safe & Reliable Connection', icon: ShieldCheck },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
            <item.icon className="w-5 h-5 text-emerald-600 shrink-0" />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
