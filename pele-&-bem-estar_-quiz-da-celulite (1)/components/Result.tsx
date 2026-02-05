
import React from 'react';

interface ResultProps {
  analysis: string;
}

const Result: React.FC<ResultProps> = ({ analysis }) => {
  const KIWIFY_LINK = "https://pay.kiwify.com.br/ACXX9Qo";

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Veredito do Especialista */}
      <div className="bg-white rounded-3xl shadow-lg p-6 mb-8 border-b-4 border-orange-400 flex items-center gap-4 relative overflow-hidden group">
        <div className="bg-orange-100 p-3 rounded-2xl shrink-0">
          <span className="text-2xl">🔬</span>
        </div>
        <div className="relative z-10">
          <p className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] mb-1">Diagnóstico Especializado</p>
          <p className="text-slate-800 font-bold leading-tight italic">
            "{analysis}"
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative bg-white rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(249,115,22,0.4)] overflow-hidden border-2 border-orange-100 group">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-100/50 rounded-full blur-[100px] animate-pulse"></div>
        
        <div className="relative p-8 md:p-14 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-orange-600 to-rose-600 text-white text-[10px] font-black rounded-full mb-8 tracking-[0.3em] uppercase shadow-xl animate-bounce">
            OFERTA ÚNICA: COMBO COMPLETO LIBERADO
          </div>
          
          <h3 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-[1.05] tracking-tighter">
            O Seu Protocolo <span className="text-orange-600 italic">Tudo-em-Um</span> de <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-rose-600 to-orange-600 bg-[length:200%_auto] animate-[gradientText_3s_linear_infinite]">Renovação da Pele</span>
          </h3>
          
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto font-medium">
            Você não precisa escolher. Ao garantir seu acesso hoje, você recebe o <strong>método principal e todos os bônus exclusivos</strong> por um valor simbólico.
          </p>

          {/* Value Stack Grid */}
          <div className="grid gap-4 mb-12 text-left">
            {/* Main Item - Enhanced & Simplified */}
            <div className="bg-white p-8 rounded-[2rem] border-2 border-orange-200 shadow-md relative overflow-hidden ring-4 ring-orange-50">
              <div className="absolute top-0 right-0 bg-orange-500 text-white text-[9px] font-black px-4 py-1 rounded-bl-xl uppercase tracking-widest">
                Produto Principal
              </div>
              <div className="flex items-start gap-5">
                <div className="text-4xl bg-orange-100 p-4 rounded-3xl shrink-0 shadow-inner">📘</div>
                <div className="flex-grow">
                  <h4 className="font-black text-slate-900 text-xl mb-2">Guia Principal: Protocolo Pele Lisa em 30 Dias</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-3">
                    O manual simples e prático para você recuperar a firmeza da sua pele. Você vai aprender exatamente o que fazer todos os dias para <strong>desinchar o corpo, ativar a circulação e deixar a pele visivelmente mais lisa</strong> com apenas alguns minutos em casa.
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1 text-[11px] font-bold text-orange-700">
                    <li className="flex items-center gap-2">✓ Como desinchar naturalmente</li>
                    <li className="flex items-center gap-2">✓ Rotina de 15 minutos por dia</li>
                    <li className="flex items-center gap-2">✓ Alimentos que firmam a pele</li>
                    <li className="flex items-center gap-2">✓ Segredos para manter o resultado</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 flex justify-end items-center gap-2 border-t border-orange-50 pt-4">
                <span className="text-slate-400 line-through text-xs font-bold">Valor Normal: R$ 97,00</span>
                <span className="text-green-600 font-black text-xs uppercase bg-green-50 px-3 py-1 rounded-full border border-green-100">Incluso no Combo</span>
              </div>
            </div>
            
            {/* Bonus 1 */}
            <div className="bg-rose-50/50 p-6 rounded-[2rem] border-2 border-rose-100 shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-4">
                <div className="text-3xl bg-rose-100 p-3 rounded-2xl">🥘</div>
                <div>
                  <h4 className="font-black text-slate-800 text-lg leading-tight">Bônus: Lista de alimentos que ajudam a combater a celulite</h4>
                  <p className="text-slate-500 text-xs">Guia prático de aliados nutricionais para sua pele.</p>
                </div>
                <div className="ml-auto text-rose-600 font-black text-xs uppercase bg-rose-100 px-3 py-1 rounded-full">+ Grátis</div>
              </div>
            </div>

            {/* Bonus 2 */}
            <div className="bg-blue-50/50 p-6 rounded-[2rem] border-2 border-blue-100 shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-4">
                <div className="text-3xl bg-blue-100 p-3 rounded-2xl">💡</div>
                <div>
                  <h4 className="font-black text-slate-800 text-lg leading-tight">Bônus: Dicas diárias para melhorar a textura e aparência da pele</h4>
                  <p className="text-slate-500 text-xs">Orientações práticas para manter a constância e os resultados.</p>
                </div>
                <div className="ml-auto text-blue-600 font-black text-xs uppercase bg-blue-100 px-3 py-1 rounded-full">+ Grátis</div>
              </div>
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="mb-12">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 text-center">O que dizem quem já começou</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-lg text-left relative hover:scale-[1.02] transition-transform duration-300">
                <div className="flex text-yellow-400 mb-3">
                  {"★★★★★".split("").map((s, i) => <span key={i} className="text-sm">{s}</span>)}
                </div>
                <p className="text-slate-600 text-sm italic mb-4">"Sempre gastei muito com cremes caros e nunca via resultado real. Com o protocolo de 15 minutos e os ajustes na alimentação, sinto minha pele muito mais firme em menos de um mês!"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center font-black text-orange-600">CS</div>
                  <span className="font-bold text-slate-800 text-sm">Camila Santos</span>
                </div>
              </div>
              <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-lg text-left relative hover:scale-[1.02] transition-transform duration-300">
                <div className="flex text-yellow-400 mb-3">
                  {"★★★★★".split("").map((s, i) => <span key={i} className="text-sm">{s}</span>)}
                </div>
                <p className="text-slate-600 text-sm italic mb-4">"O que eu mais gostei foi a praticidade. As dicas diárias são fáceis de seguir e não tomam tempo. Minha autoconfiança mudou completamente. Valeu cada centavo!"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center font-black text-rose-600">RL</div>
                  <span className="font-bold text-slate-800 text-sm">Roberta Lima</span>
                </div>
              </div>
            </div>
          </div>

          {/* Preço e Botão Ultra-Animado */}
          <div className="flex flex-col items-center bg-slate-50 rounded-[3rem] p-10 border border-slate-100 shadow-inner mb-6 relative overflow-hidden">
            <div className="absolute top-0 left-10 text-4xl opacity-10 animate-float">✨</div>
            <div className="absolute bottom-10 right-10 text-4xl opacity-10 animate-float-delayed">✨</div>

            <div className="flex flex-col items-center mb-8 relative z-10">
              <p className="text-slate-500 font-black text-xs uppercase tracking-widest mb-4">Acesso Imediato ao Pacote Completo</p>
              
              <div className="flex flex-col items-center mb-1">
                <span className="text-slate-400 line-through text-xl font-bold">De R$ 131,00</span>
                <span className="text-orange-600 text-sm font-black uppercase tracking-tighter">Por apenas</span>
              </div>
              
              <div className="flex items-baseline gap-2 group/price">
                <span className="text-3xl font-black text-slate-900">R$</span>
                <span className="text-8xl md:text-9xl font-black text-slate-900 tracking-tighter group-hover/price:scale-105 transition-transform duration-500">19,90</span>
              </div>
              
              <div className="mt-4 px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white text-[12px] font-black rounded-2xl uppercase tracking-[0.2em] shadow-xl animate-pulse ring-4 ring-green-100">
                TUDO INCLUSO NESTE VALOR
              </div>
              
              <p className="mt-6 text-slate-500 font-bold">Aproveite: <span className="text-slate-900">Pagamento Único</span> sem mensalidades</p>
            </div>

            <div className="relative w-full max-w-md">
              <div className="absolute -inset-4 bg-orange-500 rounded-full blur-3xl opacity-20 animate-[pulse_2s_infinite]"></div>
              
              <a
                href={KIWIFY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group block overflow-hidden rounded-full transition-all duration-500 transform hover:scale-110 active:scale-95 shadow-[0_30px_60px_rgba(249,115,22,0.7)] hover:shadow-[0_40px_80px_rgba(249,115,22,0.9)] ring-4 ring-white"
              >
                <div className="absolute inset-0 w-[400%] h-full bg-gradient-to-r from-orange-500 via-rose-600 via-red-600 via-rose-600 to-orange-500 animate-[gradientMove_3s_linear_infinite]"></div>
                
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[glint_1.5s_ease-in-out_infinite]"></div>

                <div className="relative flex flex-col items-center justify-center py-8 px-8 text-white">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl md:text-3xl font-black italic tracking-tighter uppercase drop-shadow-lg text-center leading-none">
                      QUERO O PACOTE COMPLETO!
                    </span>
                    <div className="bg-white/30 p-2 rounded-full group-hover:bg-white group-hover:text-orange-600 transition-all duration-300 shadow-inner">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 animate-[bounceRight_1s_infinite]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] mt-2 opacity-80">Satisfação Garantida ou seu dinheiro de volta</span>
                </div>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-60">
               <img src="https://img.icons8.com/color/48/000000/visa.png" className="h-6" alt="Visa" />
               <img src="https://img.icons8.com/color/48/000000/mastercard.png" className="h-6" alt="Mastercard" />
               <img src="https://img.icons8.com/color/48/000000/pix.png" className="h-6" alt="Pix" />
               <div className="flex items-center gap-2 border-l pl-8 border-slate-200">
                 <img src="https://img.icons8.com/color/48/000000/checked-user-male.png" className="h-6" alt="Seguro" />
                 <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400">Ambiente 100% Protegido</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes gradientText {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes glint {
          0% { transform: translateX(-100%) skewX(-20deg); }
          100% { transform: translateX(100%) skewX(-20deg); }
        }
        @keyframes bounceRight {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-15px) rotate(-10deg); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 5s ease-in-out infinite;
          animation-delay: 2s;
        }
      `}} />
    </div>
  );
};

export default Result;
