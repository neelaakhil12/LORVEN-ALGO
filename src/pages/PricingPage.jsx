import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  Crown,
  Gem,
  Headphones,
  Minus,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  AnimatedCounter,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { DhanBadge } from '../components/BrandLogo';
import { EmeraldBullVisual } from '../components/TradingMockups';
import { FAQ_ITEMS, PLAN_COMPARISON, PRICING_PLANS } from '../data/mockData';

const PLAN_ICONS = {
  starter: Sprout,
  pro: Crown,
  enterprise: Gem,
};

export function PricingPage() {
  const [billing, setBilling] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(0);

  const pricingFaqs = FAQ_ITEMS.filter((f) =>
    ['General', 'Pricing & Plans', 'Strategies'].includes(f.category)
  ).slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative hero-emerald-bg text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-35 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 bottom-0 w-96 opacity-35" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1 text-xs font-bold text-emerald-300">
              <Crown className="w-3.5 h-3.5" /> Pricing Plans
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              Simple &amp; Transparent Pricing for{' '}
              <span className="text-emerald-400">Automated Trading</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Choose a plan that fits your trading goals. Connect your Dhan account and start
              trading with proven, rule-based strategies.
            </p>
          </div>

          <div className="lg:col-span-4">
            <EmeraldBullVisual className="w-full h-56 sm:h-64 mx-auto" />
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl glass-dark-card p-5 space-y-3">
              {[
                'Dhan Integration',
                'Rule-Based Strategies',
                'Risk Management',
                'Real-Time Monitoring',
                'Dedicated Support',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm font-semibold text-emerald-50">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              — PRICING PLANS —
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Choose Your Trading Plan
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Flexible plans for beginners, active traders and professional investors.
            </p>

            {/* Monthly / Yearly Toggle */}
            <div className="mt-6 inline-flex max-w-full items-center rounded-full bg-white border border-emerald-900/10 p-1 sm:p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  billing === 'monthly'
                    ? 'bg-emerald-700 text-white shadow'
                    : 'text-slate-600 hover:text-emerald-700'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 sm:gap-2 ${
                  billing === 'yearly'
                    ? 'bg-emerald-700 text-white shadow'
                    : 'text-slate-600 hover:text-emerald-700'
                }`}
              >
                Yearly
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold whitespace-nowrap ${
                    billing === 'yearly'
                      ? 'bg-emerald-400 text-[#042411]'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  Save 20%
                </span>
              </button>
            </div>
          </ScrollReveal>

          {/* 3 Pricing Cards */}
          <StaggerGrid className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const Icon = PLAN_ICONS[plan.id];
              const price = billing === 'monthly' ? plan.monthly : plan.yearly;
              return (
                <StaggerItem key={plan.id}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className={`relative h-full rounded-3xl p-7 flex flex-col justify-between transition-all ${
                      plan.featured
                        ? 'hero-emerald-bg text-white shadow-2xl shadow-emerald-900/25 border-2 border-emerald-400/60 lg:-mt-3 lg:mb-3'
                        : 'bg-white text-slate-900 border border-emerald-900/10 shadow-card hover:shadow-card-hover'
                    }`}
                  >
                    {plan.badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-4 py-1 text-xs font-extrabold text-[#042411] shadow-md">
                        ★ {plan.badge}
                      </div>
                    )}

                    <div>
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                            plan.featured
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-emerald-50 text-emerald-600'
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-extrabold">{plan.name}</h3>
                          <p
                            className={`text-xs ${
                              plan.featured ? 'text-emerald-100/75' : 'text-slate-500'
                            }`}
                          >
                            {plan.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold">
                          ₹{price.toLocaleString('en-IN')}
                        </span>
                        <span
                          className={`text-sm font-medium ${
                            plan.featured ? 'text-emerald-200/80' : 'text-slate-500'
                          }`}
                        >
                          / month
                        </span>
                      </div>

                      <ul className="mt-6 space-y-3">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm">
                            <Check
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                plan.featured ? 'text-emerald-400' : 'text-emerald-600'
                              }`}
                            />
                            <span className={plan.featured ? 'text-emerald-50' : 'text-slate-700'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to="/dashboard/subscription"
                      className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition-all ${
                        plan.featured
                          ? 'bg-gradient-to-r from-emerald-400 to-green-400 text-[#042411] hover:from-emerald-300 hover:to-green-300 shadow-lg shadow-emerald-500/30'
                          : 'border border-emerald-700/30 text-emerald-900 hover:bg-emerald-50'
                      }`}
                    >
                      {plan.cta} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Dhan Account Requirement Note (matches mobile pricing image 9) */}
          <ScrollReveal className="mt-6">
            <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 px-5 py-3.5 text-center text-xs sm:text-sm font-semibold text-emerald-900">
              ⓘ <span className="font-extrabold">Note:</span> A valid Dhan trading account is
              required to use Lorven.
            </div>
          </ScrollReveal>

          {/* PLAN COMPARISON TABLE */}
          <ScrollReveal className="mt-16">
            <h3 className="text-2xl font-extrabold text-slate-900 mb-5">Plan Comparison</h3>
            <div className="overflow-x-auto rounded-2xl bg-white border border-emerald-900/10 shadow-card">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-emerald-900/10 bg-[#f6faf7]">
                    <th className="py-4 px-5 text-sm font-bold text-slate-700">Features</th>
                    <th className="py-4 px-5 text-sm font-bold text-center text-slate-700">Starter</th>
                    <th className="py-4 px-5 text-sm font-extrabold text-center text-emerald-800 bg-emerald-50/90">
                      Professional
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-center text-slate-700">Premium</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {PLAN_COMPARISON.map((row) => (
                    <tr key={row.feature} className="hover:bg-emerald-50/30 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-slate-800">{row.feature}</td>
                      {['starter', 'pro', 'enterprise'].map((col) => {
                        const val = row[col];
                        return (
                          <td
                            key={col}
                            className={`py-3.5 px-5 text-center ${
                              col === 'pro' ? 'bg-emerald-50/40 font-semibold text-emerald-900' : 'text-slate-600'
                            }`}
                          >
                            {val === true ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto" />
                            ) : val === false ? (
                              <Minus className="w-4 h-4 text-slate-300 mx-auto" />
                            ) : (
                              val
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>

          {/* WHAT'S INCLUDED IN ALL PLANS */}
          <ScrollReveal className="mt-14">
            <h3 className="text-center text-2xl font-extrabold text-slate-900 mb-7">
              What&apos;s Included in All Plans?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: 'Automated Trading', desc: 'Execute trades automatically based on proven rules.', icon: Zap },
                { title: 'Risk Controls', desc: 'Built-in risk management to protect your capital.', icon: ShieldCheck },
                { title: 'Real-Time Monitoring', desc: 'Track trades, P&L and performance live.', icon: TrendingUp },
                { title: 'Dhan Integration', desc: 'Seamless and secure connection with your Dhan account.', isDhan: true },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-emerald-900/10 p-5 text-center shadow-card"
                >
                  <div className="w-11 h-11 mx-auto rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    {item.isDhan ? <DhanBadge size="sm" /> : <item.icon className="w-5 h-5" />}
                  </div>
                  <div className="text-sm font-extrabold text-slate-900">{item.title}</div>
                  <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* STATS STRIP */}
          <ScrollReveal className="mt-10">
            <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
              <div className="flex items-center gap-3 font-extrabold text-slate-900">
                <BarChart3 className="w-6 h-6 text-emerald-600" /> LORVEN at a Glance
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-emerald-600" />
                <div>
                  <div className="font-extrabold text-slate-900">
                    <AnimatedCounter target={600} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500">Active Subscribers</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-emerald-600" />
                <div>
                  <div className="font-extrabold text-slate-900">24/7</div>
                  <div className="text-xs text-slate-500">Automated Trading</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Headphones className="w-5 h-5 text-emerald-600" />
                <div>
                  <div className="font-extrabold text-slate-900">99.9%</div>
                  <div className="text-xs text-slate-500">System Uptime</div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* FAQ SECTION */}
          <ScrollReveal className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                KNOW MORE
              </div>
              <h3 className="mt-2 text-3xl font-extrabold text-slate-900">
                Frequently Asked Questions
              </h3>
              <Link
                to="/resources/faqs"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:underline"
              >
                View All FAQs <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {pricingFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl bg-white border border-emerald-900/10 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-slate-900"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-emerald-600 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* CTA BANNER */}
          <ScrollReveal direction="scale" className="mt-14">
            <div className="rounded-3xl dark-banner-bg text-white p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-emerald-500/20">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold">Ready to Trade Smarter?</h3>
                <p className="mt-1.5 text-sm text-emerald-100/80">
                  Pick a plan, connect your Dhan account and let automation do the trading for you.
                </p>
              </div>
              <Link
                to="/dashboard/subscription"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-7 py-3.5 text-sm font-bold text-[#042411] shadow-lg"
              >
                Get Started Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
