
import React from 'react';
import { TIMELINE, MasonicDivider } from '../constants';

const History: React.FC = () => {
  return (
    <div className="animate-fade-in py-20 bg-white dark:bg-masonic-blue transition-colors duration-500 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-masonic-red font-body text-xs tracking-[0.6em] uppercase font-bold mb-4 block">Evolução</span>
          <h1 className="font-heading text-6xl md:text-7xl text-masonic-blue dark:text-white">Nossa História</h1>
          <MasonicDivider />
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-masonic-gold/20 hidden md:block"></div>

          <div className="space-y-20">
            {TIMELINE.map((event, index) => (
              <div 
                key={event.year} 
                className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Year Label */}
                <div className="md:w-1/2 flex justify-center md:justify-end items-center px-4">
                  <div className={`text-center ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <span className="font-heading text-5xl text-masonic-gold block mb-2 font-bold">{event.year}</span>
                    <h3 className="font-heading text-3xl text-masonic-blue dark:text-masonic-gold tracking-tight">{event.title}</h3>
                  </div>
                </div>

                {/* Event Content */}
                <div className="md:w-1/2 px-4 w-full">
                  <div className="reading-surface p-8 border border-masonic-gold/20 shadow-lg hover:shadow-2xl transition-all duration-300">
                    <p className="font-body text-xl text-inherit leading-relaxed italic opacity-90">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-32 max-w-3xl mx-auto text-center p-12 bg-masonic-blue/5 dark:bg-white/5 border border-masonic-gold/10">
          <p className="font-heading text-2xl text-masonic-blue dark:text-white/60 leading-relaxed italic">
            A A∴R∴L∴S∴ Luz de Anápolis nº 10 continua a escrever sua história a cada sessão, 
            mantendo acesa a chama do conhecimento e o compromisso com a Ordem Universal.
          </p>
        </div>
      </div>
    </div>
  );
};

export default History;
