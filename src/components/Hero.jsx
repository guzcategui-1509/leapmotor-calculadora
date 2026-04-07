import React from 'react';

export default function Hero() {
  return (
    <section className="w-full pt-16 pb-12 px-6 flex flex-col items-center text-center">
      {/* Radial highlight in background is handled by globals.css on body, but we can add a subtle one here if needed */}
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <span className="uppercase tracking-[0.25em] text-[var(--text-tertiary)] font-semibold text-[11px] mb-6">
          Herramienta interactiva
        </span>
        
        <h1 className="text-[clamp(40px,6vw,72px)] font-extrabold leading-[0.95] tracking-[-0.035em] text-[var(--text-primary)] mb-6">
          ¿Cuánto <span className="font-light italic text-[var(--text-secondary)]">ahorrarías</span> con un <span className="text-[var(--leap-coral)]">Leapmotor</span>?
        </h1>
        
        <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto leading-relaxed">
          Calculá en segundos cuánto te cuesta tu carro actual al mes y compará contra la eficiencia de la línea Leapmotor disponible en Guatemala.
        </p>
      </div>
    </section>
  );
}
