
import React from 'react';

interface WelcomeProps {
  onStart: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-in fade-in zoom-in duration-700">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-orange-400 blur-2xl opacity-20 animate-pulse rounded-full"></div>
        <div className="relative bg-white p-6 rounded-full shadow-xl border border-orange-50 transform hover:rotate-12 transition-transform cursor-default">
          <span className="text-6xl">✨</span>
        </div>
      </div>

      <p className="text-orange-600 font-black text-xs uppercase tracking-[0.4em] mb-4">Ciência • Estética • Autocuidado</p>

      <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-[1.1] max-w-4xl tracking-tight">
        A ciência por trás de uma <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-600 italic">pele mais suave e firme</span>
      </h1>
      
      <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl font-medium leading-relaxed">
        Não existem milagres, existe <span className="text-orange-600 font-bold">estratégia</span>. Entenda como seus hábitos influenciam a textura da sua pele e recupere sua autoconfiança de forma ética.
      </p>
      
      <div className="bg-white/80 backdrop-blur-sm border-2 border-orange-100 p-5 mb-12 max-w-lg text-left rounded-3xl shadow-lg relative group">
        <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-orange-400 rounded-full"></div>
        <p className="text-sm text-slate-700 leading-relaxed flex gap-3">
          <span className="text-orange-500 text-xl font-bold italic">?</span>
          <span><strong>Você sabia?</strong> 80% da aparência da celulite vem de fatores que você pode gerenciar no seu dia a dia, como circulação e inflamação.</span>
        </p>
      </div>

      <div className="relative">
        <div className="absolute -inset-4 border-2 border-orange-400/30 rounded-full animate-[ping_2s_infinite]"></div>
        <button
          onClick={onStart}
          className="relative group bg-gradient-to-br from-orange-500 to-rose-600 text-white font-black py-6 px-16 rounded-full transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 active:scale-95 shadow-[0_20px_40px_-10px_rgba(249,115,22,0.6)] flex items-center gap-4 text-2xl overflow-hidden"
        >
          <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite] pointer-events-none"></div>
          <span>DESCOBRIR MEU PERFIL</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 group-hover:translate-x-3 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      <p className="mt-12 text-slate-400 font-bold text-[10px] uppercase tracking-[0.5em]">
        Protocolo Baseado em Evidências
      </p>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
};

export default Welcome;
