import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Clock,
  Layers,
  Settings,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { EmeraldBullVisual, StrategyEngineMockup } from '../components/TradingMockups';
import { STRATEGIES_DATA } from '../data/mockData';

const ICONS = [TrendingUp, ArrowLeftRight, CalendarClock, BarChart3, ShieldCheck, Settings];

export function StrategiesPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const filterTags = ['All', 'Momentum', 'Range Bound', 'Quick Trades', 'Volatility', 'Hedged', 'Flexible'];

  const visibleStrategies =
    selectedTag === 'All'
      ? STRATEGIES_DATA
      : STRATEGIES_DATA.filter((s) => s.tags.includes(selectedTag));

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative hero-emerald-bg text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-35 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 top-6 w-96 opacity-40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1 text-xs font-bold text-emerald-300"
            >
              <Layers className="w-3.5 h-3.5" /> Trading Strategies
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight"
            >
              Powerful, Rule-Based{' '}
              <span className="text-emerald-400">Trading Strategies</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-4 text-sm sm:text-base text-emerald-100/80 max-w-lg leading-relaxed"
            >
              Pre-built, well-tested, and risk-controlled algorithmic strategies designed for
              disciplined and automated trading with{' '}
              <span className="text-emerald-400 font-bold">Dhan.</span>
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-7 flex flex-wrap gap-3.5"
            >
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-6 py-3 text-sm font-bold text-[#042411] shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 transition-transform"
              >
                Get Started Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                How It Works
              </Link>
            </motion.div>

            <div className="mt-8 pt-5 border-t border-emerald-500/20 flex flex-wrap gap-6 text-xs font-semibold text-emerald-100">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Rule-Based
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Risk Controlled
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" /> Automated Execution
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <StrategyEngineMockup />
          </div>
        </div>
      </section>

      {/* EXPLORE OUR TRADING STRATEGIES */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              — OUR STRATEGIES —
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Explore Our Trading Strategies
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Choose from a range of algorithmic strategies designed for different market conditions
              and trading styles.
            </p>
          </ScrollReveal>

          {/* Interactive Filter Chips */}
          <div className="mt-7 flex items-center justify-center flex-wrap gap-2">
            {filterTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedTag === tag
                    ? 'bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-white border border-emerald-900/10 text-slate-600 hover:border-emerald-400 hover:text-emerald-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <StaggerGrid className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleStrategies.map((strategy, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <StaggerItem key={strategy.id}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="h-full rounded-2xl bg-white border border-emerald-900/10 p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>

                        {/* Mini animated candlestick bars */}
                        <div className="flex items-end gap-1 h-11">
                          {strategy.bars.map((h, i) => (
                            <motion.span
                              key={i}
                              initial={{ height: 0 }}
                              whileInView={{ height: `${h}%` }}
                              viewport={{ once: false }}
                              transition={{ delay: 0.06 * i, duration: 0.45 }}
                              className={`w-1.5 rounded-sm ${
                                strategy.color === 'mixed' && i % 2 === 1
                                  ? 'bg-rose-400'
                                  : 'bg-emerald-500'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                        {strategy.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {strategy.desc}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {strategy.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-bold text-emerald-700">
                        Win: {strategy.winRate}
                      </span>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* STRATEGY ADVANTAGE DARK BANNER */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12">
        <ScrollReveal direction="scale">
          <div className="max-w-7xl mx-auto rounded-3xl dark-banner-bg text-white p-7 sm:p-10 border border-emerald-500/20 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <EmeraldBullVisual className="w-full h-48 sm:h-56 mx-auto" />
            </div>
            <div className="lg:col-span-4">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                STRATEGY ADVANTAGE
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight">
                Trade with Discipline and Automation
              </h2>
            </div>
            <div className="lg:col-span-4 space-y-3">
              {[
                'Pre-defined entry and exit rules',
                'Built-in risk management',
                'Backtested and performance tracked',
                'Seamless execution via Dhan',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5 text-sm font-medium text-emerald-50">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* BOTTOM HIGHLIGHTS STRIP */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <ScrollReveal>
          <div className="max-w-7xl mx-auto rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Multiple Strategy Types', icon: BarChart3 },
              { label: 'Risk Controlled', icon: ShieldCheck },
              { label: 'Automated Trading', icon: Zap },
              { label: 'Real-Time Monitoring', icon: Clock },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-center gap-2.5 py-2">
                <item.icon className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">{item.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
