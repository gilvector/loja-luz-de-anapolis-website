
import React from 'react';
import { NavItem, TimelineEvent, Principle } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#/' },
  { label: 'A Loja', href: '#/sobre' },
  { label: 'História', href: '#/historia' },
  { label: 'Institucional', href: '#/contato' },
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '2019',
    title: 'Instalação da Oficina',
    description: 'Fundada em 24 de novembro, iniciando os trabalhos sob a abóbada estelar de Anápolis.',
  },
  {
    year: '2020',
    title: 'Fortalecimento do Rito',
    description: 'Consolidação das colunas e aprimoramento dos estudos no REAA.',
  },
  {
    year: '2026',
    title: 'Consagração Digital',
    description: 'Expansão da presença institucional mantendo o rigor das antigas tradições.',
  }
];

export const PRINCIPLES: Principle[] = [
  {
    title: 'Sabedoria',
    description: 'Para orientar nossas ações no caminho da retidão.',
  },
  {
    title: 'Força',
    description: 'Para sustentar nossas colunas nas adversidades.',
  },
  {
    title: 'Beleza',
    description: 'Para adornar nossas obras e o caráter de nossos irmãos.',
  }
];

export const MasonicDivider = () => (
  <div className="flex justify-center items-center gap-4 py-8">
    <div className="h-[1px] w-12 bg-masonic-gold/40"></div>
    <div className="text-masonic-gold text-lg">∴</div>
    <div className="h-[1px] w-12 bg-masonic-gold/40"></div>
  </div>
);
