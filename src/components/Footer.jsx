import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  FileText,
  Instagram,
  Link2,
  Linkedin,
  MapPin,
  Share2,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { AnimatedCandlesticks, ScrollReveal } from './MotionPrimitives';

export function Footer() {
  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Strategies', path: '/strategies' },
    { label: 'Broker (Dhan)', path: '/dashboard/connect-broker' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Resources', path: '/resources/blogs' },
    { label: 'Contact Us', path: '/dashboard/support' },
  ];

  return (
    <footer className="relative overflow-hidden hero-emerald-bg text-white border-t border-emerald-500/20">
      {/* Subtle decorative candlesticks */}
      <AnimatedCandlesticks className="absolute right-0 bottom-10 w-80 opacity-40" />

      {/* Emerald glow wave */}
      <div className="pointer-events-none absolute inset-x-0 bottom-14 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
            {/* Column 1: Brand + Address */}
            <div className="md:col-span-5 md:border-r md:border-emerald-500/15 md:pr-8">
              <Link to="/" className="inline-block">
                <BrandLogo dark />
              </Link>
              <p className="mt-4 text-sm sm:text-base text-emerald-100/80 leading-relaxed max-w-sm">
                A technology-driven platform for automated and disciplined trading with{' '}
                <span className="text-emerald-400 font-semibold">Dhan.</span>
              </p>

              <div className="mt-6 rounded-2xl bg-[#052312]/80 border border-emerald-400/20 p-4 flex items-start gap-3 max-w-sm">
                <div className="w-9 h-9 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Our Address</div>
                  <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed mt-1">
                    H. No. 2-24-13, 3rd Floor, Madhapur, Hyderabad, Telangana – 500081, India.
                  </p>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-4 md:border-r md:border-emerald-500/15 md:px-6">
              <div className="flex items-center gap-2 text-lg font-bold text-white mb-4">
                <Link2 className="w-5 h-5 text-emerald-400 md:hidden" />
                Quick Links
              </div>
              <ul className="divide-y divide-emerald-500/10 md:divide-y-0 md:space-y-2.5">
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="group flex items-center justify-between md:justify-start md:gap-2 py-2.5 md:py-0 text-sm text-emerald-100/80 hover:text-emerald-300 transition-colors"
                    >
                      <ChevronRight className="hidden md:block w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
                      <span>{item.label}</span>
                      <ChevronRight className="md:hidden w-4 h-4 text-emerald-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Follow Us */}
            <div className="md:col-span-3 md:pl-4">
              <div className="flex items-center gap-2 text-lg font-bold text-white mb-4">
                <Share2 className="w-5 h-5 text-emerald-400 md:hidden" />
                Follow Us
              </div>
              <div className="flex items-center gap-3">
                {[
                  { label: 'Instagram', icon: Instagram },
                  { label: 'YouTube', icon: Youtube },
                  { label: 'LinkedIn', icon: Linkedin },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#social"
                    onClick={(e) => e.preventDefault()}
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl border border-emerald-400/30 bg-emerald-950/60 hover:bg-emerald-500/20 hover:border-emerald-400 flex items-center justify-center text-white transition-all hover:-translate-y-1"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
                <a
                  href="#x"
                  onClick={(e) => e.preventDefault()}
                  aria-label="X"
                  className="w-11 h-11 rounded-xl border border-emerald-400/30 bg-emerald-950/60 hover:bg-emerald-500/20 hover:border-emerald-400 flex items-center justify-center text-white font-bold text-lg transition-all hover:-translate-y-1"
                >
                  𝕏
                </a>
              </div>

              <div className="mt-6">
                <Link
                  to="/admin-login"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300/75 hover:text-emerald-300 transition-colors"
                >
                  Admin Portal Access →
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-emerald-500/20 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-emerald-100/70">
          <div>© 2026 Lorven Algo Trading. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <Link
              to="/resources/faqs"
              className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              Terms &amp; Conditions
            </Link>
            <span className="text-emerald-500/40">|</span>
            <Link
              to="/resources/faqs"
              className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
