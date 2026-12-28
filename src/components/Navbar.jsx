import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronDown,
  Download,
  FileText,
  HelpCircle,
  Megaphone,
  Menu,
  PlaySquare,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { RESOURCES_MENU } from '../data/mockData';

const ICON_MAP = {
  BookOpen,
  PlaySquare,
  FileText,
  HelpCircle,
  Download,
  Megaphone,
};

export function Navbar() {
  const location = useLocation();
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileResOpen, setMobileResOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setResourcesOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Strategies', path: '/strategies' },
    { label: 'Pricing', path: '/pricing' },
  ];

  const isResourceActive = location.pathname.startsWith('/resources');

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_24px_rgba(4,57,26,0.08)] border-b border-emerald-900/5'
          : 'bg-white border-b border-emerald-900/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[68px] sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <Link to="/" className="shrink-0 focus:outline-none">
          <div className="sm:hidden">
            <BrandLogo compact />
          </div>
          <div className="hidden sm:block">
            <BrandLogo />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-1 text-[15px] font-semibold transition-colors ${
                  active ? 'text-emerald-700' : 'text-slate-700 hover:text-emerald-700'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-1 h-[2.5px] rounded-full bg-emerald-600"
                  />
                )}
              </Link>
            );
          })}

          {/* Resources Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setResourcesOpen((v) => !v)}
              className={`relative py-1 inline-flex items-center gap-1 text-[15px] font-semibold transition-colors ${
                isResourceActive || resourcesOpen
                  ? 'text-emerald-700'
                  : 'text-slate-700 hover:text-emerald-700'
              }`}
            >
              Resources
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  resourcesOpen ? 'rotate-180' : ''
                }`}
              />
              {isResourceActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-0 right-0 -bottom-1 h-[2.5px] rounded-full bg-emerald-600"
                />
              )}
            </button>

            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px]"
                >
                  <div className="rounded-2xl bg-white p-3 shadow-[0_20px_50px_rgba(4,57,26,0.16)] border border-emerald-900/10">
                    {RESOURCES_MENU.map((item) => {
                      const Icon = ICON_MAP[item.icon] || BookOpen;
                      const active = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`flex items-start gap-3.5 p-3 rounded-xl transition-colors ${
                            active ? 'bg-emerald-50' : 'hover:bg-emerald-50/70'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900">{item.title}</div>
                            <div className="text-xs text-slate-500 leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/about"
            className={`relative py-1 text-[15px] font-semibold transition-colors ${
              location.pathname === '/about'
                ? 'text-emerald-700'
                : 'text-slate-700 hover:text-emerald-700'
            }`}
          >
            About Us
            {location.pathname === '/about' && (
              <motion.span
                layoutId="nav-underline"
                className="absolute left-0 right-0 -bottom-1 h-[2.5px] rounded-full bg-emerald-600"
              />
            )}
          </Link>
        </nav>

        {/* Right Actions (Desktop + Mobile compact buttons matching mobile screenshot) */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            to="/login"
            className="px-3 sm:px-5 py-1.5 sm:py-2 rounded-full border border-emerald-700/35 text-[11px] sm:text-sm font-semibold text-emerald-900 hover:bg-emerald-50 transition-colors whitespace-nowrap"
          >
            Login
          </Link>
          <Link
            to="/dashboard"
            className="px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 text-white text-[11px] sm:text-sm font-semibold shadow-md shadow-emerald-600/20 transition-all hover:shadow-lg whitespace-nowrap"
          >
            Get Started
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-800 hover:bg-emerald-50 transition-colors shrink-0"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-t border-emerald-900/10 shadow-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                    location.pathname === item.path
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile Resources accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileResOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileResOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {mobileResOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-3 space-y-1 mt-1"
                    >
                      {RESOURCES_MENU.map((item) => {
                        const Icon = ICON_MAP[item.icon] || BookOpen;
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                          >
                            <Icon className="w-4 h-4 text-emerald-600" />
                            <span>{item.title}</span>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/about"
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                  location.pathname === '/about'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                About Us
              </Link>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between px-2">
                <Link to="/admin-login" className="text-xs font-semibold text-emerald-700 hover:underline">
                  Admin Portal →
                </Link>
                <Link to="/dashboard" className="text-xs font-semibold text-slate-500 hover:text-emerald-700">
                  Live Dashboard Demo →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
