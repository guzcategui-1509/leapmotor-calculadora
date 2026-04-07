import React from 'react';
import { PRECIOS_GASOLINA_GT } from '../lib/calculator';

export default function CarForm({ inputs, setInputs }) {
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value
    }));
  };

  const handleGasolinaToggle = (tipo) => {
    setInputs(prev => ({
      ...prev,
      gasolinaTipo: tipo,
      precioGalon: tipo === 'superior' ? PRECIOS_GASOLINA_GT.superior : PRECIOS_GASOLINA_GT.regular
    }));
  };

  return (
    <div className="bg-[var(--bg-card)] rounded-[24px] border border-[var(--border-subtle)] relative overflow-hidden h-full">
      {/* Light line on top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"></div>
      
      <div className="p-6 md:p-9">
        <div className="flex items-center gap-[14px] mb-8">
          <div className="w-[24px] h-[1px] bg-[var(--leap-coral)]"></div>
          <h2 className="uppercase tracking-[0.22em] text-[11px] text-[var(--text-tertiary)] font-medium">
            <span className="text-[var(--leap-white)] font-semibold mr-1">Paso 02</span> — Tu carro actual
          </h2>
        </div>

        <h3 className="text-[26px] font-bold text-[var(--text-primary)] mb-8">
          Datos de tu vehículo
        </h3>

        <div className="flex flex-col gap-6">
          {/* Marca, modelo y año */}
          <div>
            <label className="block text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
              Marca, modelo y año
            </label>
            <input 
              type="text" 
              name="vehiculo"
              value={inputs.vehiculo}
              onChange={handleChange}
              placeholder="Ej. Toyota Hilux 2021"
              className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[10px] px-4 py-[14px] text-[15px] font-medium font-['Montserrat'] text-[var(--text-primary)] focus:outline-none focus:border-[var(--leap-coral)] focus:shadow-[0_0_0_3px_var(--coral-glow-soft)] transition-all placeholder-[var(--text-tertiary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Kilómetros al mes */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
                Kilómetros al mes
              </label>
              <div className="relative">
                <input 
                  type="number" 
                  name="kmMes"
                  value={inputs.kmMes || ''}
                  onChange={handleChange}
                  placeholder="1500"
                  className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[10px] px-4 py-[14px] text-[15px] font-medium font-['Montserrat'] text-[var(--text-primary)] focus:outline-none focus:border-[var(--leap-coral)] focus:shadow-[0_0_0_3px_var(--coral-glow-soft)] transition-all placeholder-[var(--text-tertiary)]"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] font-medium">
                  km
                </span>
              </div>
            </div>

            {/* Rendimiento */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
                Rendimiento
              </label>
              <div className="relative">
                <input 
                  type="number" 
                  name="rendimientoKmGal"
                  value={inputs.rendimientoKmGal || ''}
                  onChange={handleChange}
                  placeholder="35"
                  className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[10px] px-4 py-[14px] text-[15px] font-medium font-['Montserrat'] text-[var(--text-primary)] focus:outline-none focus:border-[var(--leap-coral)] focus:shadow-[0_0_0_3px_var(--coral-glow-soft)] transition-all placeholder-[var(--text-tertiary)]"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] font-medium">
                  km/gal
                </span>
              </div>
              <p className="text-[10px] text-[var(--text-tertiary)] mt-2">
                Sedán ~40 · SUV ~30 · Pickup ~25
              </p>
            </div>
          </div>

          {/* Tipo de gasolina */}
          <div>
            <label className="block text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
              Tipo de gasolina
            </label>
            <div className="flex p-1 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[12px] mb-2">
              <button
                type="button"
                onClick={() => handleGasolinaToggle('superior')}
                className={`flex-1 py-2 text-[13px] font-bold rounded-[8px] transition-colors ${
                  inputs.gasolinaTipo === 'superior' 
                    ? 'bg-[var(--leap-white)] text-[var(--leap-black)]' 
                    : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Superior · Q40.49
              </button>
              <button
                type="button"
                onClick={() => handleGasolinaToggle('regular')}
                className={`flex-1 py-2 text-[13px] font-bold rounded-[8px] transition-colors ${
                  inputs.gasolinaTipo === 'regular' 
                    ? 'bg-[var(--leap-white)] text-[var(--leap-black)]' 
                    : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Regular · Q39.49
              </button>
            </div>
            <p className="text-[10px] text-[var(--text-tertiary)]">
              Precios oficiales MEM · abril 2026
            </p>
          </div>

          {/* Precio modificado */}
          {inputs.precioGalon !== PRECIOS_GASOLINA_GT[inputs.gasolinaTipo] && (
            <div>
              <label className="block text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
                Precio gasolina por galón manual
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] font-medium">
                  Q
                </span>
                <input 
                  type="number" 
                  name="precioGalon"
                  value={inputs.precioGalon || ''}
                  onChange={handleChange}
                  step="0.01"
                  className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[10px] pl-8 pr-4 py-[14px] text-[15px] font-medium font-['Montserrat'] text-[var(--text-primary)] focus:outline-none focus:border-[var(--leap-coral)] focus:shadow-[0_0_0_3px_var(--coral-glow-soft)] transition-all placeholder-[var(--text-tertiary)]"
                />
              </div>
            </div>
          )}

          {/* Mantenimiento */}
          <div>
            <label className="block text-[11px] uppercase tracking-[0.1em] font-semibold text-[var(--text-secondary)] mb-2">
              Mantenimiento mensual estimado
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] font-medium">
                Q
              </span>
              <input 
                type="number" 
                name="mantenimientoMes"
                value={inputs.mantenimientoMes || ''}
                onChange={handleChange}
                placeholder="350"
                className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[10px] pl-8 pr-4 py-[14px] text-[15px] font-medium font-['Montserrat'] text-[var(--text-primary)] focus:outline-none focus:border-[var(--leap-coral)] focus:shadow-[0_0_0_3px_var(--coral-glow-soft)] transition-all placeholder-[var(--text-tertiary)]"
              />
            </div>
            <p className="text-[10px] text-[var(--text-tertiary)] mt-2">
              Aceite, filtros, frenos, llantas (promedio mensual)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
