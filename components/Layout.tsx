
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500 bg-gray-100 dark:bg-masonic-blue text-masonic-blue dark:text-white shadow-xl border-b border-masonic-gold/30">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#/" className="flex flex-col hover:opacity-80 transition-opacity">
          <span className="font-heading text-xl md:text-2xl tracking-[0.15em] text-masonic-gold dark:text-masonic-gold leading-none font-bold">
            A∴R∴L∴S∴ LUZ DE ANÁPOLIS Nº 10
          </span>
          <span className="font-body text-[10px] tracking-[0.4em] text-masonic-blue/60 dark:text-white/70 uppercase mt-1">
            Oriente de Anápolis - GO
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-xs uppercase tracking-widest hover:text-masonic-red dark:hover:text-masonic-gold transition-colors duration-300 relative group font-semibold"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-masonic-red dark:bg-masonic-gold transition-all group-hover:w-full"></span>
            </a>
          ))}
          <button
            onClick={toggleTheme}
            className="w-12 h-12 flex items-center justify-center border border-masonic-gold/40 rounded-full hover:bg-masonic-gold/10 hover:border-masonic-gold transition-all duration-300 group relative overflow-hidden"
            aria-label="Alternar tema"
          >
            <div className="absolute inset-0 bg-masonic-gold/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-full blur-md"></div>
            {isDark ? (
              <img src="/assets/sun-icon.png" alt="Modo Claro" className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(201,164,76,0.5)] transition-transform duration-500 group-hover:rotate-180 group-hover:scale-110" />
            ) : (
              <img src="/assets/moon-icon.png" alt="Modo Escuro" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(201,164,76,0.3)] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
            )}
          </button>
        </nav>

        <button
          className="md:hidden text-masonic-gold text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white dark:bg-masonic-blue border-b border-masonic-gold/30 flex flex-col items-center py-8 gap-6 animate-fade-in">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="font-body text-sm uppercase tracking-widest text-masonic-blue dark:text-white"
            >
              {item.label}
            </a>
          ))}
          <button onClick={toggleTheme} className="text-sm font-bold p-4 text-masonic-gold flex items-center gap-4 bg-masonic-gold/5 w-full justify-center mt-4 rounded-lg border border-masonic-gold/20">
            {isDark ? (
              <>
                <span>MODO CLARO</span>
                <img src="/assets/sun-icon.png" alt="Sol" className="w-8 h-8 object-contain drop-shadow-[0_0_5px_rgba(201,164,76,0.6)]" />
              </>
            ) : (
              <>
                <span>MODO SOLENE</span>
                <img src="/assets/moon-icon.png" alt="Lua" className="w-7 h-7 object-contain drop-shadow-[0_0_5px_rgba(201,164,76,0.4)]" />
              </>
            )}
          </button>
        </nav>
      )}
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-white dark:bg-masonic-blue text-masonic-blue dark:text-white py-20 border-t-2 border-masonic-gold/30 transition-colors duration-500">
    <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 items-center text-center md:text-left">
      <div className="space-y-6">
        <h4 className="font-heading text-lg text-masonic-gold tracking-widest uppercase font-bold">A∴R∴L∴S∴ LUZ DE ANÁPOLIS Nº 10</h4>
        <p className="font-body text-sm text-masonic-blue/70 dark:text-white/60 leading-relaxed max-w-sm mx-auto md:mx-0">
          Trabalhando para o aperfeiçoamento moral e intelectual da humanidade sob os auspícios do Rito Escocês Antigo e Aceito.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="w-20 h-20 border-2 border-masonic-gold rotate-45 flex items-center justify-center mb-6 group hover:bg-masonic-gold transition-colors duration-500 shadow-sm dark:shadow-masonic-gold/10 overflow-hidden relative">
          <img src="/assets/logo.png" alt="Logo ARLS Luz de Anápolis" className="-rotate-45 w-full h-full object-contain p-1" />
        </div>
        <p className="font-heading text-xl tracking-[0.2em] font-bold text-masonic-blue dark:text-white uppercase">LUZ DE ANÁPOLIS Nº 10</p>
      </div>

      <div className="flex flex-col md:items-end">
        <div className="space-y-3 flex flex-col items-center md:items-end">
          <a href="https://www.instagram.com/grandeorientedegoias" target="_blank" rel="noopener noreferrer" className="font-body text-[11px] text-masonic-blue/50 dark:text-white/50 uppercase tracking-[0.3em] font-bold hover:text-masonic-gold transition-colors">Grande Oriente de Goiás</a>
          <a href="https://comab.org.br/" target="_blank" rel="noopener noreferrer" className="font-body text-[11px] text-masonic-blue/50 dark:text-white/50 uppercase tracking-[0.3em] font-bold hover:text-masonic-gold transition-colors">COMAB</a>
        </div>
        <div className="h-[2px] w-32 bg-gradient-to-l from-masonic-gold/60 to-transparent my-6"></div>
        <p className="font-body text-[10px] text-masonic-gold uppercase tracking-[0.2em] font-black opacity-90">
          Justo e Perfeito • MMXXVI E∴v∴
        </p>
      </div>
    </div>

    <div className="container mx-auto px-6 mt-16 pt-8 border-t border-masonic-gold/10 text-center">
      <p className="font-body text-[10px] text-masonic-blue/30 dark:text-white/20 uppercase tracking-[0.5em]">
        Ordo ab Chao • Ciência • Justiça • Trabalho
      </p>
    </div>
  </footer>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-body transition-colors duration-500">
      <Header />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
