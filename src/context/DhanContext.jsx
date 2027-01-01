import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const DhanContext = createContext(null);

export function DhanProvider({ children }) {
  const [status, setStatus] = useState({
    configured: false,
    maskedApiKey: '',
    connected: false,
    dhanClientId: '',
    dhanClientName: '',
    expiryTime: '',
  });
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSummary = useCallback(async () => {
    try {
      const res = await fetch('/api/dhan/account-summary');
      if (res.ok) {
        const data = await res.json();
        setSummary(data);
        return data;
      }
    } catch {
      // ignore if offline
    }
    return null;
  }, []);

  const refreshStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/dhan/status');
      if (res.ok) {
        const data = await res.json();
        setStatus(data);
        if (data.connected) {
          await fetchSummary();
        } else {
          setSummary(null);
        }
        return data;
      }
    } catch {
      // ignore if static build without dev proxy
    } finally {
      setLoading(false);
    }
    return null;
  }, [fetchSummary]);

  const disconnect = useCallback(async () => {
    setLoading(true);
    try {
      await fetch('/api/dhan/disconnect', { method: 'POST' });
    } catch {
      // ignore
    } finally {
      setSummary(null);
      setStatus((prev) => ({
        ...prev,
        connected: false,
        dhanClientId: '',
        dhanClientName: '',
        expiryTime: '',
      }));
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  // Derived live metrics from DhanHQ v2 responses
  const availableBalance =
    summary?.funds?.availabelBalance ?? summary?.funds?.availableBalance ?? null;

  const livePnl = Array.isArray(summary?.positions)
    ? summary.positions.reduce(
        (acc, pos) => acc + Number(pos.realizedProfit || 0) + Number(pos.unrealizedProfit || 0),
        0
      )
    : null;

  return (
    <DhanContext.Provider
      value={{
        status,
        summary,
        loading,
        availableBalance,
        livePnl,
        refreshStatus,
        fetchSummary,
        disconnect,
      }}
    >
      {children}
    </DhanContext.Provider>
  );
}

export function useDhan() {
  const ctx = useContext(DhanContext);
  if (!ctx) {
    throw new Error('useDhan must be used inside DhanProvider');
  }
  return ctx;
}
