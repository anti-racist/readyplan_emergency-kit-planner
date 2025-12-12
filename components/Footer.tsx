import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  language: Language;
}

export const Footer: React.FC<Props> = ({ language }) => {
  const t = translations[language];

  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 no-print transition-colors">
      <div className="container mx-auto px-4 max-w-4xl text-center space-y-4">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider transition-colors">{t.aboutTitle}</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto transition-colors">
          {t.aboutText}
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-700 dark:text-blue-400 font-medium transition-colors">
          <a href="https://www.ready.gov/kit" target="_blank" rel="noreferrer" className="hover:underline focus:ring-2 focus:ring-blue-500 rounded">Ready.gov (FEMA)</a>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <a href="https://www.getprepared.gc.ca/" target="_blank" rel="noreferrer" className="hover:underline focus:ring-2 focus:ring-blue-500 rounded">GetPrepared.gc.ca</a>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <a href="https://www.redcross.org/get-help/how-to-prepare-for-emergencies.html" target="_blank" rel="noreferrer" className="hover:underline focus:ring-2 focus:ring-blue-500 rounded">American Red Cross</a>
        </div>
      </div>
    </footer>
  );
};