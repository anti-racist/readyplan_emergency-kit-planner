import React, { useState, useEffect } from 'react';
import { LandingView } from './components/LandingView';
import { FormView } from './components/FormView';
import { LoadingView } from './components/LoadingView';
import { ResultsView } from './components/ResultsView';
import { Footer } from './components/Footer';
import { generateEmergencyPlan } from './services/geminiService';
import { UserFormData, PlanData, Language } from './types';
import { translations } from './translations';

type ViewState = 'landing' | 'form' | 'loading' | 'results';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [plan, setPlan] = useState<PlanData | null>(null);
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [lastFormData, setLastFormData] = useState<UserFormData | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Handle System Dark Mode Preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const t = translations[language];

  const handleStart = () => {
    setCurrentView('form');
    window.scrollTo(0, 0);
  };

  const handleFormSubmit = async (data: UserFormData) => {
    setLastFormData(data);
    const submissionData = { ...data, language };
    setCurrentView('loading');
    window.scrollTo(0, 0);
    try {
      const generatedPlan = await generateEmergencyPlan(submissionData);
      setPlan(generatedPlan);
      setCurrentView('results');
    } catch (error) {
      console.error(error);
      alert("Something went wrong generating the plan. Please check your connection and try again.");
      setCurrentView('form');
    }
  };

  const handleReset = () => {
    setPlan(null);
    setLastFormData(null);
    setCurrentView('landing');
    window.scrollTo(0, 0);
  };

  const handleLanguageChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value as Language;
    setLanguage(newLang);

    // If we are currently viewing results, we need to regenerate the plan in the new language
    if (currentView === 'results' && lastFormData) {
      setCurrentView('loading');
      try {
        const submissionData = { ...lastFormData, language: newLang };
        const generatedPlan = await generateEmergencyPlan(submissionData);
        setPlan(generatedPlan);
        setCurrentView('results');
      } catch (error) {
        console.error("Failed to translate plan:", error);
        alert("Could not update plan language. Please check your connection.");
        // Revert view to results with existing plan (which is still in old language, effectively)
        setCurrentView('results');
      }
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-200">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 shadow-sm no-print sticky top-0 z-50 transition-colors duration-200">
          <div className="container mx-auto px-4 max-w-4xl flex items-center justify-between">
             <div className="flex items-center space-x-2 cursor-pointer" onClick={handleReset}>
               <span className="text-2xl" role="img" aria-label="First Aid Kit">⛑️</span>
               <span className="font-bold text-slate-800 dark:text-slate-100 text-lg hidden sm:inline transition-colors">{t.appTitle}</span>
             </div>

             <div className="flex items-center space-x-4">
               {/* Enhanced Global Language Switcher */}
               <div className="relative group">
                 <label htmlFor="language-selector" className="sr-only">Select Language</label>
                 
                 {/* Icon Overlay */}
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                   </svg>
                 </div>

                 <select 
                    id="language-selector"
                    value={language}
                    onChange={handleLanguageChange}
                    disabled={currentView === 'loading'}
                    className="appearance-none w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 py-2.5 pl-10 pr-10 rounded-full shadow-sm text-sm font-semibold hover:border-blue-500 dark:hover:border-blue-400 hover:bg-white dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                    {Object.values(Language).map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                 </select>

                 {/* Custom Arrow Overlay */}
                 <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500 dark:text-slate-400">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                   </svg>
                 </div>
               </div>

               {currentView !== 'landing' && (
                 <button onClick={handleReset} className="text-sm font-medium text-slate-500 hover:text-red-700 dark:text-slate-400 dark:hover:text-red-400 transition-colors">
                   {t.exit}
                 </button>
               )}
             </div>
          </div>
        </header>

        <main className="flex-grow container mx-auto px-4 max-w-4xl py-8 md:py-12">
          {currentView === 'landing' && <LandingView onStart={handleStart} language={language} />}
          {currentView === 'form' && <FormView onSubmit={handleFormSubmit} language={language} />}
          {currentView === 'loading' && <LoadingView language={language} />}
          {currentView === 'results' && plan && <ResultsView plan={plan} onReset={handleReset} language={language} />}
        </main>

        <Footer language={language} />
      </div>
    </div>
  );
};

export default App;