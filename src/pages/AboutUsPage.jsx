import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Eye,
  Flag,
  Gem,
  Layers,
  ShieldCheck,
  UserCheck,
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
import { BrandLogo } from '../components/BrandLogo';
import { EmeraldBullVisual } from '../components/TradingMockups';

const CORE_VALUES = [
  { title: 'Discipline', desc: 'Systematic and rule-based trading.', icon: Gem },
  { title: 'Transparency', desc: 'Clear, honest and user-first approach.', icon: ShieldCheck },
  { title: 'Innovation', desc: 'Continuous improvement with technology.', icon: Layers },
  { title: 'User Success', desc: 'Your trading growth is our priority.', icon: UserCheck },
];

export function AboutUsPage() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative hero-emerald-bg text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-35 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 bottom-0 w-96 opacity-35" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1 text-xs font-bold text-emerald-300">
              <Users className="w-3.5 h-3.5" /> About Us
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
              Building a Smarter <span className="text-emerald-400">Trading Future</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-emerald-100/80 max-w-lg leading-relaxed">
              Lorven Algo Trading is a technology-driven platform that simplifies and automates
              trading with discipline, data and proven strategies.
            </p>
          </div>
          <div className="lg:col-span-6">
            <EmeraldBullVisual className="w-full h-56 sm:h-64 mx-auto" />
          </div>
        </div>
      </section>

      {/* FLOATING STATS STRIP */}
      <section className="relative z-10 -mt-9 px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-6xl mx-auto rounded-2xl bg-white border border-emerald-900/10 shadow-[0_14px_40px_rgba(4,57,26,0.1)] p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <Users className="w-7 h-7 text-emerald-600 shrink-0" />
              <div>
                <div className="text-xl font-extrabold text-slate-900">
                  <AnimatedCounter target={600} suffix="+" />
                </div>
                <div className="text-xs text-slate-500">Active Subscribers</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="w-7 h-7 text-emerald-600 shrink-0" />
              <div>
                <div className="text-xl font-extrabold text-slate-900">24/7</div>
                <div className="text-xs text-slate-500">Automated Trading</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <BarChart3 className="w-7 h-7 text-emerald-600 shrink-0" />
              <div>
                <div className="text-xl font-extrabold text-slate-900">99.9%</div>
                <div className="text-xs text-slate-500">Platform Uptime</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-emerald-600 shrink-0" />
              <div>
                <div className="text-base font-extrabold text-slate-900">Trusted &amp; Compliant</div>
                <div className="text-xs text-slate-500">Official Dhan OAuth</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* OUR STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="rounded-3xl hero-emerald-bg p-8 text-center border border-emerald-500/20 shadow-xl">
              <BrandLogo dark className="mx-auto mb-5" />
              <div className="h-32 flex items-end justify-center gap-2.5">
                {[30, 48, 42, 66, 58, 82, 74, 96].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.08 * i, duration: 0.5 }}
                    className="w-4 rounded-t bg-gradient-to-t from-emerald-700 to-emerald-400"
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:col-span-7">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              — OUR STORY
            </div>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Making Algorithmic Trading Simple &amp; Reliable
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Lorven was founded with a simple vision — to make algorithmic trading accessible,
              reliable and effective for every trader. We combine technology, market expertise and a
              deep understanding of trading discipline to build a platform that helps you trade
              smarter, not harder.
            </p>
          </ScrollReveal>
        </div>

        {/* VISION & MISSION */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <ScrollReveal>
            <div className="h-full rounded-2xl bg-white border border-emerald-900/10 shadow-card p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">Our Vision</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  To be a leading algorithmic trading platform that empowers traders with
                  automation, intelligence and long-term growth.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="h-full rounded-2xl bg-white border border-emerald-900/10 shadow-card p-7 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Flag className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">Our Mission</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  To simplify trading through powerful tools, reliable integrations like Dhan, and
                  rule-based strategies for consistent results.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* CORE VALUES */}
        <div className="mt-16">
          <ScrollReveal className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Our Core Values</h2>
          </ScrollReveal>
          <StaggerGrid className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((v) => (
              <StaggerItem key={v.title}>
                <div className="h-full rounded-2xl bg-white border border-emerald-900/10 shadow-card p-6 text-center">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <v.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{v.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* WHY LORVEN */}
        <ScrollReveal className="mt-16 rounded-3xl bg-white border border-emerald-900/10 shadow-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl hero-emerald-bg p-6 text-white text-center">
              <div className="text-xs text-emerald-300 font-semibold">Live Mobile Trading</div>
              <div className="mt-2 text-3xl font-extrabold text-emerald-400">+₹18,420</div>
              <div className="text-xs text-emerald-200 mt-0.5">↑ 2.86% Today&apos;s P&amp;L</div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-extrabold text-slate-900">— Why Lorven?</h3>
            <ul className="mt-4 space-y-3">
              {[
                'Seamless integration with Dhan',
                'Pre-built and customizable strategies',
                'Risk management and capital control',
                'Real-time monitoring and alerts',
                'A simple, user-friendly platform',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal direction="scale" className="mt-14">
          <div className="rounded-3xl dark-banner-bg text-white p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-emerald-500/20">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold">Start Your Automation Journey</h3>
              <p className="mt-1.5 text-sm text-emerald-100/80">
                Join Lorven Algo Trading today and experience disciplined, data-driven trading with{' '}
                <span className="text-emerald-400 font-bold">Dhan.</span>
              </p>
            </div>
            <Link
              to="/dashboard"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-7 py-3.5 text-sm font-bold text-[#042411]"
            >
              Get Started Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
