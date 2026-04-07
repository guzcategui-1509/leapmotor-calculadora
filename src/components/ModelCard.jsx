import React from 'react';

export default function ModelCard({ modelo, seleccionado, onClick }) {
  // Manejo especial para C11 
  const isC11 = modelo.id === 'c11';

  return (
    <div 
      onClick={() => onClick(modelo)}
      className={`relative rounded-[16px] overflow-hidden cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
        seleccionado 
          ? 'bg-[var(--bg-elevated)] border-[var(--leap-coral)] border shadow-[0_0_0_1px_var(--leap-coral),_0_20px_40px_var(--coral-glow)]' 
          : 'bg-[var(--bg-card)] border border-[var(--border-subtle)]'
      }`}
    >
      {/* Línea iluminada superior */}
      <div className={`absolute top-0 left-0 right-0 h-[1px] ${
        seleccionado 
          ? 'bg-gradient-to-r from-transparent via-[var(--leap-coral)] to-transparent opacity-50' 
          : 'bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent'
      }`}></div>

      {seleccionado && (
        <div className="absolute top-4 right-4 z-10 w-6 h-6 rounded-full bg-[var(--leap-coral)] flex items-center justify-center">
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}

      {/* Foto container */}
      <div className="relative h-[140px] px-4 py-4 border-b border-[var(--border-subtle)] flex items-center justify-center bg-gradient-to-b from-[rgba(255,255,255,0.04)] to-transparent group">
        {/* Sombra elíptica debajo del auto */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[80%] h-[12px] rounded-[100%] bg-black blur-[4px] opacity-60"></div>
        
        <img 
          src={modelo.imagen} 
          alt={modelo.nombre} 
          className={`w-full max-w-[200px] h-full object-contain relative z-10 transition-transform duration-300 group-hover:translate-x-1 ${
            isC11 ? 'mix-blend-lighten' : ''
          }`}
        />
      </div>

      {/* Info container */}
      <div className="p-[22px]">
        <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-[var(--text-primary)] mb-1">
          {modelo.nombre}
        </h3>
        <p className="text-[10px] uppercase tracking-[0.12em] font-semibold text-[var(--text-tertiary)] mb-3">
          {modelo.tipo}
        </p>
        <p className="text-[12px] text-[var(--text-secondary)] leading-[1.5] mb-4 min-h-[36px]">
          {modelo.descripcion}
        </p>

        {/* Specs row */}
        <div className="flex items-center justify-between pt-[14px] border-t border-[var(--border-subtle)]">
          <div>
            <span className="block text-[9px] uppercase tracking-[0.1em] text-[var(--text-tertiary)] font-medium mb-1">Autonomía</span>
            <span className="text-[14px] font-bold text-[var(--text-primary)]">{modelo.autonomia}</span>
          </div>
          <div className="text-right">
            <span className="block text-[9px] uppercase tracking-[0.1em] text-[var(--text-tertiary)] font-medium mb-1">Potencia</span>
            <span className="text-[14px] font-bold text-[var(--text-primary)]">{modelo.potencia}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
