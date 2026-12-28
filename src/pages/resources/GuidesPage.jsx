import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  GraduationCap,
  Monitor,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../../components/MotionPrimitives';
import { EmeraldBullVisual } from '../../components/TradingMockups';
import { GUIDES_CATEGORIES } from '../../data/mockData';

const CATS = ['All Guides', 'Getting Started', 'Strategies', 'Risk Management', 'Platform Guide'];
const ICONS = [Rocket, BarChart3, ShieldCheck, Monitor, Settings, GraduationCap];

export function GuidesPage() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All Guides');

  const filtered = GUIDES_CATEGORIES.filter((g) => {
    const matchCat = cat === 'All Guides' || g.category === cat;
    const matchSearch =
      !search.trim() ||
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative hero-emerald-bg text-white py-14 sm:py-18 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-35 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 bottom-0 w-96 opacity-35" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1 text-xs font-bold text-emerald-300">
              <BookOpen className="w-3.5 h-3.5" /> Guides
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              Comprehensive <span className="text-emerald-400">Trading Guides</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/80 max-w-xl">
              Step-by-step guides, best practices and practical resources to help you trade smarter
              with Lorven and <span className="text-emerald-400 font-bold">Dhan.</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-5 text-xs font-semibold text-emerald-200">
              <span>• Learn</span>
              <span>• Implement</span>
              <span>• Optimize</span>
              <span>• Trade Safely</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[260px] rounded-2xl border-2 border-emerald-400/40 bg-gradient-to-br from-[#072a15] to-[#021208] p-5 shadow-2xl text-center">
              <div className="text-[10px] tracking-[0.25em] uppercase text-emerald-300 font-bold">
                LORVEN HANDBOOK
              </div>
              <div className="mt-2 text-lg font-extrabold text-white">Trading Guides</div>
              <EmeraldBullVisual className="w-44 h-36 mx-auto mt-2" />
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH + FILTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-3 sm:p-4 flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guides, topics..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f6faf7] border border-emerald-900/10 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  cat === c
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-[#f6faf7] text-slate-600 border border-emerald-900/10 hover:text-emerald-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED GUIDE + CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <ScrollReveal>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-5">Featured Guide</h2>
          <div className="rounded-3xl bg-white border border-emerald-900/10 shadow-card p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 rounded-2xl hero-emerald-bg p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <div className="text-[10px] font-bold tracking-widest uppercase text-emerald-300">
                  LORVEN ALGO TRADING
                </div>
                <h3 className="mt-2 text-2xl font-extrabold leading-tight">
                  The Complete Algo Trading Guide
                </h3>
              </div>
              <EmeraldBullVisual className="w-36 h-32 shrink-0" />
            </div>

            <div className="lg:col-span-6">
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-bold">
                Getting Started
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                The Complete Algo Trading Guide
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                A comprehensive guide to understand algorithmic trading, setup, strategies, risk
                control and execution with Dhan.
              </p>
              <Link
                to="/resources/blogs"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white px-6 py-2.5 text-sm font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4" /> Read Guide
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              Explore Guides by Category
            </h2>
          </ScrollReveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((g, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <StaggerItem key={g.title}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="h-full rounded-2xl bg-white border border-emerald-900/10 shadow-card hover:shadow-card-hover p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          {g.articles} Guides
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-extrabold text-slate-900">{g.title}</h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{g.desc}</p>
                    </div>
                    <Link
                      to="/resources/blogs"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:underline"
                    >
                      Explore Guides <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>

        <ScrollReveal direction="scale">
          <div className="rounded-3xl dark-banner-bg text-white p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-5 border border-emerald-500/20">
            <div>
              <h3 className="text-2xl font-extrabold">Need Help Getting Started?</h3>
              <p className="mt-1 text-sm text-emerald-100/80">
                Explore our step-by-step guides and build your trading setup with Lorven.
              </p>
            </div>
            <Link
              to="/how-it-works"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-6 py-3 text-sm font-bold text-[#042411]"
            >
              Browse All Guides <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
