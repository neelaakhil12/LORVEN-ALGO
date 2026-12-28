import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Flame,
  Mail,
  Search,
  Tag,
  X,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../../components/MotionPrimitives';
import { EmeraldBullVisual } from '../../components/TradingMockups';
import { BLOG_POSTS } from '../../data/mockData';

const CATEGORIES = ['All Blogs', 'Algo Trading', 'Trading Strategies', 'Risk Management', 'Market Insights'];

export function BlogsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Blogs');
  const [activePost, setActivePost] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filtered = BLOG_POSTS.filter((p) => {
    const matchCat = category === 'All Blogs' || p.category === category;
    const matchSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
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
              <BookOpen className="w-3.5 h-3.5" /> Blog
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              Trading Insights &amp; <span className="text-emerald-400">Algo Trading Blogs</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-emerald-100/80 max-w-xl">
              Learn, explore and stay updated with expert insights on algorithmic trading,
              strategies and market trends.
            </p>
          </div>
          <div className="lg:col-span-5">
            <EmeraldBullVisual className="w-full h-48 sm:h-56 mx-auto" />
          </div>
        </div>
      </section>

      {/* SEARCH + FILTER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-3 sm:p-4 flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search blogs, strategies, tips..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f6faf7] border border-emerald-900/10 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  category === cat
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-[#f6faf7] text-slate-600 hover:text-emerald-700 border border-emerald-900/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG LIST + SIDEBAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Latest Blogs */}
          <div className="lg:col-span-8">
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Latest Blogs</h2>
            </ScrollReveal>

            <StaggerGrid className="space-y-5">
              {filtered.map((post) => (
                <StaggerItem key={post.id}>
                  <motion.article
                    whileHover={{ y: -3 }}
                    className="rounded-2xl bg-white border border-emerald-900/10 shadow-card hover:shadow-card-hover p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                  >
                    {/* Dark Emerald Thumbnail Card */}
                    <div className="sm:col-span-5 rounded-xl hero-emerald-bg text-white p-5 h-40 flex flex-col justify-between relative overflow-hidden">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                        LORVEN INSIGHTS
                      </span>
                      <div className="text-base font-extrabold leading-snug relative z-10">
                        {post.badgeText}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-emerald-300/80">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        {post.readTime}
                      </div>
                    </div>

                    {/* Text Body */}
                    <div className="sm:col-span-7">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="rounded-full bg-emerald-50 text-emerald-700 font-bold px-2.5 py-0.5">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Calendar className="w-3.5 h-3.5" /> {post.date}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-lg font-extrabold text-slate-900 leading-snug">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-800"
                      >
                        Read More <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Subscribe Card */}
            <ScrollReveal>
              <div className="rounded-2xl dark-banner-bg text-white p-6 border border-emerald-500/20 shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold">Subscribe to Our Blog Updates</h3>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                </div>
                <p className="mt-2 text-xs text-emerald-100/80 leading-relaxed">
                  Get the latest trading insights, strategy guides and platform updates straight to
                  your inbox.
                </p>
                {subscribed ? (
                  <div className="mt-4 rounded-xl bg-emerald-500/20 border border-emerald-400/30 p-3 text-xs font-semibold text-emerald-200 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Subscribed! Check your inbox for our welcome guide.
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-4 py-2.5 rounded-xl bg-white text-slate-900 text-sm focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-green-400 py-2.5 text-sm font-bold text-[#042411] hover:from-emerald-300 hover:to-green-300 transition-all"
                    >
                      Subscribe →
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Popular Posts */}
            <ScrollReveal>
              <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
                <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 mb-4">
                  <Flame className="w-5 h-5 text-emerald-600" /> Popular Posts
                </div>
                <div className="space-y-3">
                  {BLOG_POSTS.slice(0, 4).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePost(p)}
                      className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-emerald-50 text-left transition-colors"
                    >
                      <span className="text-sm font-semibold text-slate-800 line-clamp-1">
                        {p.title}
                      </span>
                      <ChevronRight className="w-4 h-4 text-emerald-600 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Topics */}
            <ScrollReveal>
              <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
                <div className="flex items-center gap-2 text-base font-extrabold text-slate-900 mb-4">
                  <Tag className="w-5 h-5 text-emerald-600" /> Topics
                </div>
                <div className="space-y-2.5">
                  {[
                    { name: 'Algo Trading', count: 12 },
                    { name: 'Trading Strategies', count: 10 },
                    { name: 'Risk Management', count: 8 },
                    { name: 'Market Insights', count: 7 },
                    { name: 'Platform Guide', count: 5 },
                  ].map((t) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setCategory(t.name === 'Platform Guide' ? 'All Blogs' : t.name)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#f6faf7] hover:bg-emerald-50 text-sm font-semibold text-slate-700"
                    >
                      <span>{t.name}</span>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-bold">
                        {t.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </section>

      {/* ARTICLE MODAL */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-full rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-emerald-900/10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-bold">
                    {activePost.category}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                    {activePost.title}
                  </h3>
                  <div className="mt-1 text-xs text-slate-500">
                    {activePost.date} • {activePost.readTime}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-5 text-sm sm:text-base text-slate-700 leading-relaxed">
                {activePost.content}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="rounded-full bg-emerald-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
