import React, { useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ClipboardList,
  CreditCard,
  Headphones,
  Home,
  Link2,
  LogOut,
  Receipt,
  Settings,
  User,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { EmeraldBullVisual } from './TradingMockups';
import { useDhan } from '../context/DhanContext';

const SIDEBAR_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: Home },
  { label: 'Subscription', path: '/dashboard/subscription', icon: CreditCard },
  { label: 'Connect Broker', path: '/dashboard/connect-broker', icon: Link2 },
  { label: 'Orders', path: '/dashboard/orders', icon: ClipboardList },
  { label: 'Payment History', path: '/dashboard/payments', icon: Receipt },
  { label: 'Support', path: '/dashboard/support', icon: Headphones },
  { label: 'Settings', path: '/dashboard/settings', icon: Settings },
  { label: 'Profile', path: '/dashboard/profile', icon: User },
];

const MOBILE_TABS = [
  { label: 'Dashboard', path: '/dashboard', icon: Home },
  { label: 'Subscription', path: '/dashboard/subscription', icon: CreditCard },
  { label: 'Connect Broker', path: '/dashboard/connect-broker', icon: Link2 },
  { label: 'Profile', path: '/dashboard/profile', icon: User },
];

export function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { disconnect } = useDhan();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const handleLogout = async () => {
    await disconnect();
    navigate('/login');
  };

  const isRootDashboard = location.pathname === '/dashboard';

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f4f9f6] flex flex-col lg:flex-row">
      {/* Desktop Left Dark Emerald Sidebar (matching images 28-41) */}
      <aside className="hidden lg:flex lg:w-[250px] xl:w-[268px] shrink-0 flex-col justify-between sidebar-emerald-bg text-white sticky top-0 h-screen border-r border-emerald-500/15 overflow-y-auto">
        <div className="p-5">
          <Link to="/" className="inline-block mb-6 px-2">
            <BrandLogo dark />
          </Link>

          <nav className="space-y-1">
            {SIDEBAR_ITEMS.slice(0, 5).map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-emerald-400 to-green-400 text-[#042411] shadow-lg shadow-emerald-500/25'
                      : 'text-emerald-100/80 hover:bg-emerald-500/15 hover:text-white'
                  }`}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="my-3.5 border-t border-emerald-500/15" />

            {SIDEBAR_ITEMS.slice(5).map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-emerald-400 to-green-400 text-[#042411] shadow-lg shadow-emerald-500/25'
                      : 'text-emerald-100/80 hover:bg-emerald-500/15 hover:text-white'
                  }`}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* Logout Button */}
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 transition-all mt-2"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Logout</span>
            </button>
          </nav>
        </div>

        {/* Signature Emerald Bull at bottom of sidebar */}
        <div className="px-4 pb-3 pointer-events-none">
          <EmeraldBullVisual className="w-40 h-32 mx-auto opacity-95" />
        </div>
      </aside>

      {/* Mobile Top Header Bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 px-4 h-16 flex items-center justify-between">
        {!isRootDashboard ? (
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="w-9 h-9 rounded-full hover:bg-emerald-50 flex items-center justify-center text-slate-800"
            aria-label="Back to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <Link to="/" className="text-xs font-semibold text-emerald-700">
            ← Site
          </Link>
        )}

        <Link to="/">
          <BrandLogo compact />
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="w-9 h-9 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center"
          aria-label="Logout"
          title="Logout"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
          <Outlet />
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (matching images 27, 30, 31, 34, 36, 38, 40, 42) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-emerald-900/10 px-1.5 py-2 shadow-[0_-8px_24px_rgba(4,57,26,0.06)]">
        <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
          {MOBILE_TABS.map((tab) => {
            const active =
              location.pathname === tab.path ||
              (tab.path === '/dashboard/profile' &&
                ['/dashboard/orders', '/dashboard/payments', '/dashboard/support', '/dashboard/settings'].includes(
                  location.pathname
                ));
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl text-[10px] sm:text-[11px] font-semibold transition-all min-w-0 ${
                  active
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-500 hover:text-emerald-700'
                }`}
              >
                <tab.icon className={`w-5 h-5 mb-0.5 shrink-0 ${active ? 'text-emerald-600' : ''}`} />
                <span className="truncate w-full text-center leading-tight">{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
