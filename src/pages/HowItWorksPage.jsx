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
  Headphones,
  Play,
  ShieldCheck,
  Sliders,
  UserPlus,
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

const PROCESS_STEPS = [
  {
    num: '1. Create Account',
    desc: 'Sign up and verify your account.',
    icon: UserPlus,
  },
  {
    num: '2. Connect Dhan',
    desc: 'Securely link your Dhan trading account.',
    isDhan: true,
  },
  {
    num: '3. Choose a Strategy',
    desc: 'Select a proven algorithmic strategy that fits your goals.',
    icon: Sliders,
  },
  {
    num: '4. Go Live',
    desc: 'Activate automated trading and track performance in real time.',
    icon: Play,
  },
];

const WHY_CARDS = [
  {
    title: 'Risk Management',
    desc: 'Pre-defined controls to protect your capital.',
    icon: ShieldCheck,
  },
  {
    title: 'Real-Time Monitoring',
    desc: 'Track trades, positions and performance live.',
    icon: BarChart3,
  },
  {
    title: 'Reliable Execution',
    desc: 'Fast and stable order execution via Dhan.',
    icon: Zap,
  },
  {
    title: 'Dedicated Support',
    desc: 'Get expert assistance whenever you need it.',
    icon: Headphones,
  },
];

export function HowItWorksPage() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative hero-emerald-bg text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-35 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 bottom-0 w-96 opacity-40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300"
            >
              HOW IT WORKS
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight"
            >
              A Simple &amp; Secure Way to Trade with{' '}
              <span className="text-emerald-400">Automation</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-4 text-sm sm:text-base text-emerald-100/80 max-w-lg leading-relaxed"
            >
              Connect your <span className="text-emerald-400 font-bold">Dhan</span> account, choose
              a strategy, and let our algorithms execute trades for you automatically.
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
                to="/strategies"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                View Strategies
              </Link>
            </motion.div>
          </div>

          {/* Right Status Visual */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative max-w-md mx-auto rounded-3xl border border-emerald-400/30 bg-[#041d0f]/90 p-6 shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Automated Trading</div>
                    <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Active
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                  Live Engine
                </span>
              </div>

              <div className="rounded-2xl bg-[#021209] border border-emerald-500/20 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <DhanBadge size="lg" />
                  <div>
                    <div className="text-xl font-extrabold text-white">dhan</div>
                    <div className="text-xs text-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Connected via OAuth
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-emerald-200/60">Latency</div>
                  <div className="text-sm font-bold text-emerald-400">12 ms</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* THE PROCESS — 4 STEPS */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-extrabold tracking-[0.2em] uppercase text-emerald-700">
              — THE PROCESS —
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              How It Works?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Get started in just a few simple steps and let automation handle your trades.
            </p>
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((s) => (
              <StaggerItem key={s.num}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="h-full rounded-2xl bg-white border border-emerald-900/10 p-6 shadow-card hover:shadow-card-hover flex md:flex-col items-start md:items-center md:text-center gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    {s.isDhan ? <DhanBadge size="md" /> : <s.icon className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">{s.num}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ABOUT LORVEN DARK BANNER */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <ScrollReveal direction="scale">
          <div className="max-w-7xl mx-auto rounded-3xl dark-banner-bg text-white p-7 sm:p-10 lg:p-12 border border-emerald-500/20 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                  ABOUT LORVEN ALGO TRADING
                </div>
                <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold leading-tight">
                  A Technology-Driven Trading Platform
                </h2>
                <p className="mt-3 text-sm text-emerald-100/80 leading-relaxed">
                  Lorven Algo Trading is built to simplify trading through automation, discipline
                  and data-driven strategies. We combine technology, risk controls and market
                  expertise to help traders trade smarter and more efficiently.
                </p>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Eye className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Our Vision</div>
                    <p className="text-xs text-emerald-100/75 mt-0.5">
                      Make algorithmic trading simple, accessible and reliable for every trader.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Flag className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Our Mission</div>
                    <p className="text-xs text-emerald-100/75 mt-0.5">
                      To empower traders with well-tested strategies, automation and strong risk
                      management.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Gem className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Our Core Values</div>
                    <p className="text-xs text-emerald-300 mt-0.5 font-medium">
                      Transparency • Discipline • Innovation • Reliability
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <EmeraldBullVisual className="w-full h-48 sm:h-56 mx-auto" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* WHY CHOOSE LORVEN */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              WHY CHOOSE LORVEN?
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              More Than Just Automation
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              A complete ecosystem for disciplined and consistent trading.
            </p>
          </ScrollReveal>

          <StaggerGrid className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CARDS.map((card) => (
              <StaggerItem key={card.title}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="h-full rounded-2xl bg-white border border-emerald-900/10 p-6 text-center shadow-card hover:shadow-card-hover"
                >
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{card.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{card.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Lorven at a Glance Strip */}
          <ScrollReveal className="mt-10">
            <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
              <div className="flex items-center gap-3 font-extrabold text-slate-900">
                <BarChart3 className="w-6 h-6 text-emerald-600" />
                Lorven at a Glance
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-extrabold text-slate-900">
                    <AnimatedCounter target={600} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500">Active Subscribers</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-extrabold text-slate-900">24/7</div>
                  <div className="text-xs text-slate-500">Automated Trading</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-extrabold text-slate-900">Secure &amp; Compliant</div>
                  <div className="text-xs text-slate-500">Platform</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
