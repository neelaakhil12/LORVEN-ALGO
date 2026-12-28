import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  CreditCard,
  FileText,
  Headphones,
  HelpCircle,
  Layers,
  PlaySquare,
  Rocket,
  Search,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { AnimatedCandlesticks, ScrollReveal } from '../../components/MotionPrimitives';
import { DhanBadge } from '../../components/BrandLogo';
import { EmeraldBullVisual } from '../../components/TradingMockups';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../../data/mockData';

const CAT_ICONS = {
  General: Layers,
  'Getting Started': Rocket,
  Strategies: TrendingUp,
  'Risk Management': ShieldCheck,
  'Pricing & Plans': CreditCard,
  Support: Headphones,
};

export function FaqsPage() {
  const [activeCat, setActiveCat] = useState('General');
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState(0);

  const visibleFaqs = FAQ_ITEMS.filter((item) => {
    if (search.trim()) {
      return (
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
      );
    }
    return item.category === activeCat;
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
              <HelpCircle className="w-3.5 h-3.5" /> FAQs
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              Frequently Asked <span className="text-emerald-400">Questions</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/80 max-w-xl">
              Find quick answers to common questions about Lorven, algorithmic trading, strategies
              and Dhan integration.
            </p>
          </div>
          <div className="lg:col-span-5">
            <EmeraldBullVisual className="w-full h-48 sm:h-56 mx-auto" />
          </div>
        </div>
      </section>

      {/* SEARCH + CATEGORY TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-3 sm:p-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for questions..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f6faf7] border border-emerald-900/10 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {FAQ_CATEGORIES.map((c) => {
              const active = activeCat === c && !search.trim();
              const Icon = CAT_ICONS[c];
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setActiveCat(c);
                    setSearch('');
                    setOpenIdx(0);
                  }}
                  className={`rounded-xl p-3 flex flex-col items-center justify-center gap-1.5 text-xs font-bold transition-all ${
                    active
                      ? 'bg-emerald-700 text-white shadow-md'
                      : 'bg-[#f6faf7] text-slate-700 hover:bg-emerald-50 border border-emerald-900/5'
                  }`}
                >
                  {c === 'Dhan Integration' ? (
                    <DhanBadge size="sm" />
                  ) : (
                    <Icon className={`w-5 h-5 ${active ? 'text-emerald-300' : 'text-emerald-600'}`} />
                  )}
                  <span className="text-center leading-tight">{c}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ LIST + SIDEBAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-3">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4">
              {search.trim() ? `Search Results (${visibleFaqs.length})` : `${activeCat} Questions`}
            </h2>

            {visibleFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-emerald-900/10 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-slate-900"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-emerald-600 shrink-0 transition-transform ${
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
                        <div className="px-5 pb-4 pt-3 text-sm text-slate-600 leading-relaxed bg-emerald-50/40 border-t border-emerald-900/5">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <ScrollReveal>
              <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-6">
                <h3 className="text-lg font-extrabold text-slate-900">Still Have Questions?</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Can&apos;t find the answer you&apos;re looking for? Our support team is here to
                  help.
                </p>
                <Link
                  to="/dashboard/support"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 py-3 text-sm font-bold text-white transition-colors"
                >
                  <Headphones className="w-4 h-4" /> Contact Support →
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-6 space-y-3">
                <h3 className="text-base font-extrabold text-slate-900">Helpful Resources</h3>
                {[
                  { title: 'Video Tutorials', desc: 'Step-by-step platform guides', path: '/resources/videos', icon: PlaySquare },
                  { title: 'Guides', desc: 'Learn trading and best practices', path: '/resources/guides', icon: FileText },
                  { title: 'Blogs', desc: 'Insights, strategies and updates', path: '/resources/blogs', icon: BookOpen },
                ].map((r) => (
                  <Link
                    key={r.title}
                    to={r.path}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#f6faf7] hover:bg-emerald-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <r.icon className="w-5 h-5 text-emerald-600" />
                      <div>
                        <div className="text-sm font-bold text-slate-900">{r.title}</div>
                        <div className="text-xs text-slate-500">{r.desc}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-600" />
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
