import React from 'react';

export default function Header() {
  return (
    <header className="w-full border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo and Country */}
        <div className="flex items-center gap-4">
          <img 
            src="/assets/logo/leapmotor-horizontal-white.png" 
            alt="Leapmotor" 
            className="h-11 w-auto"
          />
          <div className="w-[1px] h-[26px] bg-[var(--border-strong)]"></div>
          <span className="uppercase text-[11px] tracking-[0.22em] font-medium text-[var(--text-tertiary)]">
            Guatemala
          </span>
        </div>
        
        {/* Pill text */}
        <div className="hidden sm:block">
          <div className="px-4 py-2 rounded-full border border-[var(--border-subtle)] text-[11px] font-medium uppercase tracking-widest text-[var(--text-secondary)]">
            Calculadora de ahorro
          </div>
        </div>
      </div>
    </header>
  );
}
