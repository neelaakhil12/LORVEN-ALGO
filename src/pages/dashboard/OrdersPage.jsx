import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Eye,
  ListChecks,
  RefreshCw,
  Search,
  XCircle,
} from 'lucide-react';
import { ORDERS_DATA } from '../../data/mockData';
import { useDhan } from '../../context/DhanContext';

const STATUS_TABS = [
  { label: 'All Orders', count: 248, key: 'All' },
  { label: 'Running', count: 28, key: 'Running' },
  { label: 'Completed', count: 196, key: 'Completed' },
  { label: 'Pending', count: 10, key: 'Pending' },
  { label: 'Failed', count: 14, key: 'Failed' },
];

const STATUS_STYLE = {
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Running: 'bg-amber-50 text-amber-700 border-amber-200',
  Pending: 'bg-violet-50 text-violet-700 border-violet-200',
  Failed: 'bg-rose-50 text-rose-600 border-rose-200',
};

export function OrdersPage() {
  const { status, summary } = useDhan();
  const [statusTab, setStatusTab] = useState('All');
  const [strategyFilter, setStrategyFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [search, setSearch] = useState('');

  const liveOrders =
    status.connected && Array.isArray(summary?.orders) && summary.orders.length > 0
      ? summary.orders.map((o, idx) => ({
          id: `#${o.orderId || idx + 1}`,
          strategy: o.correlationId || 'Dhan Live',
          symbol: o.tradingSymbol || o.securityId || 'N/A',
          type: o.transactionType === 'SELL' ? 'Sell' : 'Buy',
          qty: o.quantity || 0,
          entry: o.price ? `₹${Number(o.price).toFixed(2)}` : 'Market',
          exit: '—',
          pnl: '—',
          status:
            o.orderStatus === 'TRADED'
              ? 'Completed'
              : o.orderStatus === 'PENDING' || o.orderStatus === 'TRANSIT'
              ? 'Pending'
              : o.orderStatus === 'REJECTED' || o.orderStatus === 'CANCELLED'
              ? 'Failed'
              : 'Running',
          date: o.createTime || 'Today',
        }))
      : ORDERS_DATA;

  const strategies = ['All', ...Array.from(new Set(liveOrders.map((o) => o.strategy)))];

  const filtered = liveOrders.filter((o) => {
    const matchStatus = statusTab === 'All' || o.status === statusTab;
    const matchStrategy = strategyFilter === 'All' || o.strategy === strategyFilter;
    const matchType = typeFilter === 'All' || o.type === typeFilter;
    const matchSearch =
      !search.trim() ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.strategy.toLowerCase().includes(search.toLowerCase()) ||
      o.symbol.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchStrategy && matchType && matchSearch;
  });

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Orders</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            View, track and manage your trading strategy orders.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm">
          <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
          Jan 01, 2026 – Jan 27, 2027
        </div>
      </div>

      {/* 5 Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { label: 'Total Orders', val: '248', icon: ListChecks, bg: 'bg-emerald-50 text-emerald-700' },
          { label: 'Completed', val: '196', icon: CheckCircle2, bg: 'bg-green-50 text-green-700' },
          { label: 'Running', val: '28', icon: RefreshCw, bg: 'bg-amber-50 text-amber-700' },
          { label: 'Failed', val: '14', icon: XCircle, bg: 'bg-rose-50 text-rose-600' },
          { label: 'Pending', val: '10', icon: Clock, bg: 'bg-violet-50 text-violet-700' },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3 min-w-0"
          >
            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${k.bg}`}>
              <k.icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-slate-500 truncate">{k.label}</div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900">{k.val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs + Dropdowns + Search + Export */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {STATUS_TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setStatusTab(t.key)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  statusTab === t.key
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-[#f6faf7] text-slate-600 hover:text-emerald-700'
                }`}
              >
                {t.label} ({t.count})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order ID, Strategy or Symbol..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f6faf7] border border-emerald-900/10 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Dropdown Filter Row (matches images 33 & 34) */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={strategyFilter}
              onChange={(e) => setStrategyFilter(e.target.value)}
              className="rounded-full border border-emerald-900/15 bg-[#f6faf7] px-3.5 py-1.5 text-xs font-bold text-slate-700"
            >
              {strategies.map((s) => (
                <option key={s} value={s}>
                  Strategy: {s}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-full border border-emerald-900/15 bg-[#f6faf7] px-3.5 py-1.5 text-xs font-bold text-slate-700"
            >
              <option value="All">Order Type: All</option>
              <option value="Buy">Order Type: Buy</option>
              <option value="Sell">Order Type: Sell</option>
            </select>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/35 bg-white px-4 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50"
          >
            <Download className="w-3.5 h-3.5" /> Export Orders
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500 bg-[#f6faf7]">
                <th className="py-3 px-3">Order ID</th>
                <th className="py-3 px-3">Strategy</th>
                <th className="py-3 px-3">Symbol</th>
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3">Qty</th>
                <th className="py-3 px-3">Entry</th>
                <th className="py-3 px-3">Exit</th>
                <th className="py-3 px-3">P&amp;L</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Date &amp; Time</th>
                <th className="py-3 px-3 text-center">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-emerald-50/35 transition-colors">
                  <td className="py-3.5 px-3 font-bold text-slate-900">{o.id}</td>
                  <td className="py-3.5 px-3 font-semibold text-slate-700">{o.strategy}</td>
                  <td className="py-3.5 px-3 font-bold text-slate-900">{o.symbol}</td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${
                        o.type === 'Buy'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-600'
                      }`}
                    >
                      {o.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 font-semibold">{o.qty}</td>
                  <td className="py-3.5 px-3">{o.entry}</td>
                  <td className="py-3.5 px-3">{o.exit}</td>
                  <td className="py-3.5 px-3 font-extrabold text-emerald-700">{o.pnl}</td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${STATUS_STYLE[o.status]}`}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-xs text-slate-500">{o.date}</td>
                  <td className="py-3.5 px-3 text-center">
                    <button type="button" className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-700">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards (matches image copy 34.png) */}
        <div className="md:hidden space-y-3">
          {filtered.map((o) => (
            <div key={o.id} className="rounded-xl border border-emerald-900/10 p-4 space-y-2.5 bg-[#fbfdfb]">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-slate-900">{o.id}</div>
                  <div className="text-xs text-slate-500 truncate">
                    {o.strategy} • <span className="font-bold text-slate-700">{o.symbol}</span>
                  </div>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold shrink-0 ${STATUS_STYLE[o.status]}`}
                >
                  {o.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-0.5 font-bold ${
                      o.type === 'Buy' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'
                    }`}
                  >
                    {o.type}
                  </span>
                  <span className="text-slate-600">Qty: {o.qty}</span>
                </div>
                <div className="font-extrabold text-emerald-700">{o.pnl}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Footer */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>Showing 1 – {filtered.length} of 248 orders</span>
          <div className="flex items-center gap-1.5">
            <button type="button" className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-emerald-50">
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="w-7 h-7 rounded-lg bg-emerald-700 text-white font-bold flex items-center justify-center">
              1
            </span>
            <span className="w-7 h-7 rounded-lg border border-slate-200 font-semibold flex items-center justify-center">
              2
            </span>
            <span className="w-7 h-7 rounded-lg border border-slate-200 font-semibold flex items-center justify-center">
              3
            </span>
            <button type="button" className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-emerald-50">
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
