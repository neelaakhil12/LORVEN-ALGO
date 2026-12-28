import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Download,
  RotateCcw,
  Search,
  Wallet,
  XCircle,
} from 'lucide-react';
import { PAYMENTS_DATA } from '../../data/mockData';

export function PaymentHistoryPage() {
  const [tab, setTab] = useState('All');
  const [methodFilter, setMethodFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [downloaded, setDownloaded] = useState(null);

  const filtered = PAYMENTS_DATA.filter((p) => {
    const matchTab = tab === 'All' || p.category === tab;
    const matchMethod = methodFilter === 'All' || p.method === methodFilter;
    const matchSearch =
      !search.trim() ||
      p.orderId.toLowerCase().includes(search.toLowerCase()) ||
      p.txnId.toLowerCase().includes(search.toLowerCase()) ||
      p.title.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchMethod && matchSearch;
  });

  const triggerInvoice = (id) => {
    setDownloaded(id);
    setTimeout(() => setDownloaded(null), 2000);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Payment History</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            View all your payments, invoices and subscription transactions.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-700/35 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-50"
        >
          <Download className="w-4 h-4" /> Download Invoices
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: 'Total Payments', val: '₹14,997', icon: Wallet, bg: 'bg-emerald-50 text-emerald-700' },
          { label: 'Successful', val: '₹14,997', icon: CheckCircle2, bg: 'bg-green-50 text-green-700' },
          { label: 'Failed', val: '₹0', icon: XCircle, bg: 'bg-rose-50 text-rose-600' },
          { label: 'Refunded', val: '₹0', icon: RotateCcw, bg: 'bg-violet-50 text-violet-700' },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3.5 min-w-0"
          >
            <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 ${k.bg}`}>
              <k.icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] sm:text-xs font-semibold text-slate-500 truncate">{k.label}</div>
              <div className="text-base sm:text-xl font-extrabold text-slate-900 truncate">{k.val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter + Table */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {['All', 'Subscription', 'Add Credits', 'Others'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  tab === t
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-[#f6faf7] text-slate-600 hover:text-emerald-700'
                }`}
              >
                {t === 'All' ? 'All Transactions (5)' : t}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order ID, Txn ID or Plan..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f6faf7] border border-emerald-900/10 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Date Range + Method Filter Row (matches images 35 & 36) */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-[#f6faf7] px-3.5 py-1.5 text-xs font-bold text-slate-700">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              Jan 01, 2026 – Jan 27, 2027
            </div>
            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="rounded-full border border-emerald-900/15 bg-[#f6faf7] px-3.5 py-1.5 text-xs font-bold text-slate-700"
            >
              <option value="All">Payment Method: All</option>
              <option value="UPI">Payment Method: UPI</option>
              <option value="VISA">Payment Method: VISA</option>
              <option value="Mastercard">Payment Method: Mastercard</option>
              <option value="NetBanking">Payment Method: NetBanking</option>
            </select>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/35 bg-white px-4 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-50"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500 bg-[#f6faf7]">
                <th className="py-3 px-3">Order ID</th>
                <th className="py-3 px-3">Transaction ID</th>
                <th className="py-3 px-3">Description</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Method</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Date &amp; Time</th>
                <th className="py-3 px-3">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.orderId} className="hover:bg-emerald-50/35">
                  <td className="py-3.5 px-3 font-bold text-slate-900">{p.orderId}</td>
                  <td className="py-3.5 px-3 text-xs font-mono text-slate-600">{p.txnId}</td>
                  <td className="py-3.5 px-3">
                    <div className="font-bold text-slate-900">{p.title}</div>
                    <div className="text-xs text-slate-500">{p.subtitle}</div>
                  </td>
                  <td className="py-3.5 px-3 font-extrabold text-slate-900">{p.amount}</td>
                  <td className="py-3.5 px-3 font-bold text-xs text-slate-700">{p.method}</td>
                  <td className="py-3.5 px-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold">
                      <CheckCircle2 className="w-3 h-3" /> {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-xs text-slate-500">{p.date}</td>
                  <td className="py-3.5 px-3">
                    <button
                      type="button"
                      onClick={() => triggerInvoice(p.orderId)}
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-600/40 px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-700 hover:text-white transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      {downloaded === p.orderId ? 'Saved!' : 'Invoice'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {filtered.map((p) => (
            <div key={p.orderId} className="rounded-xl border border-emerald-900/10 p-4 bg-[#fbfdfb] space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-500">{p.orderId}</div>
                  <div className="text-sm font-extrabold text-slate-900 truncate">{p.title}</div>
                  <div className="text-xs text-slate-500 truncate">{p.subtitle}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-base font-extrabold text-slate-900">{p.amount}</div>
                  <span className="inline-block mt-1 rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[10px] font-bold">
                    {p.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-500">{p.date}</span>
                <button
                  type="button"
                  onClick={() => triggerInvoice(p.orderId)}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-600/40 px-3 py-1 text-xs font-bold text-emerald-700"
                >
                  <Download className="w-3 h-3" /> {downloaded === p.orderId ? 'Saved!' : 'Invoice'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-slate-100 text-xs text-slate-500">
          Showing 1 – {filtered.length} of {PAYMENTS_DATA.length} transactions
        </div>
      </div>
    </div>
  );
}
