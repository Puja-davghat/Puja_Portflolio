import React, { useEffect, useState } from 'react';
import { subscribeServerWake } from '../../services/api';
import { Loader2, Server } from 'lucide-react';

export const ServerWakeBanner = () => {
  const [isWaking, setIsWaking] = useState(false);

  useEffect(() => {
    return subscribeServerWake((status) => {
      setIsWaking(status);
    });
  }, []);

  if (!isWaking) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-40 max-w-sm p-4 rounded-xl shadow-2xl border glass-panel flex items-center gap-3 animate-fade-in"
    >
      <div className="p-2.5 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
        <Loader2 className="w-5 h-5 animate-spin" />
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center gap-1.5">
          <Server className="w-3.5 h-3.5" /> Waking up backend
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
          Render's free tier is starting up. Data will sync in a few seconds.
        </p>
      </div>
    </div>
  );
};
