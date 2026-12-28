import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  GraduationCap,
  Play,
  PlaySquare,
  Search,
  Settings,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../../components/MotionPrimitives';
import { VIDEO_TUTORIALS } from '../../data/mockData';

const CATS = ['All Videos', 'Getting Started', 'Strategies', 'Platform Guide', 'Risk Management'];

export function VideoTutorialsPage() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All Videos');
  const [playing, setPlaying] = useState(null);

  const filtered = VIDEO_TUTORIALS.filter((v) => {
    const matchCat = cat === 'All Videos' || v.category === cat;
    const matchSearch = !search.trim() || v.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative hero-emerald-bg text-white py-14 sm:py-18 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-35 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 bottom-0 w-96 opacity-35" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1 text-xs font-bold text-emerald-300">
              <PlaySquare className="w-3.5 h-3.5" /> Video Tutorials
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              Step-by-Step <span className="text-emerald-400">Video Tutorials</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/80 max-w-lg">
              Learn how to set up, start and get the most out of Lorven with easy, practical videos.
            </p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-emerald-200">
              <span className="inline-flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 text-emerald-400" /> Setup Guide
              </span>
              <span className="inline-flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> Walkthroughs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-emerald-400" /> Platform Usage
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-400" /> Trading Basics
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setPlaying({
                  title: 'Complete Platform Setup Guide',
                  duration: '12:36',
                  desc: 'A step-by-step walkthrough to set up your Lorven account, connect Dhan and start trading.',
                })
              }
              className="group relative w-full max-w-md mx-auto block rounded-2xl border border-emerald-400/30 bg-[#041a0d] p-6 shadow-2xl text-left overflow-hidden"
            >
              <div className="aspect-video rounded-xl bg-gradient-to-br from-[#072b16] to-[#021008] flex flex-col items-center justify-center relative">
                <div className="w-16 h-16 rounded-full bg-emerald-400/20 border-2 border-emerald-400 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 fill-white ml-1" />
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-emerald-200">
                  <span>0:00 / 8:24</span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold">HD 1080p</span>
                </div>
              </div>
            </button>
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
              placeholder="Search videos..."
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

      {/* FEATURED + GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <ScrollReveal>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-5">Featured Tutorial</h2>
          <div className="rounded-3xl bg-white border border-emerald-900/10 shadow-card p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 rounded-2xl hero-emerald-bg p-6 sm:p-8 text-white relative overflow-hidden min-h-[210px] flex flex-col justify-between">
              <div className="text-xs font-bold tracking-widest uppercase text-emerald-300">
                LORVEN ALGO TRADING
              </div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-extrabold leading-tight max-w-xs">
                  Complete Platform Setup Guide
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setPlaying({
                      title: 'Complete Platform Setup Guide',
                      duration: '12:36',
                      desc: 'A step-by-step walkthrough to set up your Lorven account, connect Dhan and start trading.',
                    })
                  }
                  className="w-14 h-14 rounded-full bg-emerald-400 text-[#042411] flex items-center justify-center shrink-0 shadow-lg hover:scale-105 transition-transform"
                >
                  <Play className="w-6 h-6 fill-[#042411] ml-0.5" />
                </button>
              </div>
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> 12:36
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-bold">
                Getting Started
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                Complete Platform Setup Guide
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                A step-by-step walkthrough to set up your Lorven account, connect Dhan and start
                automated trading safely.
              </p>
              <button
                type="button"
                onClick={() =>
                  setPlaying({
                    title: 'Complete Platform Setup Guide',
                    duration: '12:36',
                    desc: 'A step-by-step walkthrough to set up your Lorven account, connect Dhan and start trading.',
                  })
                }
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-700 text-emerald-800 hover:bg-emerald-700 hover:text-white px-6 py-2.5 text-sm font-bold transition-colors"
              >
                <Play className="w-4 h-4 fill-current" /> Watch Now
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">All Video Tutorials</h2>
          </ScrollReveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((vid) => (
              <StaggerItem key={vid.id}>
                <motion.div
                  whileHover={{ y: -5 }}
                  onClick={() => setPlaying(vid)}
                  className="cursor-pointer rounded-2xl bg-white border border-emerald-900/10 shadow-card hover:shadow-card-hover overflow-hidden flex flex-col h-full"
                >
                  <div className="hero-emerald-bg text-white p-5 h-40 flex flex-col justify-between relative">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-base font-extrabold leading-snug max-w-[180px]">
                        {vid.cardTitle}
                      </div>
                      <div className="w-10 h-10 rounded-full bg-emerald-400/20 border border-emerald-400 flex items-center justify-center shrink-0">
                        <Play className="w-4 h-4 fill-emerald-300 text-emerald-300 ml-0.5" />
                      </div>
                    </div>
                    <span className="self-end rounded-md bg-black/50 px-2 py-0.5 text-xs font-bold text-emerald-300">
                      {vid.duration}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {vid.title}
                    </h3>
                    <div className="mt-3">
                      <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-bold">
                        {vid.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* BOTTOM BANNER */}
        <ScrollReveal direction="scale">
          <div className="rounded-3xl dark-banner-bg text-white p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-5 border border-emerald-500/20">
            <div>
              <h3 className="text-2xl font-extrabold">New to Lorven? Start with the Basics</h3>
              <p className="mt-1 text-sm text-emerald-100/80">
                Watch our step-by-step tutorials and get up to speed in minutes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPlaying(VIDEO_TUTORIALS[0])}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-6 py-3 text-sm font-bold text-[#042411]"
            >
              Watch Full Course <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* VIDEO PLAYER MODAL */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlaying(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full rounded-3xl bg-[#041a0d] text-white border border-emerald-400/30 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-extrabold">{playing.title}</h3>
                <button
                  type="button"
                  onClick={() => setPlaying(null)}
                  className="p-2 rounded-full hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-video rounded-2xl bg-black/60 border border-emerald-500/20 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-400 text-[#042411] flex items-center justify-center mb-3 animate-pulse">
                  <Play className="w-7 h-7 fill-[#042411] ml-1" />
                </div>
                <div className="text-sm font-bold text-emerald-300">
                  Playing Tutorial ({playing.duration})
                </div>
                <p className="mt-2 text-xs text-emerald-100/75 max-w-md">{playing.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
