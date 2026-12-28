import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Monitor,
  PlaySquare,
  Search,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../../components/MotionPrimitives';
import { DhanBadge } from '../../components/BrandLogo';
import { DOWNLOAD_ITEMS } from '../../data/mockData';

const CATS = ['All Downloads', 'User Manuals', 'Setup Guides', 'Templates', 'Others'];

export function DownloadsPage() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All Downloads');
  const [downloadedId, setDownloadedId] = useState(null);

  const filtered = DOWNLOAD_ITEMS.filter((item) => {
    const matchCat = cat === 'All Downloads' || item.category === cat;
    const matchSearch = !search.trim() || item.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleDownload = (item) => {
    setDownloadedId(item.id);
    setTimeout(() => setDownloadedId(null), 2200);
  };

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative hero-emerald-bg text-white py-14 sm:py-18 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-35 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 bottom-0 w-96 opacity-35" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1 text-xs font-bold text-emerald-300">
              <Download className="w-3.5 h-3.5" /> Downloads
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              Download Resources &amp; <span className="text-emerald-400">Documentation</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/80 max-w-xl">
              Get user manuals, setup guides, strategy templates and other helpful resources to make
              the most of Lorven with <span className="text-emerald-400 font-bold">Dhan.</span>
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-xs rounded-2xl border border-emerald-400/30 bg-[#041a0d]/90 p-6 shadow-2xl text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 mb-3">
                <Download className="w-8 h-8" />
              </div>
              <div className="text-sm font-bold text-white">Verified Documentation Hub</div>
              <div className="mt-1 text-xs text-emerald-300">PDF Guides &amp; Excel Templates</div>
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
              placeholder="Search downloads..."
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

      {/* LIST + SIDEBAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5">Available Downloads</h2>
            <StaggerGrid className="space-y-3.5">
              {filtered.map((item) => {
                const isXls = item.type === 'XLSX';
                const done = downloadedId === item.id;
                return (
                  <StaggerItem key={item.id}>
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 font-extrabold text-[10px] ${
                            isXls
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-rose-50 text-rose-600 border border-rose-200'
                          }`}
                        >
                          {isXls ? (
                            <FileSpreadsheet className="w-5 h-5 mb-0.5" />
                          ) : (
                            <FileText className="w-5 h-5 mb-0.5" />
                          )}
                          {item.type}
                        </div>
                        <div>
                          <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.desc}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <div className="text-xs font-semibold text-slate-500">
                          {item.type} ({item.size})
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownload(item)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                            done
                              ? 'bg-emerald-600 text-white'
                              : 'border border-emerald-600 text-emerald-700 hover:bg-emerald-700 hover:text-white'
                          }`}
                        >
                          {done ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> Downloaded
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" /> Download
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <ScrollReveal>
              <div className="rounded-2xl dark-banner-bg text-white p-6 border border-emerald-500/20">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-extrabold leading-snug">
                    Get Started with Dhan Integration
                  </h3>
                  <DhanBadge size="md" />
                </div>
                <p className="mt-2 text-xs text-emerald-100/80">
                  Download the integration guide and connect your Dhan account in minutes.
                </p>
                <button
                  type="button"
                  onClick={() => handleDownload(DOWNLOAD_ITEMS[1])}
                  className="mt-4 w-full rounded-full bg-gradient-to-r from-emerald-400 to-green-400 py-2.5 text-sm font-bold text-[#042411]"
                >
                  Download Guide →
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
                <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 mb-3">
                  <Monitor className="w-5 h-5 text-emerald-600" /> System Requirements
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                  {[
                    'Windows 10 or later / macOS 11+',
                    'Stable internet connection (≥ 10 Mbps)',
                    'Modern browser (Chrome, Edge, Safari)',
                    'Dhan trading account (Active & Verified)',
                  ].map((req) => (
                    <li key={req} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 space-y-2.5">
                <h3 className="text-base font-extrabold text-slate-900">Helpful Resources</h3>
                <Link to="/resources/videos" className="flex items-center justify-between p-2.5 rounded-xl bg-[#f6faf7] hover:bg-emerald-50 text-sm font-semibold text-slate-800">
                  <span className="flex items-center gap-2.5"><PlaySquare className="w-4 h-4 text-emerald-600" /> Video Tutorials</span>
                  <ArrowRight className="w-4 h-4 text-emerald-600" />
                </Link>
                <Link to="/resources/faqs" className="flex items-center justify-between p-2.5 rounded-xl bg-[#f6faf7] hover:bg-emerald-50 text-sm font-semibold text-slate-800">
                  <span className="flex items-center gap-2.5"><HelpCircle className="w-4 h-4 text-emerald-600" /> FAQs</span>
                  <ArrowRight className="w-4 h-4 text-emerald-600" />
                </Link>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
