import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clock,
  Headphones,
  HelpCircle,
  MessageSquare,
  Plus,
  Send,
  Ticket,
  X,
} from 'lucide-react';
import { INITIAL_TICKETS } from '../../data/mockData';

const STATUS_BADGE = {
  Open: 'bg-blue-50 text-blue-700 border-blue-200',
  'In Progress': 'bg-amber-50 text-amber-700 border-amber-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Closed: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function SupportPage() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [activeTab, setActiveTab] = useState('My Tickets');
  const [modalOpen, setModalOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Broker');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'agent', text: 'Hi! 👋 How can we help you today?', time: '10:24 AM' },
    { from: 'user', text: "I'm unable to connect my Dhan broker account. Please assist.", time: '10:26 AM' },
    { from: 'agent', text: 'Sure! Let me guide you with the steps to connect your Dhan account.', time: '10:27 AM' },
  ]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setMessages((prev) => [...prev, { from: 'user', text, time: 'Just now' }]);
    setChatInput('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: 'agent',
          text: 'Thanks for reaching out! Our support specialist is reviewing your request right now.',
          time: 'Just now',
        },
      ]);
    }, 800);
  };

  const createTicket = (e) => {
    e.preventDefault();
    if (!subject.trim()) return;
    const nextId = `#SUP${1088 + tickets.length}`;
    setTickets((prev) => [
      { id: nextId, subject: subject.trim(), category, status: 'Open', updated: 'Just now' },
      ...prev,
    ]);
    setSubject('');
    setModalOpen(false);
  };

  const shownTickets =
    activeTab === 'Ticket History'
      ? tickets.filter((t) => ['Resolved', 'Closed'].includes(t.status))
      : tickets;

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Support</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Get help, raise a ticket or chat with our support team.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-2xl sm:rounded-full bg-white border border-emerald-900/10 px-3.5 py-2 text-[11px] sm:text-xs font-bold text-slate-700 shadow-sm max-w-full">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span>Support available • Mon–Sun, 9:00 AM – 9:00 PM (IST)</span>
        </div>
      </div>

      {/* Dark Hero Banner */}
      <div className="rounded-2xl hero-emerald-bg text-white p-5 sm:p-6 flex items-center justify-between gap-4 border border-emerald-500/20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              How Can We <span className="text-emerald-400">Help You?</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
              Raise a support ticket or chat with our team for quick assistance.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Quick Action Row (matches image copy 38.png) */}
      <div className="grid grid-cols-2 gap-3 xl:hidden">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="rounded-full bg-emerald-50 border border-emerald-700/35 py-2.5 px-3 text-xs sm:text-sm font-bold text-emerald-800 inline-flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Raise New Ticket
        </button>
        <a
          href="#live-chat"
          className="rounded-full bg-white border border-emerald-900/15 py-2.5 px-3 text-xs sm:text-sm font-bold text-slate-800 inline-flex items-center justify-center gap-1.5"
        >
          <MessageSquare className="w-4 h-4 text-emerald-600" /> Live Chat
        </a>
      </div>

      {/* Tickets + Live Chat */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Tabs + My Tickets */}
        <div className="xl:col-span-7 rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 space-y-5">
          {/* 3 Tabs (matching images 37 & 38) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'My Tickets', label: `My Tickets (${tickets.length})`, icon: Ticket },
              { id: 'Ticket History', label: 'Ticket History', icon: Clock },
              { id: 'Help Center', label: 'Help Center (FAQ)', icon: HelpCircle },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === t.id
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-[#f6faf7] text-slate-600 hover:text-emerald-700'
                }`}
              >
                <t.icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'Help Center' ? (
            <div className="rounded-xl bg-[#f6faf7] border border-emerald-900/10 p-5 text-center space-y-3">
              <HelpCircle className="w-8 h-8 text-emerald-600 mx-auto" />
              <div className="text-base font-extrabold text-slate-900">
                Browse Frequently Asked Questions
              </div>
              <p className="text-xs text-slate-600">
                Find instant answers for Dhan OAuth, strategies, billing and risk settings.
              </p>
              <Link
                to="/resources/faqs"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-5 py-2 text-xs font-bold text-white"
              >
                Open Full FAQ Center →
              </Link>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Your Tickets ({shownTickets.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Facing an issue? Create a ticket and our team will get back to you.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-emerald-700 bg-emerald-50 hover:bg-emerald-700 hover:text-white px-4 py-2 text-xs sm:text-sm font-bold text-emerald-800 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Raise New Ticket
                </button>
              </div>

              <div className="space-y-3">
                {shownTickets.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl border border-emerald-900/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-emerald-50/30 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-slate-900">{t.id}</span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {t.category}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-slate-900 mt-1">{t.subject}</div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_BADGE[t.status]}`}
                      >
                        {t.status}
                      </span>
                      <span className="text-[11px] text-slate-500">{t.updated}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right: Live Chat */}
        <div
          id="live-chat"
          className="xl:col-span-5 rounded-2xl bg-white border border-emerald-900/10 shadow-card overflow-hidden flex flex-col"
        >
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-900">Live Chat</div>
                <div className="text-[11px] text-slate-500">Chat with our support team in real time.</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Online
            </span>
          </div>

          <div className="p-4 space-y-3 h-72 overflow-y-auto bg-[#f8fbf9]">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm ${
                    m.from === 'user'
                      ? 'bg-emerald-100 text-emerald-950 rounded-br-sm'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm'
                  }`}
                >
                  <div>{m.text}</div>
                  <div className="text-[10px] text-slate-400 mt-1 text-right">{m.time}</div>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={sendMessage} className="p-3 border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#f6faf7] border border-emerald-900/10 text-sm focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white flex items-center justify-center shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Raise Ticket Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full rounded-3xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-extrabold text-slate-900">Raise a Support Ticket</h3>
                <button type="button" onClick={() => setModalOpen(false)} className="p-1.5 rounded-full hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={createTicket} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option>Broker</option>
                    <option>Subscription</option>
                    <option>Payment</option>
                    <option>Strategy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Briefly describe your issue..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-emerald-700 hover:bg-emerald-800 py-3 text-sm font-bold text-white"
                >
                  Submit Ticket
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
