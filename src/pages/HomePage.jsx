import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bell,
  CheckCircle2,
  Link2,
  Play,
  ShieldCheck,
  Sliders,
  Smartphone,
  TrendingUp,
  UserPlus,
  Users,
  Zap,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  AnimatedCounter,
  ParallaxSection,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { DhanBadge } from '../components/BrandLogo';
import { EmeraldBullVisual, HeroDeviceMockup } from '../components/TradingMockups';

const STEPS = [
  {
    num: '1. Register',
    desc: 'Create your account in minutes.',
    icon: UserPlus,
  },
  {
    num: '2. Connect Dhan',
    desc: 'Securely link your Dhan trading account.',
    isDhan: true,
  },
  {
    num: '3. Choose Strategy',
    desc: 'Pick a strategy that fits your goals.',
    icon: Sliders,
  },
  {
    num: '4. Go Live',
    desc: 'Activate and let the algorithm trade for you.',
    icon: Play,
  },
];

const FEATURES = [
  {
    title: 'Proven Strategies',
    desc: 'Rule-based, tested and optimized.',
    icon: BarChart3,
  },
  {
    title: 'Risk Management',
    desc: 'Pre-defined controls to protect your capital.',
    icon: ShieldCheck,
  },
  {
    title: 'Dhan Support',
    desc: 'Seamless and secure integration with Dhan.',
    isDhan: true,
  },
  {
    title: 'Real-Time Monitoring',
    desc: 'Track trades, P&L and performance live.',
    icon: TrendingUp,
  },
  {
    title: 'Instant Alerts',
    desc: 'Trade, status and risk notifications.',
    icon: Bell,
  },
  {
    title: 'Any Device',
    desc: 'Trade from web, tablet or mobile.',
    icon: Smartphone,
  },
];

export function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* HERO SECTION (matches image.png & image copy.png) */}
      <section className="relative hero-emerald-bg text-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-40 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 top-6 w-96 opacity-45" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-4 py-1.5 text-xs sm:text-sm font-semibold text-emerald-200 shadow-lg"
              >
                <Zap className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                Automated • Smart • Disciplined
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="mt-5 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1]"
              >
                Trade Smarter with{' '}
                <span className="bg-gradient-to-r from-emerald-300 via-green-400 to-emerald-400 bg-clip-text text-transparent">
                  Algorithmic Trading
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="mt-5 text-base sm:text-lg text-emerald-100/80 leading-relaxed max-w-xl"
              >
                Connect your <span className="text-emerald-400 font-bold">Dhan</span> account,
                choose a proven strategy, and let our trading algorithms do the rest — automatic,
                rule-based and 24/7.
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="mt-7 flex flex-col sm:flex-row gap-3.5"
              >
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 hover:from-emerald-300 hover:to-green-300 px-7 py-3.5 text-sm sm:text-base font-bold text-[#042411] shadow-[0_10px_30px_rgba(74,222,128,0.35)] transition-all hover:-translate-y-0.5"
                >
                  Start Trading Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/strategies"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300/35 bg-white/5 hover:bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm transition-all"
                >
                  Explore Strategies
                </Link>
              </motion.div>

              {/* 3 Hero Feature Badges */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32 }}
                className="mt-8 pt-6 border-t border-emerald-500/20 flex flex-wrap items-center gap-x-5 gap-y-3 max-w-md"
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-xs font-semibold text-emerald-100 leading-tight">
                    Automated Execution
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-xs font-semibold text-emerald-100 leading-tight">
                    Risk Controlled
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <DhanBadge size="sm" />
                  <span className="text-xs font-semibold text-emerald-100 leading-tight">
                    Dhan Support
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Right Live Trading Devices */}
            <div className="lg:col-span-6">
              <HeroDeviceMockup />
            </div>
          </div>
        </div>
      </section>

      {/* BROKER SUPPORT BAR (Floating overlap strip) */}
      <section className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={24}>
          <div className="max-w-5xl mx-auto rounded-2xl bg-white border border-emerald-900/10 shadow-[0_14px_40px_rgba(4,57,26,0.1)] px-5 py-4 sm:px-8 sm:py-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-slate-800">
              <Link2 className="w-5 h-5 text-emerald-600" />
              Broker Support
            </div>

            <div className="flex items-center gap-3">
              <DhanBadge size="md" />
              <span className="text-2xl font-extrabold tracking-tight text-emerald-700">dhan</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5 text-xs sm:text-sm font-semibold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Integrated with Dhan
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* HOW IT WORKS — 4 STEPS */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.2em] uppercase text-emerald-700">
              <span className="w-6 h-0.5 bg-emerald-500 rounded-full" />
              SIMPLE &amp; POWERFUL
              <span className="w-6 h-0.5 bg-emerald-500 rounded-full" />
            </div>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-slate-900">
              How It Works?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Get started in just a few steps and let automation handle your trades.
            </p>
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 relative">
            {STEPS.map((step, idx) => (
              <StaggerItem key={step.num}>
                <motion.div
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="relative h-full rounded-2xl bg-white border border-emerald-900/10 p-6 text-center shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
                    {step.isDhan ? (
                      <DhanBadge size="md" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{step.num}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.desc}</p>

                  {idx < STEPS.length - 1 && (
                    <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white border border-emerald-200 shadow-sm items-center justify-center text-emerald-600">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* WHY LORVEN — COMPLETE ALGO TRADING PLATFORM + 3D BULL */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-[#eef8f1] to-[#f6faf7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 3D Bull Showcase with Scroll Parallax */}
            <div className="lg:col-span-5">
              <ParallaxSection offset={24}>
                <ScrollReveal direction="scale">
                  <div className="relative rounded-3xl hero-emerald-bg p-6 sm:p-8 shadow-2xl shadow-emerald-950/20 border border-emerald-500/20 overflow-hidden">
                    <AnimatedCandlesticks className="absolute inset-x-0 bottom-0 w-full opacity-35" />
                    <EmeraldBullVisual className="relative z-10 w-full h-64 sm:h-80" />
                  </div>
                </ScrollReveal>
              </ParallaxSection>
            </div>

            {/* Right Features Grid */}
            <div className="lg:col-span-7">
              <ScrollReveal>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                  WHY LORVEN?
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                  A Complete <span className="text-emerald-700">Algo Trading</span> Platform
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl">
                  Everything you need to trade automatically, manage risk and track performance —
                  all in one place.
                </p>
              </ScrollReveal>

              <StaggerGrid className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {FEATURES.map((feat) => (
                  <StaggerItem key={feat.title}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="h-full rounded-2xl bg-white/95 border border-emerald-900/10 p-4 shadow-card hover:shadow-card-hover transition-all"
                    >
                      <div className="mb-3">
                        {feat.isDhan ? (
                          <DhanBadge size="sm" />
                        ) : (
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <feat.icon className="w-5 h-5" />
                          </div>
                        )}
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{feat.title}</h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-6xl mx-auto rounded-2xl bg-white border border-emerald-900/10 shadow-card p-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-emerald-900/10">
            <div className="flex items-center justify-center gap-4 py-3 sm:py-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">
                  <AnimatedCounter target={600} suffix="+" />
                </div>
                <div className="text-xs font-medium text-slate-500">Active Subscribers</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 py-3 sm:py-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900">24/7</div>
                <div className="text-xs font-medium text-slate-500">Automated Trading</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 py-3 sm:py-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-slate-900">Secure &amp; Compliant</div>
                <div className="text-xs font-medium text-slate-500">Official OAuth Platform</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="scale">
          <div className="max-w-6xl mx-auto rounded-3xl dark-banner-bg text-white p-7 sm:p-10 shadow-2xl border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Ready to Automate Your Trading?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-emerald-100/80 max-w-xl">
                Join Lorven Algo Trading today and experience disciplined, data-driven trading with{' '}
                <span className="text-emerald-400 font-bold">Dhan.</span>
              </p>
            </div>
            <Link
              to="/dashboard"
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 hover:from-emerald-300 hover:to-green-300 px-7 py-3.5 text-sm sm:text-base font-bold text-[#042411] shadow-lg shadow-emerald-500/30 transition-transform hover:-translate-y-0.5"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
