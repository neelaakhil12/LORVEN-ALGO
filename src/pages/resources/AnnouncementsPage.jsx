import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Mail,
  Megaphone,
  Monitor,
  Rocket,
  Search,
  Wrench,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../../components/MotionPrimitives';
import { ANNOUNCEMENTS_DATA } from '../../data/mockData';

const CATS = ['All', 'Product Updates', 'Platform Updates', 'Maintenance', 'Others'];
const ICONS = [Rocket, Monitor, Wrench, BarChart3, Bell];

export function AnnouncementsPage() {
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filtered = ANNOUNCEMENTS_DATA.filter((a) => {
    const matchCat = cat === 'All' || a.category === cat;
    const matchSearch =
      !search.trim() ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.desc.toLowerCase().includes(search.toLowerCase());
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
              <Megaphone className="w-3.5 h-3.5" /> Announcements
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              Latest Updates &amp; <span className="text-emerald-400">Announcements</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/80 max-w-xl">
              Stay informed with important updates, new features, platform changes and official
              announcements from Lorven.
            </p>
          </div>
          <div className="lg:col-span-5">
            <motion.img
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              src="/images/emerald-megaphone.jpg"
              alt="Announcements Megaphone"
              className="w-full max-w-[240px] h-52 mx-auto object-contain mix-blend-lighten rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* SEARCH + FILTERS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-3 sm:p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search announcements..."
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

      {/* ANNOUNCEMENT CARDS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <StaggerGrid className="space-y-4">
          {filtered.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <StaggerItem key={item.id}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-2xl bg-white border border-emerald-900/10 shadow-card hover:shadow-card-hover p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-0.5 text-[11px] font-bold">
                          {item.badge}
                        </span>
                        {item.isNew && (
                          <span className="rounded-full bg-emerald-600 text-white px-2.5 py-0.5 text-[11px] font-bold">
                            New
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 text-lg font-extrabold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" /> {item.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                      View Details <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* SUBSCRIBE BANNER */}
        <ScrollReveal direction="scale">
          <div className="rounded-3xl dark-banner-bg text-white p-7 sm:p-9 border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">Subscribe to Announcements</h3>
                <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
                  Get important updates, new features and platform alerts straight to your inbox.
                </p>
              </div>
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-5 py-2.5 text-sm font-bold text-emerald-300">
                <CheckCircle2 className="w-4 h-4" /> Subscribed!
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) {
                    setSubscribed(true);
                    setEmail('');
                  }
                }}
                className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full sm:w-auto sm:min-w-[230px] min-w-0 px-4 py-2.5 rounded-full bg-white text-slate-900 text-sm focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-6 py-2.5 text-sm font-bold text-[#042411]"
                >
                  Subscribe →
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
