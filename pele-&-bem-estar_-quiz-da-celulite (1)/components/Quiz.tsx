
import React, { useState } from 'react';
import { Question, UserAnswers } from '../types';
import { QUESTIONS } from '../constants';
import ProgressBar from './ProgressBar';

interface QuizProps {
  onComplete: (answers: UserAnswers) => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});

  const handleSelect = (optionId: string) => {
    if (answers[QUESTIONS[currentStep].id]) return; // Prevent double clicks

    const newAnswers = { ...answers, [QUESTIONS[currentStep].id]: optionId };
    setAnswers(newAnswers);

    if (currentStep < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 400);
    } else {
      onComplete(newAnswers);
    }
  };

  const currentQuestion = QUESTIONS[currentStep];

  // Fix for the "undefined is not an object" error
  if (!currentQuestion) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center min-h-[40vh]">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500">Processando...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-in fade-in duration-500">
      <ProgressBar current={currentStep + 1} total={QUESTIONS.length} />
      
      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-orange-50 relative group">
        {/* Subtle background decoration */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-50 rounded-full blur-3xl group-hover:bg-orange-100 transition-colors duration-700"></div>
        
        <div className="p-8 md:p-14 relative z-10">
          <div className="flex flex-col items-center mb-10">
            <div className="text-7xl mb-6 transform transition-transform duration-500 hover:scale-125 hover:rotate-12 cursor-default">
              {currentQuestion.icon}
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 text-center leading-tight">
              {currentQuestion.text}
            </h2>
            <div className="h-1 w-20 bg-orange-200 rounded-full mt-6 mb-4"></div>
            <p className="text-slate-500 text-center italic max-w-sm">
              {currentQuestion.description}
            </p>
          </div>

          <div className="grid gap-4">
            {currentQuestion.options.map((option) => {
              const isSelected = answers[currentQuestion.id] === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  disabled={!!answers[currentQuestion.id]}
                  className={`group relative w-full p-6 text-left rounded-2xl border-2 transition-all duration-300 transform active:scale-95
                    ${isSelected 
                      ? 'border-orange-500 bg-orange-50 scale-[1.02] shadow-lg ring-4 ring-orange-500/10' 
                      : 'border-slate-100 bg-white hover:border-orange-300 hover:shadow-md hover:scale-[1.01] hover:-translate-y-1'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-lg font-bold transition-colors duration-300
                      ${isSelected ? 'text-orange-600' : 'text-slate-700 group-hover:text-slate-900'}`}>
                      {option.text}
                    </span>
                    
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 ml-4 transition-all duration-300
                      ${isSelected 
                        ? 'border-orange-500 bg-orange-500 rotate-[360deg]' 
                        : 'border-slate-200 group-hover:border-orange-300'}`}>
                      {isSelected ? (
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <div className="w-2 h-2 bg-slate-200 group-hover:bg-orange-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="mt-10 flex justify-center">
        {currentStep > 0 && (
          <button 
            onClick={() => setCurrentStep(prev => prev - 1)}
            className="text-slate-400 hover:text-orange-500 font-bold flex items-center gap-2 transition-all duration-300 group"
          >
            <div className="p-2 rounded-full group-hover:bg-orange-50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            Voltar
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
