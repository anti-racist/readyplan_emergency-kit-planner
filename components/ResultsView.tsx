import React, { useState } from 'react';
import { PlanData, Language } from '../types';
import { translations } from '../translations';

interface Props {
  plan: PlanData;
  onReset: () => void;
  language: Language;
}

declare var html2pdf: any;

const SectionCard: React.FC<{ title: string; items: string[]; color: string }> = ({ title, items, color }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className={`mb-8 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm print-break-inside-avoid transition-colors`}>
      <div className={`px-6 py-4 ${color} print-force-bg transition-colors`}>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{title}</h3>
      </div>
      <div className="p-6 bg-white dark:bg-slate-900 transition-colors">
        <ul className="space-y-3">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-3 group">
              <input 
                type="checkbox" 
                className="mt-1 w-5 h-5 text-blue-600 border-slate-300 dark:border-slate-600 dark:bg-slate-800 rounded focus:ring-blue-500 cursor-pointer print:border-slate-800"
                aria-label={`Check item: ${item}`}
              />
              <span className="text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100 leading-relaxed transition-colors">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export const ResultsView: React.FC<Props> = ({ plan, onReset, language }) => {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const t = translations[language];

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    const element = document.getElementById('plan-content');
    
    if (!element) {
        setIsDownloading(false);
        return;
    }

    // Clone the element to render it outside of the potential .dark context
    // This ensures the PDF is always generated in light mode (saving ink)
    const clone = element.cloneNode(true) as HTMLElement;
    
    // Create a temporary container that is NOT inside the .dark wrapper
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.top = '-9999px';
    container.style.left = '0';
    container.style.width = '800px'; // Fixed width for consistent PDF layout
    container.style.backgroundColor = '#ffffff'; // Ensure white background
    container.appendChild(clone);
    document.body.appendChild(container);

    // Configuration for html2pdf
    const opt = {
      margin:       [0.5, 0.5, 0.5, 0.5],
      filename:     `ReadyPlan_${new Date().toISOString().split('T')[0]}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' },
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    if (typeof html2pdf !== 'undefined') {
       // Generate from the cloned container which is outside .dark scope
       html2pdf().set(opt).from(clone).save().then(() => {
         document.body.removeChild(container);
         setIsDownloading(false);
       }).catch((err: any) => {
         console.error(err);
         if (document.body.contains(container)) {
            document.body.removeChild(container);
         }
         setIsDownloading(false);
         alert("Could not generate PDF. Please try again.");
       });
    } else {
       if (document.body.contains(container)) {
         document.body.removeChild(container);
       }
       alert("PDF generator not loaded.");
       setIsDownloading(false);
    }
  };

  const handleCopy = () => {
    const text = `
${plan.titles.planTitle.toUpperCase()}
--------------
${plan.titles.coreKit.toUpperCase()}:
${plan.coreKit.join('\n- ')}

${plan.titles.accessibility.toUpperCase()}:
${plan.accessibilityEssentials.join('\n- ')}

${plan.titles.pets.toUpperCase()}:
${plan.petEssentials.join('\n- ')}

${plan.titles.notes.toUpperCase()}:
${plan.planNotes.join('\n- ')}
    `.trim();
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-fade-in max-w-3xl mx-auto pb-20">
      <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 mb-8 no-print transition-colors" role="alert">
         <h4 className="font-bold text-amber-900 dark:text-amber-100 mb-1">{t.disclaimerTitle}</h4>
         <p className="text-sm text-amber-800 dark:text-amber-200">
           {t.disclaimerText}
         </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 no-print">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 transition-colors">{plan.titles.planTitle}</h2>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <button onClick={handleCopy} className="flex-1 md:flex-none text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-3 py-2 rounded-lg font-medium transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none focus:border-blue-500">
            {copied ? t.btnCopied : t.btnCopy}
          </button>
          
          <button 
            onClick={handleDownloadPDF} 
            disabled={isDownloading}
            className="flex-1 md:flex-none text-sm bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 focus:ring-2 focus:ring-blue-500 focus:outline-none focus:ring-offset-1 dark:focus:ring-offset-slate-900 disabled:opacity-70 disabled:cursor-not-allowed min-w-[140px]"
            aria-busy={isDownloading}
          >
             {isDownloading ? (
               <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Processing...</span>
               </>
             ) : (
               <>
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                 </svg>
                 <span>{t.btnDownload}</span>
               </>
             )}
          </button>
        </div>
      </div>
      
      {/* Container for PDF Generation */}
      <div id="plan-content">
        {/* Print only Header */}
        <div className="hidden print:block mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{plan.titles.planTitle}</h1>
          <p className="text-sm text-slate-500">Generated by ReadyPlan</p>
        </div>

        <SectionCard 
          title={plan.titles.coreKit}
          items={plan.coreKit} 
          color="bg-blue-50 dark:bg-blue-900/40 border-b border-blue-100 dark:border-blue-800" 
        />

        <SectionCard 
          title={plan.titles.accessibility}
          items={plan.accessibilityEssentials} 
          color="bg-emerald-50 dark:bg-emerald-900/40 border-b border-emerald-100 dark:border-emerald-800" 
        />

        <SectionCard 
          title={plan.titles.pets}
          items={plan.petEssentials} 
          color="bg-orange-50 dark:bg-orange-900/40 border-b border-orange-100 dark:border-orange-800" 
        />

        <div className="mb-8 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm print-break-inside-avoid transition-colors">
          <div className="px-6 py-4 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 print-force-bg transition-colors">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{plan.titles.notes}</h3>
          </div>
          <div className="p-6 bg-white dark:bg-slate-900 transition-colors">
            <ul className="list-disc pl-5 space-y-2">
              {plan.planNotes.map((note, idx) => (
                <li key={idx} className="text-slate-700 dark:text-slate-300 leading-relaxed pl-1 transition-colors">{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center mt-12 no-print">
        <button 
          onClick={onReset}
          className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline focus:ring-2 focus:ring-blue-500 rounded px-2 transition-colors"
        >
          {t.btnStartOver}
        </button>
      </div>
    </div>
  );
};