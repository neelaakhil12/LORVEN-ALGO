import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  Link2,
  Loader2,
  Lock,
  RefreshCw,
  Settings,
  ShieldCheck,
  Star,
  Unlink,
  Wallet,
  Zap,
} from 'lucide-react';
import { DhanBadge } from '../../components/BrandLogo';
import { useDhan } from '../../context/DhanContext';

export function ConnectBrokerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    status: apiStatus,
    summary,
    refreshStatus: loadStatus,
    fetchSummary,
    disconnect: contextDisconnect,
  } = useDhan();
  const [clientId, setClientId] = useState('');
  const [consentInfo, setConsentInfo] = useState(null);
  const [tokenId, setTokenId] = useState('');
  const [directToken, setDirectToken] = useState('');
  const [authMode, setAuthMode] = useState('token');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showFlow, setShowFlow] = useState(false);

  useEffect(() => {
    loadStatus();
    const returnedToken = searchParams.get('tokenId');
    if (returnedToken) {
      setTokenId(returnedToken);
      setShowFlow(true);
      handleConsumeConsent(returnedToken);
      setSearchParams({}, { replace: true });
    }
  }, []);

  const handleGenerateConsent = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/dhan/generate-consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not generate Dhan consent.');
      } else {
        setConsentInfo(data);
      }
    } catch {
      setError('Unable to reach local Dhan proxy server. Make sure npm.cmd run dev is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleConsumeConsent = async (overrideToken) => {
    const tokenToUse = (overrideToken ?? tokenId).trim();
    if (!tokenToUse) return;
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/dhan/consume-consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tokenId: tokenToUse }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not exchange tokenId for Dhan access token.');
      } else {
        setConsentInfo(null);
        setTokenId('');
        setShowFlow(false);
        await loadStatus();
      }
    } catch {
      setError('Failed to verify tokenId with DhanHQ.');
    } finally {
      setLoading(false);
    }
  };

  const handleConnectDirectToken = async (e) => {
    e.preventDefault();
    if (!directToken.trim()) return;
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/dhan/connect-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken: directToken.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid or expired Dhan Access Token.');
      } else {
        setDirectToken('');
        setShowFlow(false);
        await loadStatus();
      }
    } catch {
      setError('Unable to reach local Dhan proxy server.');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async () => {
    setLoading(true);
    try {
      await contextDisconnect();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Connect Broker</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Link your trading account to enable automated trading with our strategies.
          </p>
        </div>

        {apiStatus.configured && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Dhan API Key Loaded ({apiStatus.maskedApiKey})
          </span>
        )}
      </div>

      {/* Dark Hero Banner */}
      <div className="rounded-2xl hero-emerald-bg text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-emerald-500/20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Link2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Connect Your <span className="text-emerald-400">Broker</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 mt-0.5">
              Integrate with DhanHQ v2 API and start automated trading in minutes.
            </p>
          </div>
        </div>
        <DhanBadge size="lg" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Supported Broker + Connection Status */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">Supported Broker</h3>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <DhanBadge size="lg" />
                <div>
                  <div className="text-lg font-extrabold text-slate-900">Dhan</div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Connect your Dhan trading account via official DhanHQ v2 OAuth Consent API.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-bold shrink-0">
                <Star className="w-3.5 h-3.5 fill-emerald-600" /> Recommended
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">Connection Status</h3>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <DhanBadge size="md" />
                <div>
                  <div className="text-base font-extrabold text-slate-900">
                    {apiStatus.dhanClientName || 'Dhan'}
                  </div>
                  <div className="text-xs text-slate-500">
                    Client ID: {apiStatus.dhanClientId || 'Not Authorized Yet'}
                  </div>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                  apiStatus.connected
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {apiStatus.connected ? 'Live Connected' : 'Awaiting OAuth Login'}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowFlow(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-700/35 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-50"
              >
                <Settings className="w-4 h-4" />
                {apiStatus.connected ? 'Refresh Session' : 'Authorize Now'}
              </button>
              <button
                type="button"
                onClick={apiStatus.connected ? handleDisconnect : () => setShowFlow(true)}
                disabled={loading}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-rose-300 py-2.5 text-xs sm:text-sm font-bold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
              >
                <Unlink className="w-4 h-4" />
                {apiStatus.connected ? 'Disconnect' : 'Start OAuth'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: How It Works + Live Dhan OAuth Consent Form */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5">
            <h3 className="text-base font-extrabold text-slate-900 mb-4">How It Works?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { step: '1. Authorize', desc: 'Enter Client ID & login on Dhan.', icon: Link2 },
                { step: '2. Grant Access', desc: 'Approve API consent & OTP.', icon: ShieldCheck },
                { step: '3. Connected', desc: '24h live token & data sync.', icon: CheckCircle2 },
              ].map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl bg-[#f4fbf6] border border-emerald-100 p-3.5 text-center"
                >
                  <div className="w-9 h-9 mx-auto rounded-full bg-emerald-700 text-white flex items-center justify-center mb-2">
                    <s.icon className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">{s.step}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{s.desc}</div>
                </div>
              ))}
            </div>

            {!showFlow && !consentInfo ? (
              <button
                type="button"
                onClick={() => setShowFlow(true)}
                className="mt-5 w-full rounded-full bg-gradient-to-r from-emerald-700 to-green-600 hover:from-emerald-800 hover:to-green-700 py-3.5 text-sm font-bold text-white shadow-lg flex items-center justify-center gap-2"
              >
                <Link2 className="w-4 h-4" />
                {apiStatus.connected ? 'Re-Authorize Dhan Account' : 'Connect Dhan Account'}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="mt-5 rounded-2xl bg-[#f6faf7] border border-emerald-200 p-4 space-y-4">
                {error && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Auth Mode Switcher: Direct 24h Access Token vs OAuth Consent */}
                <div className="inline-flex rounded-full bg-white p-1 border border-emerald-200 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('token');
                      setError('');
                    }}
                    className={`px-3.5 py-1.5 rounded-full transition-all ${
                      authMode === 'token' ? 'bg-emerald-700 text-white shadow' : 'text-slate-600'
                    }`}
                  >
                    Direct Access Token
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('oauth');
                      setError('');
                    }}
                    className={`px-3.5 py-1.5 rounded-full transition-all ${
                      authMode === 'oauth' ? 'bg-emerald-700 text-white shadow' : 'text-slate-600'
                    }`}
                  >
                    OAuth (Client ID)
                  </button>
                </div>

                {authMode === 'token' ? (
                  <form onSubmit={handleConnectDirectToken} className="space-y-2.5">
                    <label className="block text-xs font-extrabold text-slate-800">
                      Paste Your 24-Hour Dhan Access Token (JWT)
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={directToken}
                      onChange={(e) => setDirectToken(e.target.value)}
                      placeholder="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-mono focus:outline-none focus:border-emerald-700"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-xl bg-emerald-700 hover:bg-emerald-800 py-2.5 text-xs sm:text-sm font-bold text-white inline-flex items-center justify-center gap-1.5 disabled:opacity-60"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        'Connect Instantly & Fetch Live Data'
                      )}
                    </button>
                  </form>
                ) : (
                  <>
                    {/* Step 1: Enter Client ID */}
                    <form onSubmit={handleGenerateConsent} className="space-y-2.5">
                      <label className="block text-xs font-extrabold text-slate-800">
                        Step 1: Enter Your Dhan Client ID
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          required
                          value={clientId}
                          onChange={(e) => setClientId(e.target.value)}
                          placeholder="e.g. 1104038237"
                          className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
                        />
                        <button
                          type="submit"
                          disabled={loading}
                          className="rounded-xl bg-emerald-700 hover:bg-emerald-800 px-4 py-2.5 text-xs font-bold text-white inline-flex items-center justify-center gap-1.5 disabled:opacity-60 shrink-0"
                        >
                          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Generate Consent'}
                        </button>
                      </div>
                    </form>

                    {/* Step 2: Open Dhan Login & Paste tokenId */}
                    {consentInfo && (
                      <div className="pt-3 border-t border-emerald-200 space-y-3">
                        <div className="text-xs font-extrabold text-emerald-900">
                          Step 2: Complete Login on Official Dhan Portal
                        </div>
                        <a
                          href={consentInfo.loginUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 py-2.5 px-4 text-xs sm:text-sm font-bold text-white inline-flex items-center justify-center gap-2 shadow"
                        >
                          Open Dhan OAuth Login <ExternalLink className="w-4 h-4" />
                        </a>

                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-700">
                            Step 3: Paste <code>tokenId</code> from Redirect URL
                          </label>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              value={tokenId}
                              onChange={(e) => setTokenId(e.target.value)}
                              placeholder="Paste tokenId here..."
                              className="flex-1 min-w-0 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm"
                            />
                            <button
                              type="button"
                              onClick={() => handleConsumeConsent()}
                              disabled={loading || !tokenId.trim()}
                              className="rounded-xl bg-slate-900 hover:bg-slate-800 px-4 py-2 text-xs font-bold text-white disabled:opacity-50 shrink-0"
                            >
                              Verify &amp; Connect
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#f1f6fb] border border-slate-200 p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-extrabold text-slate-900">Your Data is Secure</div>
              <p className="text-xs text-slate-600 mt-0.5">
                API Key &amp; Secret stay strictly on the server (<code>.env.local</code>). We use
                Dhan&apos;s official OAuth connection — your trading password/PIN is never stored.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Live Extracted Dhan Account Data (visible once connected!) */}
      {apiStatus.connected && summary && (
        <div className="rounded-2xl bg-white border border-emerald-300 shadow-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="text-base font-extrabold text-slate-900">
                Live Extracted Data from DhanHQ v2
              </h3>
            </div>
            <button
              type="button"
              onClick={fetchSummary}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/40 px-3.5 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-50"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Sync Live Data
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Wallet className="w-4 h-4 text-emerald-700" /> Available Balance
              </div>
              <div className="text-lg font-extrabold text-emerald-800 mt-1">
                ₹{Number(summary.funds?.availabelBalance ?? summary.funds?.availableBalance ?? 0).toLocaleString('en-IN')}
              </div>
            </div>

            <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-3.5">
              <div className="text-xs font-semibold text-slate-600">Open Positions</div>
              <div className="text-lg font-extrabold text-slate-900 mt-1">
                {summary.positions?.length ?? 0}
              </div>
            </div>

            <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5">
              <div className="text-xs font-semibold text-slate-600">Demat Holdings</div>
              <div className="text-lg font-extrabold text-slate-900 mt-1">
                {summary.holdings?.length ?? 0}
              </div>
            </div>

            <div className="rounded-xl bg-violet-50/70 border border-violet-200 p-3.5">
              <div className="text-xs font-semibold text-slate-600">Today&apos;s Orders</div>
              <div className="text-lg font-extrabold text-slate-900 mt-1">
                {summary.orders?.length ?? 0}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Security Highlights */}
      <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-card p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Secure & Official OAuth', icon: Lock },
          { label: 'Enable Automated Trading', icon: Zap },
          { label: 'Real-time Execution', icon: BarChart3 },
          { label: 'Safe & Reliable Connection', icon: ShieldCheck },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
            <item.icon className="w-5 h-5 text-emerald-600 shrink-0" />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
