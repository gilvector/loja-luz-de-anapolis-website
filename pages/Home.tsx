
import React, { useState } from 'react';
import { MasonicDivider, PRINCIPLES } from '../constants';
import AIChatModal from '../components/AIChatModal';

const Home: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  return (
    <div className="animate-fade-in">
      {/* Hero Section - Adaptativa ao Tema */}
      <section className="bg-slate-50 dark:bg-masonic-blue text-masonic-blue dark:text-white py-24 md:py-40 relative overflow-hidden flex items-center justify-center border-b border-masonic-gold/20 transition-colors duration-500">
        <div className="absolute inset-0 opacity-10 dark:opacity-5 bg-[url('https://www.transparenttextures.com/patterns/papyros.png')]"></div>
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_#C9A44C22_0%,_transparent_70%)]"></div>

        <div className="container mx-auto px-6 flex flex-col items-center text-center relative z-10">
          <div
            onClick={() => setIsChatOpen(true)}
            className="mb-12 w-48 h-48 md:w-64 md:h-64 border-2 border-masonic-gold/30 p-4 rounded-full bg-white dark:bg-masonic-blue shadow-2xl group transition-all duration-700 hover:border-masonic-gold/60 cursor-pointer hover:scale-105 active:scale-95"
          >
            <img
              src="/assets/logo.png"
              alt="Brasão Luz de Anápolis"
              className="w-full h-full object-contain filter brightness-100 dark:brightness-125 transition-transform group-hover:scale-105"
            />
          </div>

          <h1 className="font-heading text-5xl md:text-8xl mb-8 tracking-tighter leading-none text-masonic-blue dark:text-masonic-gold font-bold">
            Ordo ab Chao
          </h1>
          <div className="h-[3px] w-32 bg-masonic-red mb-10 mx-auto"></div>

          <p className="font-heading text-2xl md:text-4xl max-w-4xl mx-auto italic text-masonic-blue/80 dark:text-white/90 mb-14 font-light">
            "Para que a Luz se faça presente em cada coração justo."
          </p>

          <div className="flex flex-col sm:flex-row gap-8">
            <a
              href="#/sobre"
              className="px-12 py-5 bg-masonic-red text-white font-body text-xs uppercase tracking-[0.3em] font-bold hover:bg-red-800 transition-all shadow-lg active:translate-y-1"
            >
              Adentrar Oficina
            </a>
            <a
              href="#/contato"
              className="px-12 py-5 border-2 border-masonic-blue dark:border-masonic-gold text-masonic-blue dark:text-masonic-gold font-body text-xs uppercase tracking-[0.3em] font-bold hover:bg-masonic-blue dark:hover:bg-masonic-gold hover:text-white dark:hover:text-masonic-blue transition-all"
            >
              Câmara de Instrução
            </a>
          </div>
        </div>
      </section>

      {/* Principles Section - Área de Leitura Branca no Tema Claro */}
      <section className="bg-white dark:bg-masonic-blue py-32 transition-colors duration-500">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-masonic-red font-body text-xs tracking-[0.6em] uppercase font-bold mb-4 block">Princípios Eternos</span>
            <h2 className="font-heading text-4xl md:text-6xl text-masonic-blue dark:text-masonic-white mb-6">Sabedoria • Força • Beleza</h2>
            <div className="flex justify-center items-center gap-4">
              <div className="h-[1px] w-16 bg-masonic-gold/40"></div>
              <div className="text-masonic-gold text-2xl font-heading">∴</div>
              <div className="h-[1px] w-16 bg-masonic-gold/40"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                className="reading-surface p-12 border border-slate-100 dark:border-masonic-gold/10 hover:border-masonic-gold/40 transition-all text-center relative shadow-sm hover:shadow-2xl"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-masonic-gold text-masonic-blue flex items-center justify-center font-heading text-2xl shadow-lg">
                  ∴
                </div>
                <h3 className="font-heading text-3xl mb-6 text-masonic-blue dark:text-masonic-gold tracking-widest font-bold uppercase">{principle.title}</h3>
                <p className="font-body text-lg text-inherit leading-relaxed opacity-80 italic">
                  "{principle.description}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Text Section - Fundo Simbólico Verde */}
      <section className="py-24 bg-masonic-green/5 dark:bg-black/40 border-y border-masonic-gold/10 transition-colors duration-500">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <div className="inline-block px-6 py-2 border border-masonic-green/30 mb-10">
            <p className="font-body text-masonic-green dark:text-masonic-gold/80 text-xs tracking-[0.4em] uppercase font-semibold">
              Rito Escocês Antigo e Aceito
            </p>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl text-masonic-blue dark:text-white leading-[1.3] font-light italic">
            "Uma Loja justa e perfeita, dedicada à incansável busca da Verdade e ao constante bem-estar da humanidade."
          </h2>
        </div>
      </section>
      <AIChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};

export default Home;
