import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  onStart: () => void;
  language: Language;
}

export const LandingView: React.FC<Props> = ({ onStart, language }) => {
  const t = translations[language];

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fade-in">
      <div className="space-y-4 max-w-lg">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight transition-colors">
          {t.startTitle}
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed transition-colors">
          {t.startSubtitle}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 bg-blue-50 dark:bg-blue-900/30 py-2 px-4 rounded-full inline-block transition-colors">
          {t.startRegion}
        </p>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 text-left max-w-lg w-full transition-colors">
        <p className="text-sm text-amber-900 dark:text-amber-100 leading-relaxed">
          {t.startSafety}
        </p>
      </div>

      <button
        onClick={onStart}
        className="bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium text-lg px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900 focus:outline-none"
      >
        {t.startBtn}
      </button>
    </div>
  );
};