
import React from 'react';
import { MasonicDivider } from '../constants';

const About: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white dark:bg-masonic-blue min-h-screen py-20 transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-5xl">
        <header className="text-center mb-24">
          <span className="text-masonic-red font-body text-xs tracking-[0.8em] uppercase font-black mb-4 block">Identidade</span>
          <h1 className="font-heading text-6xl md:text-8xl mt-4 text-masonic-blue dark:text-white leading-none">A Oficina</h1>
          <MasonicDivider />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-32">
          <div className="space-y-10 order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-2">
              <div className="h-px w-8 bg-masonic-red"></div>
              <h2 className="font-heading text-3xl text-masonic-blue dark:text-masonic-gold uppercase tracking-wider">Nossa Missão</h2>
            </div>
            <p className="font-body text-xl text-slate-700 dark:text-white/80 leading-relaxed font-light">
              A A∴R∴L∴S∴ Luz de Anápolis nº 10 trabalha incessantemente para elevar templos à virtude e cavar masmorras ao vício.
              Fundamentada nos pilares do Rito Escocês Antigo e Aceito, nossa oficina busca o aprimoramento moral e intelectual de seus membros.
            </p>
            <p className="font-body text-xl text-slate-700 dark:text-white/80 leading-relaxed font-light">
              Respeitamos as leis do país, a dignidade da família e a absoluta liberdade de consciência, agindo sempre sob a égide do Grande Arquiteto do Universo.
            </p>
            <div className="pt-8">
              <div className="p-8 border-l-4 border-masonic-gold bg-masonic-blue/5 dark:bg-white/5">
                <p className="font-heading text-2xl italic text-masonic-blue dark:text-masonic-white opacity-90">
                  "Ciência, Justiça e Trabalho: os pilares de nossa construção social."
                </p>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 group">
            <div className="absolute inset-0 border border-masonic-gold translate-x-4 translate-y-4 -z-0 transition-transform group-hover:translate-x-6 group-hover:translate-y-6"></div>
            <img
              src="/assets/mission-v2.jpg"
              alt="Ambiente Solene - Fachada da Loja"
              className="relative z-10 w-full rounded-sm border border-masonic-gold/20 shadow-2xl transition-transform duration-700 group-hover:scale-[1.01]"
            />
            <div className="absolute -bottom-6 -left-6 bg-masonic-blue text-masonic-gold p-6 z-20 border border-masonic-gold/40 hidden md:block">
              <span className="font-heading text-4xl leading-none">∴</span>
            </div>
          </div>
        </div>

        {/* Quadro de Valores em Fundo Estrutural */}
        <div className="bg-masonic-blue text-white p-12 md:p-20 mb-32 rounded-sm border border-masonic-gold/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-masonic-gold/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10">
            <div>
              <h3 className="font-heading text-3xl text-masonic-gold mb-6 uppercase tracking-[0.1em]">Jurisdição</h3>
              <p className="font-body text-lg text-white/70 leading-relaxed">
                Filiada ao Grande Oriente de Goiás (GOG) e à Confederação Maçônica do Brasil (COMAB), mantendo autonomia institucional e rigor ritualístico.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-3xl text-masonic-gold mb-6 uppercase tracking-[0.1em]">Tradição</h3>
              <p className="font-body text-lg text-white/70 leading-relaxed">
                Praticamos o REAA com absoluta fidelidade, honrando os antigos landmarks e a sabedoria transmitida através das gerações.
              </p>
            </div>
          </div>
        </div>

        <footer className="text-center py-10">
          <MasonicDivider />
          <p className="font-heading text-2xl text-masonic-blue dark:text-white opacity-40 uppercase tracking-widest mt-4">
            Justo e Perfeito
          </p>
        </footer>
      </div>
    </div>
  );
};

export default About;
