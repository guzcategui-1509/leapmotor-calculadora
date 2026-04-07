import React, { useEffect, useState } from 'react';

export default function Results({ modeloSeleccionado, resultados, inputs }) {
  const [pulse, setPulse] = useState(false);

  // Trigger pulse effect when results change
  useEffect(() => {
    if (resultados) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 400);
      return () => clearTimeout(timer);
    }
  }, [resultados?.ahorroMes]);

  const formatter = new Intl.NumberFormat('es-GT', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });

  return (
    <div className="bg-[var(--bg-card)] rounded-[24px] border border-[var(--border-subtle)] relative overflow-hidden h-full flex flex-col">
      {/* Light line on top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"></div>
      
      <div className="p-6 md:p-9 flex flex-col h-full">
        <div className="flex items-center gap-[14px] mb-8">
          <div className="w-[24px] h-[1px] bg-[var(--leap-coral)]"></div>
          <h2 className="uppercase tracking-[0.22em] text-[11px] text-[var(--text-tertiary)] font-medium">
            <span className="text-[var(--leap-white)] font-semibold mr-1">Paso 03</span> — Tu ahorro
          </h2>
        </div>

        <h3 className="text-[26px] font-bold text-[var(--text-primary)] mb-8">
          Resultados del cálculo
        </h3>

        {!modeloSeleccionado || !resultados ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50 my-10">
            <div className="w-16 h-16 rounded-[16px] border border-[var(--border-strong)] flex items-center justify-center mb-6 bg-[var(--bg-elevated)]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-tertiary)]">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
            </div>
            <p className="max-w-[200px] text-[14px] text-[var(--text-tertiary)]">
              Llená los datos de tu carro y elegí un modelo para ver tu ahorro mensual
            </p>
          </div>
        ) : (
          <div className={`flex flex-col flex-1 gap-6 transition-opacity duration-400 ${pulse ? 'opacity-50' : 'opacity-100'}`}>
            
            {/* Stat 1: Gasto Actual */}
            <div className="pb-6 border-b border-[var(--border-subtle)]">
              <h4 className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
                Tu gasto actual al mes
              </h4>
              <div className="flex items-baseline text-[var(--leap-white)]">
                <span className="text-[14px] font-bold mr-1 translate-y-[-10px]">Q</span>
                <span className="text-[32px] font-extrabold">{formatter.format(resultados.costoActualTotal)}</span>
              </div>
              <p className="text-[10px] text-[var(--text-tertiary)] mt-1">
                Gasolina Q{formatter.format(resultados.gastoGasolinaMes)} + Mantenimiento Q{formatter.format(inputs.mantenimientoMes || 0)} · {formatter.format(resultados.galonesMes)} galones/mes
              </p>
            </div>

            {/* Stat 2: Costo Leapmotor */}
            <div className="pb-6 border-b border-[var(--border-subtle)]">
              <h4 className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
                Con {modeloSeleccionado.nombre}
              </h4>
              <div className="flex items-baseline text-[var(--leap-white)]">
                <span className="text-[14px] font-bold mr-1 translate-y-[-10px]">Q</span>
                <span className="text-[32px] font-extrabold">{formatter.format(resultados.costoLeapmotorTotal)}</span>
              </div>
              <p className="text-[10px] text-[var(--text-tertiary)] mt-1">
                Energía Q{formatter.format(resultados.costoEnergiaLeapmotor)} + Mantenimiento Q{formatter.format(resultados.mantenimientoLeapmotor)} · {resultados.detalleCalculo}
              </p>
            </div>

            {/* Stat 3: Ahorro (Hero) */}
            <div className="pt-2 flex-1 flex flex-col justify-center bg-[radial-gradient(ellipse_at_center,rgba(100,160,40,0.05)_0%,transparent_70%)] rounded-[16px] -mx-4 px-4 py-4">
              <h4 className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
                Tu ahorro mensual
              </h4>
              <div className="flex items-baseline text-[var(--leap-coral)] drop-shadow-[0_0_30px_var(--coral-glow)]">
                <span className="text-[20px] font-bold mr-1 translate-y-[-20px]">Q</span>
                <span className="text-[48px] md:text-[56px] font-black">{formatter.format(resultados.ahorroMes > 0 ? resultados.ahorroMes : 0)}</span>
              </div>
              <p className="text-[11px] text-[var(--text-tertiary)] mt-2 font-medium">
                Q{formatter.format(resultados.ahorroAnual > 0 ? resultados.ahorroAnual : 0)} al año · Q{formatter.format(resultados.ahorro5anos > 0 ? resultados.ahorro5anos : 0)} en 5 años
              </p>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
