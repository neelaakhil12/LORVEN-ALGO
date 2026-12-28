import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Crown,
  Gem,
  Headphones,
  Layers,
  Settings,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { PRICING_PLANS } from '../../data/mockData';

export function SubscriptionPage() {
  const [billing, setBilling] = useState('monthly');
  const [currentPlan, setCurrentPlan] = useState('pro');
  const [expandedMobile, setExpandedMobile] = useState('pro');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Subscription</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Choose a plan that fits your trading goals and unlock the full power of algorithmic
          trading.
        </p>
      </div>

      {/* Current Plan Banner */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
            <Gem className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-semibold">Your Current Plan</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-lg font-extrabold text-slate-900">
                {PRICING_PLANS.find((p) => p.id === currentPlan)?.dashboardName}
              </span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-bold">
                Active
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Calendar className="w-5 h-5 text-emerald-600" />
          <div>
            <div className="text-[11px] text-slate-500">Valid Till</div>
            <div className="text-sm font-extrabold text-slate-900">Jan 27, 2027</div>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700/35 px-5 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-50"
        >
          <Settings className="w-4 h-4" /> Manage Subscription
        </button>
      </div>

      {/* Header + Billing Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg font-extrabold text-slate-900">Choose a Subscription Plan</h2>
        <div className="inline-flex items-center rounded-full bg-white border border-emerald-900/10 p-1 shadow-sm w-fit">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all ${
              billing === 'monthly' ? 'bg-emerald-700 text-white shadow' : 'text-slate-600'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling('yearly')}
            className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              billing === 'yearly' ? 'bg-emerald-700 text-white shadow' : 'text-slate-600'
            }`}
          >
            Yearly
            <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px]">
              Save up to 20%
            </span>
          </button>
        </div>
      </div>

      {/* Plans Grid (Desktop 3-col / Mobile accordion matching images 29 & 30) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PRICING_PLANS.map((plan) => {
          const isCurrent = currentPlan === plan.id;
          const isExpanded = expandedMobile === plan.id;
          const price = billing === 'monthly' ? plan.monthly : plan.yearly;
          const Icon = plan.id === 'starter' ? Layers : plan.id === 'pro' ? Zap : Crown;

          return (
            <motion.div
              key={plan.id}
              whileHover={{ y: -4 }}
              className={`rounded-2xl bg-white p-5 sm:p-6 flex flex-col justify-between transition-all ${
                isCurrent
                  ? 'border-2 border-emerald-600 shadow-lg shadow-emerald-600/10'
                  : 'border border-emerald-900/10 shadow-card'
              }`}
            >
              <div>
                <div
                  onClick={() => setExpandedMobile(plan.id)}
                  className="flex items-start justify-between gap-2 cursor-pointer md:cursor-default"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        plan.id === 'enterprise'
                          ? 'bg-violet-50 text-violet-600'
                          : 'bg-emerald-50 text-emerald-600'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-extrabold text-slate-900">
                          {plan.dashboardName}
                        </h3>
                        {plan.badge && (
                          <span className="rounded-full bg-emerald-600 text-white px-2 py-0.5 text-[10px] font-bold">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{plan.subtitle}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 md:hidden transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-slate-900">
                    ₹{price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-slate-500">/ month</span>
                </div>

                <ul className={`mt-5 space-y-2.5 ${isExpanded ? 'block' : 'hidden md:block'}`}>
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setCurrentPlan(plan.id)}
                className={`mt-6 w-full rounded-full py-3 text-sm font-bold transition-all ${
                  isExpanded ? 'block' : 'hidden md:block'
                } ${
                  isCurrent
                    ? 'bg-emerald-700 text-white shadow-md'
                    : 'border border-emerald-700/35 text-emerald-800 hover:bg-emerald-50'
                }`}
              >
                {isCurrent ? '✓ Current Plan' : `Choose ${plan.dashboardName.split(' ')[0]}`}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Plan Benefits Strip */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Automated Trading', icon: Zap },
          { label: 'Backtested Strategies', icon: BarChart3 },
          { label: 'Risk Management', icon: ShieldCheck },
          { label: 'Expert Support', icon: Headphones },
        ].map((b) => (
          <div key={b.label} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
            <b.icon className="w-5 h-5 text-emerald-600 shrink-0" />
            {b.label}
          </div>
        ))}
      </div>
    </div>
  );
}
