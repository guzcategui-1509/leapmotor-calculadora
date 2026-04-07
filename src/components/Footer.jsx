import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full pb-12 px-6">
      <div className="max-w-4xl mx-auto text-center text-[11px] font-medium text-[var(--text-tertiary)] leading-[1.8]">
        <p className="mb-1">
          <strong className="text-[var(--text-secondary)] font-semibold">Leapmotor Guatemala</strong> · Respaldado por Continental Motores
        </p>
        <p className="mb-4">
          Avenida Las Américas 18-62, Zona 13, Ciudad de Guatemala
        </p>
        <p className="opacity-75">
          "Cálculos basados en tarifa eléctrica residencial promedio Q1.50/kWh y precios oficiales MEM. Los valores son estimaciones referenciales."
        </p>
      </div>
    </footer>
  );
}
