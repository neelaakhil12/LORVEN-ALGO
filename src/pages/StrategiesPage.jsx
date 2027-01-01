import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Layers,
  Pause,
  Play,
  Settings,
  ShieldCheck,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import {
  AnimatedCandlesticks,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { EmeraldBullVisual, StrategyEngineMockup } from '../components/TradingMockups';

const SMART_STRATEGIES = [
  {
    id: 's1',
    code: 'S1',
    name: 'Time Formula Strategy With 35 Points Target',
    index: 'NIFTY',
    segment: 'Options Buying • Intraday',
    capitalPerLot: 150000,
    targetSl: '35 Pts TP / 18 Pts SL',
    winRate: '78.4%',
    drawdown: '3.8%',
    defaultStatus: 'LIVE',
    orders: 12,
    trades: 8,
    pnl: '+₹12,450',
  },
  {
    id: 's2',
    code: 'S2',
    name: 'BankNifty Opening Momentum Pro',
    index: 'BANKNIFTY',
    segment: 'Options Selling • Intraday',
    capitalPerLot: 180000,
    targetSl: '60 Pts TP / 30 Pts SL',
    winRate: '75.2%',
    drawdown: '4.4%',
    defaultStatus: 'LIVE',
    orders: 10,
    trades: 6,
    pnl: '+₹18,200',
  },
  {
    id: 's3',
    code: 'S3',
    name: 'Time Formula 1:2 Strategy with 35 TP',
    index: 'NIFTY',
    segment: 'Options Buying • Intraday',
    capitalPerLot: 120000,
    targetSl: '35 Pts TP / 17.5 Pts SL',
    winRate: '74.1%',
    drawdown: '4.1%',
    defaultStatus: 'PAUSED',
    orders: 0,
    trades: 0,
    pnl: '+₹0.00',
  },
  {
    id: 's4',
    code: 'S4',
    name: 'FinNifty Expiry Straddle Guard',
    index: 'FINNIFTY',
    segment: 'Options Selling • Hedged',
    capitalPerLot: 150000,
    targetSl: 'MTM Guard ±₹4,500',
    winRate: '81.6%',
    drawdown: '2.9%',
    defaultStatus: 'LIVE',
    orders: 8,
    trades: 4,
    pnl: '+₹6,840',
  },
  {
    id: 's5',
    code: 'S5',
    name: 'Sensex Weekly Breakout Engine',
    index: 'SENSEX',
    segment: 'Options Buying • Intraday',
    capitalPerLot: 100000,
    targetSl: '80 Pts TP / 40 Pts SL',
    winRate: '73.5%',
    drawdown: '4.9%',
    defaultStatus: 'PAUSED',
    orders: 0,
    trades: 0,
    pnl: '+₹0.00',
  },
  {
    id: 's6',
    code: 'S6',
    name: 'Midcap Nifty Delta Neutral Iron Fly',
    index: 'MIDCPNIFTY',
    segment: 'Options Selling • Non-Directional',
    capitalPerLot: 125000,
    targetSl: 'MTM Guard ±₹3,500',
    winRate: '80.2%',
    drawdown: '3.1%',
    defaultStatus: 'LIVE',
    orders: 6,
    trades: 4,
    pnl: '+₹5,120',
  },
];

const INDEX_FILTERS = ['All', 'NIFTY', 'BANKNIFTY', 'FINNIFTY', 'SENSEX', 'MIDCPNIFTY'];

export function StrategiesPage() {
  const [selectedIndex, setSelectedIndex] = useState('All');
  const [statuses, setStatuses] = useState(() =>
    Object.fromEntries(SMART_STRATEGIES.map((s) => [s.id, s.defaultStatus]))
  );
  const [lots, setLots] = useState(() =>
    Object.fromEntries(SMART_STRATEGIES.map((s) => [s.id, 1]))
  );
  const [configStrat, setConfigStrat] = useState(null);
  const [mtmProfit, setMtmProfit] = useState('5000');
  const [mtmLoss, setMtmLoss] = useState('2500');

  const visibleStrategies =
    selectedIndex === 'All'
      ? SMART_STRATEGIES
      : SMART_STRATEGIES.filter((s) => s.index === selectedIndex);

  const toggleStatus = (id) => {
    setStatuses((prev) => ({
      ...prev,
      [id]: prev[id] === 'LIVE' ? 'PAUSED' : 'LIVE',
    }));
  };

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative hero-emerald-bg text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 trading-grid opacity-35 pointer-events-none" />
        <AnimatedCandlesticks className="absolute right-0 top-6 w-96 opacity-40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3.5 py-1 text-xs font-bold text-emerald-300"
            >
              <Layers className="w-3.5 h-3.5" /> Portfolio Execution Strategies
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight"
            >
              Ready-to-Deploy <span className="text-emerald-400">Live Algo Strategies</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-4 text-sm sm:text-base text-emerald-100/80 max-w-lg leading-relaxed"
            >
              Deploy automated NIFTY, BANKNIFTY, FINNIFTY &amp; SENSEX strategies with one click —
              configure lots, capital per lot, and MTM Guard directly with{' '}
              <span className="text-emerald-400 font-bold">Dhan.</span>
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-7 flex flex-wrap gap-3.5"
            >
              <Link
                to="/dashboard/connect-broker"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-400 px-6 py-3 text-sm font-bold text-[#042411] shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 transition-transform"
              >
                Connect Dhan &amp; Deploy <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                How It Works
              </Link>
            </motion.div>

            <div className="mt-8 pt-5 border-t border-emerald-500/20 flex flex-wrap gap-6 text-xs font-semibold text-emerald-100">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1-Click Deploy &amp; Pause
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> MTM Guard Protection
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" /> Lots &amp; Capital Control
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <StrategyEngineMockup />
          </div>
        </div>
      </section>

      {/* DEPLOYABLE STRATEGIES MARKETPLACE (Smart3Algo style) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              — PORTFOLIO EXECUTION —
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Explore Our Live Strategies
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Select your index, adjust lot multiplier, configure MTM Guard and deploy live with
              Dhan.
            </p>
          </ScrollReveal>

          {/* Index Filter Pills (NIFTY / BANKNIFTY / FINNIFTY / SENSEX / MIDCPNIFTY) */}
          <div className="mt-7 flex items-center justify-center flex-wrap gap-2">
            {INDEX_FILTERS.map((idxName) => (
              <button
                key={idxName}
                type="button"
                onClick={() => setSelectedIndex(idxName)}
                className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                  selectedIndex === idxName
                    ? 'bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-white border border-emerald-900/10 text-slate-700 hover:border-emerald-400 hover:text-emerald-700'
                }`}
              >
                {idxName}
              </button>
            ))}
          </div>

          {/* Strategy Cards */}
          <StaggerGrid className="mt-9 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {visibleStrategies.map((strategy) => {
              const isLive = statuses[strategy.id] === 'LIVE';
              const lotCount = lots[strategy.id] || 1;
              const capitalRequired = strategy.capitalPerLot * lotCount;

              return (
                <StaggerItem key={strategy.id}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="h-full rounded-2xl bg-white border border-emerald-900/10 p-5 sm:p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between gap-4"
                  >
                    {/* Header: Code Badge + Title + Status Pill */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl font-extrabold text-sm flex items-center justify-center shrink-0 text-white shadow-sm ${
                            isLive ? 'bg-emerald-700' : 'bg-slate-500'
                          }`}
                        >
                          {strategy.code}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                            {strategy.name}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="rounded-md bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5">
                              {strategy.index}
                            </span>
                            <span>{strategy.segment}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleStatus(strategy.id)}
                        className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold border transition-colors ${
                          isLive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isLive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                          }`}
                        />
                        {isLive ? 'LIVE' : 'PAUSED'}
                      </button>
                    </div>

                    {/* Telemetry Line (Smart3Algo style: O · T · Lots · Pos · PnL) */}
                    <div className="rounded-xl bg-[#f6faf7] border border-emerald-900/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-600">
                        O: <strong className="text-slate-900">{strategy.orders}</strong> · T:{' '}
                        <strong className="text-slate-900">{strategy.trades}</strong> ·{' '}
                        <strong className="text-emerald-700">{lotCount}.0x</strong> · Pos:{' '}
                        <strong className="text-slate-900">{isLive ? 1 : 0}</strong>
                      </span>
                      <span className="font-extrabold text-emerald-700">
                        PnL: {isLive ? strategy.pnl : '+₹0.00'}
                      </span>
                    </div>

                    {/* Metrics Grid: Capital/Lot, Target/SL, Win Rate */}
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-2.5">
                        <div className="text-[10px] font-semibold text-slate-500 flex items-center justify-center gap-1">
                          <Wallet className="w-3 h-3 text-emerald-600" /> Capital Needed
                        </div>
                        <div className="text-xs sm:text-sm font-extrabold text-emerald-800 mt-0.5">
                          ₹{(capitalRequired / 100000).toFixed(2)}L
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-2.5">
                        <div className="text-[10px] font-semibold text-slate-500">Target / SL</div>
                        <div className="text-[11px] sm:text-xs font-extrabold text-slate-900 mt-0.5 truncate">
                          {strategy.targetSl}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-2.5">
                        <div className="text-[10px] font-semibold text-slate-500">Win Rate</div>
                        <div className="text-xs sm:text-sm font-extrabold text-emerald-700 mt-0.5">
                          {strategy.winRate}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Controls: Lots Selector + Configure + Deploy/Pause */}
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-600 mr-1">Lots:</span>
                        {[1, 2, 3, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setLots((prev) => ({ ...prev, [strategy.id]: n }))}
                            className={`w-7 h-7 rounded-lg text-xs font-extrabold transition-colors ${
                              lotCount === n
                                ? 'bg-emerald-700 text-white'
                                : 'bg-[#f6faf7] text-slate-700 border border-emerald-900/10 hover:bg-emerald-50'
                            }`}
                          >
                            {n}x
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfigStrat(strategy)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/35 px-3.5 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50"
                        >
                          <Settings className="w-3.5 h-3.5" /> Configure
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleStatus(strategy.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white shadow-sm transition-colors ${
                            isLive
                              ? 'bg-amber-600 hover:bg-amber-700'
                              : 'bg-emerald-700 hover:bg-emerald-800'
                          }`}
                        >
                          {isLive ? (
                            <>
                              <Pause className="w-3.5 h-3.5" /> Pause
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5" /> Deploy
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* STRATEGY ADVANTAGE DARK BANNER */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12">
        <ScrollReveal direction="scale">
          <div className="max-w-7xl mx-auto rounded-3xl dark-banner-bg text-white p-7 sm:p-10 border border-emerald-500/20 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <EmeraldBullVisual className="w-full h-48 sm:h-56 mx-auto" />
            </div>
            <div className="lg:col-span-4">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                STRATEGY ADVANTAGE
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight">
                Trade with Discipline and Automation
              </h2>
            </div>
            <div className="lg:col-span-4 space-y-3">
              {[
                'Pre-defined entry and exit rules',
                'Built-in MTM Guard risk protection',
                'Flexible lot multiplier & capital control',
                'Seamless execution via DhanHQ v2',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5 text-sm font-medium text-emerald-50">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* BOTTOM HIGHLIGHTS STRIP */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <ScrollReveal>
          <div className="max-w-7xl mx-auto rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Index Options Strategies', icon: BarChart3 },
              { label: 'MTM Guard Protected', icon: ShieldCheck },
              { label: '1-Click Live Execution', icon: Zap },
              { label: 'Real-Time Monitoring', icon: Clock },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-center gap-2.5 py-2">
                <item.icon className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800">{item.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* CONFIGURE TOOLS MODAL (Lots · Capital · MTM Guard — Smart3Algo style) */}
      <AnimatePresence>
        {configStrat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfigStrat(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full rounded-3xl bg-white p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-md bg-emerald-700 text-white px-2 py-0.5 text-xs font-extrabold">
                    {configStrat.code} • {configStrat.index}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                    Configure {configStrat.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setConfigStrat(null)}
                  className="p-1.5 rounded-full hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Lot Multiplier (Capital / Lot: ₹{configStrat.capitalPerLot.toLocaleString('en-IN')})
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setLots((prev) => ({ ...prev, [configStrat.id]: n }))}
                        className={`py-2 rounded-xl text-xs font-extrabold border ${
                          (lots[configStrat.id] || 1) === n
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-[#f6faf7] text-slate-700 border-slate-200'
                        }`}
                      >
                        {n} Lot{n > 1 ? 's' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      MTM Max Profit (₹)
                    </label>
                    <input
                      type="number"
                      value={mtmProfit}
                      onChange={(e) => setMtmProfit(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      MTM Max Loss (₹)
                    </label>
                    <input
                      type="number"
                      value={mtmLoss}
                      onChange={(e) => setMtmLoss(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold text-rose-600"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStatuses((prev) => ({ ...prev, [configStrat.id]: 'LIVE' }));
                  setConfigStrat(null);
                }}
                className="w-full rounded-full bg-emerald-700 hover:bg-emerald-800 py-3 text-sm font-bold text-white shadow-lg"
              >
                Save &amp; Activate Strategy
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
