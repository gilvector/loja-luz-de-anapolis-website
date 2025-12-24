
import React, { useState } from 'react';
import { MasonicDivider } from '../constants';
import AIChatModal from '../components/AIChatModal';

const Contact: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="animate-fade-in py-20 bg-white dark:bg-masonic-blue transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-6xl">
        <header className="text-center mb-20">
          <span className="text-masonic-red font-body text-xs tracking-[0.8em] uppercase font-bold mb-4 block">Comunicação</span>
          <h1 className="font-heading text-5xl md:text-7xl text-masonic-blue dark:text-white">Secretaria e Instrução</h1>
          <MasonicDivider />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Instrução Digital - Caixa de Leitura com Alto Contraste */}
          <div className="reading-surface p-12 border border-masonic-gold/30 flex flex-col h-full shadow-xl">
            <h2 className="font-heading text-3xl mb-8 text-inherit uppercase tracking-tighter border-b border-masonic-gold/20 pb-4">Câmara de Instrução</h2>
            <p className="font-body text-lg opacity-80 mb-10 leading-relaxed italic">
              "Para aquele que busca a verdade, o conhecimento é a primeira luz. Esclareça dúvidas sobre a Arte Real com nosso assistente institucional."
            </p>

            <div className="space-y-8 mt-auto">
              <div className="p-8 bg-slate-50 dark:bg-masonic-blue/40 border border-slate-200 dark:border-masonic-gold/30 font-body text-lg text-inherit italic opacity-70 text-center">
                Clique no botão abaixo para iniciar uma conversa privada com nosso assistente virtual.
              </div>
              <button
                onClick={() => setIsChatOpen(true)}
                className="w-full py-5 bg-masonic-blue dark:bg-masonic-red text-white font-body text-xs uppercase tracking-[0.4em] font-black hover:opacity-90 transition-all shadow-lg flex items-center justify-center gap-4"
              >
                <span>Solicitar Esclarecimento</span>
                <span className="text-xl">🏛️</span>
              </button>
            </div>

            <AIChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
          </div>

          {/* Messenger Section - Contatos Diretos */}
          <div className="flex flex-col justify-center">
            <h2 className="font-heading text-4xl mb-10 text-masonic-blue dark:text-white uppercase tracking-wider">Canais Oficiais</h2>
            <p className="font-body text-xl text-slate-600 dark:text-white/70 mb-16 leading-relaxed">
              Assuntos administrativos, solicitações de ingresso ou contatos institucionais devem ser encaminhados via correspondência oficial.
            </p>

            <div className="space-y-12">
              <div className="flex items-start gap-10 group">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-masonic-gold text-masonic-gold shrink-0 group-hover:bg-masonic-gold group-hover:text-masonic-blue transition-all duration-500">
                  <span className="text-3xl">🏛️</span>
                </div>
                <div>
                  <h4 className="font-heading text-2xl text-masonic-blue dark:text-masonic-gold uppercase mb-2 tracking-widest">Localização</h4>
                  <p className="font-body text-lg text-slate-500 dark:text-white/50 italic leading-snug">Oriente de Anápolis, Goiás<br />Jurisdição GOG / COMAB</p>
                </div>
              </div>

              <div className="flex items-start gap-10 group">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-masonic-gold text-masonic-gold shrink-0 group-hover:bg-masonic-gold group-hover:text-masonic-blue transition-all duration-500">
                  <span className="text-3xl">✉️</span>
                </div>
                <div>
                  <h4 className="font-heading text-2xl text-masonic-blue dark:text-masonic-gold uppercase mb-2 tracking-widest">Secretaria</h4>
                  <p className="font-body text-lg text-slate-500 dark:text-white/50 italic font-semibold">secretaria@luzdeanapolis.org.br</p>
                </div>
              </div>
            </div>

            <div className="mt-24 p-10 border-t-2 border-masonic-gold/20 bg-masonic-green/5">
              <p className="font-body text-sm text-masonic-green dark:text-masonic-gold/60 uppercase tracking-[0.5em] font-bold text-center">
                In Hoc Signo Vinces
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
