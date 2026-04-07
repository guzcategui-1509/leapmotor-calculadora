import React from 'react';
import ModelCard from './ModelCard';
import { MODELOS } from '../lib/models';

export default function ModelSelector({ modeloSeleccionado, setModeloSeleccionado }) {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 mb-16">
      <div className="flex items-center gap-[14px] mb-8">
        <div className="w-[24px] h-[1px] bg-[var(--leap-coral)]"></div>
        <h2 className="uppercase tracking-[0.22em] text-[11px] text-[var(--text-tertiary)] font-medium">
          <span className="text-[var(--leap-white)] font-semibold mr-1">Paso 01</span> — Elegí el que te interesa
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MODELOS.map((modelo, index) => (
          <div 
            key={modelo.id} 
            className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ModelCard
              modelo={modelo}
              seleccionado={modeloSeleccionado?.id === modelo.id}
              onClick={setModeloSeleccionado}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
