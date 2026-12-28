import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Home,
  LayoutDashboard,
  MoreHorizontal,
  Play,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { BrandLogo, DhanBadge } from './BrandLogo';

/**
 * Hero Laptop + Mobile Live Trading preview (Home Page).
 */
export function HeroDeviceMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] pt-2 pb-4">
      {/* Ambient glow behind devices */}
      <div className="absolute -inset-6 bg-emerald-500/20 blur-3xl rounded-full pointer-events-none" />

      {/* Laptop Mockup (Desktop & Tablet) */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotateY: -6 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:block relative rounded-2xl border border-emerald-400/25 bg-[#04190d]/95 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl mr-14"
      >
        {/* Top webcam bar */}
        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-emerald-500/15">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/25" />
          </div>
          <span className="text-[10px] font-medium text-emerald-300/70 tracking-wider uppercase">
            Lorven Live Terminal
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Active
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3">
          {/* Mini sidebar */}
          <div className="col-span-4 rounded-xl bg-[#021108] p-2.5 border border-emerald-500/10 space-y-1.5">
            <BrandLogo dark compact className="mb-2 scale-90 origin-left" />
            {[
              { label: 'Dashboard', icon: LayoutDashboard, active: true },
              { label: 'Strategies', icon: Activity },
              { label: 'Trading', icon: TrendingUp },
              { label: 'Orders', icon: ClipboardList },
              { label: 'Reports', icon: BarChart3 },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium ${
                  item.active
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/25'
                    : 'text-emerald-100/55'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
              </div>
            ))}
          </div>

          {/* Live P&L + Candlestick chart */}
          <div className="col-span-8 rounded-xl bg-gradient-to-br from-[#062313] to-[#03130a] p-3 border border-emerald-500/15">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-white">Live Trading</span>
              <span className="text-[10px] text-emerald-300/80">Dhan Connected</span>
            </div>
            <div className="text-[11px] text-emerald-200/60 mt-1">Today&apos;s P&amp;L</div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-emerald-400">+₹18,420</span>
              <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                ↑ 2.86%
              </span>
            </div>

            {/* Animated SVG candlestick sparkline */}
            <svg viewBox="0 0 240 92" className="w-full h-24 mt-2 overflow-visible">
              <defs>
                <linearGradient id="areaGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4ade80" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 4 76 Q 32 62 56 68 T 106 46 T 156 50 T 204 22 T 236 14 L 236 90 L 4 90 Z"
                fill="url(#areaGreen)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              />
              <motion.path
                d="M 4 76 Q 32 62 56 68 T 106 46 T 156 50 T 204 22 T 236 14"
                fill="none"
                stroke="#4ade80"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
              />
              {[22, 48, 74, 100, 126, 152, 178, 204, 226].map((x, idx) => {
                const h = [18, 26, 16, 30, 22, 28, 36, 32, 40][idx];
                const y = 76 - h - idx * 3;
                return (
                  <motion.rect
                    key={x}
                    x={x}
                    y={y}
                    width="6"
                    height={h}
                    rx="1.5"
                    fill="#22c55e"
                    fillOpacity="0.65"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.15 * idx, duration: 0.4 }}
                    style={{ originY: '100%' }}
                  />
                );
              })}
            </svg>
          </div>
        </div>
        {/* Laptop base */}
        <div className="mx-auto mt-2.5 h-2 w-2/3 rounded-b-xl bg-gradient-to-r from-emerald-950 via-emerald-700/40 to-emerald-950" />
      </motion.div>

      {/* Floating Phone Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.7, delay: 0.25 },
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="sm:absolute sm:right-0 sm:-bottom-2 mx-auto w-[220px] sm:w-[196px] rounded-[28px] border-2 border-emerald-400/35 bg-[#03160b] p-3.5 shadow-2xl shadow-black/75"
      >
        <div className="w-12 h-1.5 bg-emerald-900 rounded-full mx-auto mb-3" />
        <div className="flex items-center justify-between mb-3">
          <BrandLogo dark compact className="scale-[0.78] origin-left" />
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>

        <div className="rounded-xl bg-[#072916] border border-emerald-400/20 p-2.5 mb-2.5 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-emerald-200/70">Trading Status</div>
            <div className="text-xs font-bold text-emerald-300">Active</div>
          </div>
          <div className="w-9 h-5 rounded-full bg-emerald-500 p-0.5 flex justify-end items-center shadow-inner">
            <span className="w-4 h-4 rounded-full bg-white shadow" />
          </div>
        </div>

        <div className="rounded-xl bg-[#052011] border border-emerald-500/15 p-2.5">
          <div className="text-[10px] text-emerald-200/65">Today&apos;s P&amp;L</div>
          <div className="text-lg font-extrabold text-emerald-400 leading-tight mt-0.5">+₹18,420</div>
          <div className="text-[10px] font-semibold text-emerald-300">↑ 2.86%</div>
          <div className="mt-2 flex items-end gap-1.5 h-12">
            {[35, 52, 44, 65, 58, 78, 70, 95].map((pct, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                className="flex-1 rounded-t bg-gradient-to-t from-emerald-700 to-emerald-400"
              />
            ))}
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-emerald-500/15 grid grid-cols-4 gap-1 text-[9px] text-emerald-200/65 text-center">
          <div className="flex flex-col items-center text-emerald-400">
            <Home className="w-3 h-3 mb-0.5" />
            Home
          </div>
          <div className="flex flex-col items-center">
            <ClipboardList className="w-3 h-3 mb-0.5" />
            Orders
          </div>
          <div className="flex flex-col items-center">
            <TrendingUp className="w-3 h-3 mb-0.5" />
            P&amp;L
          </div>
          <div className="flex flex-col items-center">
            <MoreHorizontal className="w-3 h-3 mb-0.5" />
            More
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Strategy Engine Laptop Mockup (Strategies Page).
 */
export function StrategyEngineMockup() {
  const rules = [
    'Entry Rules',
    'Exit Rules',
    'Risk Management',
    'Auto Execution',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="relative mx-auto w-full max-w-[500px] rounded-2xl border border-emerald-400/25 bg-[#041a0d]/95 p-4 shadow-2xl shadow-black/60"
    >
      <div className="flex items-center justify-between border-b border-emerald-500/15 pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
            <Play className="w-4 h-4 fill-emerald-400 ml-0.5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">Strategy Engine</div>
            <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Running
            </div>
          </div>
        </div>
        <DhanBadge size="sm" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        <div className="rounded-xl bg-[#021209] p-3 border border-emerald-500/15">
          <div className="flex items-end gap-2 h-28 justify-between px-1">
            {[38, 60, 48, 72, 42, 84, 65, 94].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.1 * i, duration: 0.55 }}
                className={`w-3 rounded-sm ${
                  i === 2 || i === 4
                    ? 'bg-gradient-to-t from-red-600/80 to-rose-400'
                    : 'bg-gradient-to-t from-emerald-700 to-emerald-400'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {rules.map((rule, i) => (
            <motion.div
              key={rule}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.1 }}
              className="flex items-center justify-between rounded-xl bg-[#072614] border border-emerald-400/20 px-3 py-2 text-xs font-semibold text-white"
            >
              <span className="flex items-center gap-2">
                {i % 2 === 0 ? (
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                )}
                {rule}
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Reusable Emerald Bull Visual that blends cleanly on dark or light sections.
 */
export function EmeraldBullVisual({ className = '', flip = false }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative select-none ${className}`}
    >
      <img
        src="/images/emerald-bull.jpg"
        alt="Lorven 3D Emerald Bull"
        className={`w-full h-full object-contain mix-blend-lighten rounded-2xl ${flip ? '-scale-x-100' : ''}`}
      />
    </motion.div>
  );
}
