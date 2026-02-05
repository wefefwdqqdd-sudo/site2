
import React, { useState, useCallback } from 'react';
import { AppState, UserAnswers } from './types';
import Welcome from './components/Welcome';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { generateSkinAnalysis } from './geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.WELCOME);
  const [analysis, setAnalysis] = useState<string>('');

  const handleStart = useCallback(() => {
    setState(AppState.QUIZ);
  }, []);

  const handleQuizComplete = useCallback(async (answers: UserAnswers) => {
    setState(AppState.ANALYZING);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Simulate some thinking time or show analysis
    const result = await generateSkinAnalysis(answers);
    setAnalysis(result);
    
    // Smooth transition to result
    setTimeout(() => {
      setState(AppState.RESULT);
    }, 1500);
  }, []);

  return (
    <div className="min-h-screen bg-[#fffaf9] flex flex-col">
      {/* Header */}
      <header className="p-6 flex justify-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-400 rounded-lg flex items-center justify-center text-white font-bold">P</div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">Pele & Bem-Estar</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center pb-12">
        {state === AppState.WELCOME && <Welcome onStart={handleStart} />}
        
        {state === AppState.QUIZ && <Quiz onComplete={handleQuizComplete} />}
        
        {state === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center p-8 animate-pulse text-center">
            <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h2 className="text-2xl font-bold text-slate-700">Preparando sua análise personalizada...</h2>
            <p className="text-slate-500 mt-2">Estamos analisando seus hábitos com carinho.</p>
          </div>
        )}
        
        {state === AppState.RESULT && <Result analysis={analysis} />}
      </main>

      {/* Footer disclaimer on every screen */}
      <footer className="p-4 text-center border-t border-slate-100 bg-white/50 backdrop-blur-sm">
        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
          Saúde • Ética • Transparência
        </p>
      </footer>
    </div>
  );
};

export default App;
