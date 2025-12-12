import React from 'react';
import { Language } from '../types';

// Simple mapping for loading since it's just two lines
const loadingText = {
  [Language.EN]: { title: "Generating Your Plan...", subtitle: "Synthesizing safety guidance for your specific needs." },
  [Language.ES]: { title: "Generando su plan...", subtitle: "Sintetizando la guía de seguridad para sus necesidades." },
  [Language.ZH_CN]: { title: "正在生成计划...", subtitle: "正在为您综合安全指导。" },
  [Language.ZH_TW]: { title: "正在生成計畫...", subtitle: "正在為您綜合安全指導。" },
  [Language.KO]: { title: "계획 생성 중...", subtitle: "귀하의 필요에 맞는 안전 지침을 종합하고 있습니다." },
  [Language.JA]: { title: "プランを作成中...", subtitle: "安全ガイダンスをまとめています。" },
  [Language.TL]: { title: "Gumagawa ng Plano...", subtitle: "Inaayos ang gabay para sa iyo." },
  [Language.VI]: { title: "Đang tạo kế hoạch...", subtitle: "Đang tổng hợp hướng dẫn an toàn." },
  [Language.FR]: { title: "Génération du plan...", subtitle: "Synthèse des conseils de sécurité." }
};

interface Props {
  language: Language;
}

export const LoadingView: React.FC<Props> = ({ language }) => {
  const t = loadingText[language] || loadingText[Language.EN];
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-6 animate-pulse">
      <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-900 border-t-blue-700 dark:border-t-blue-500 rounded-full animate-spin transition-colors"></div>
      <div className="text-center space-y-2">
        <h3 className="text-xl font-medium text-slate-800 dark:text-slate-200 transition-colors">{t.title}</h3>
        <p className="text-slate-500 dark:text-slate-400 transition-colors">{t.subtitle}</p>
      </div>
    </div>
  );
};