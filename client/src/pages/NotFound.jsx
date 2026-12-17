import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface-light dark:bg-surface-dark text-slate-900 dark:text-white">
      <div className="max-w-md w-full glass-card rounded-3xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center font-heading font-extrabold text-2xl">
          404
        </div>
        <div className="space-y-2">
          <h1 className="font-heading font-bold text-2xl">Page Not Found</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            The page you are looking for doesn't exist or has moved.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white shadow-md transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </div>
  );
};
