import React from 'react';

export default function CTA() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-16 mb-12">
      <div className="bg-[var(--bg-card)] rounded-[24px] border border-[var(--border-subtle)] p-12 text-center relative overflow-hidden">
        {/* Ligh line on top */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"></div>
        
        <h3 className="text-[32px] font-bold text-[var(--text-primary)] mb-4">
          ¿Listo para hacer el cambio?
        </h3>
        <p className="text-[var(--text-secondary)] mb-8 max-w-xl mx-auto leading-relaxed">
          Agendá una prueba de manejo en nuestro showroom de Avenida Las Américas, Zona 13, Ciudad de Guatemala.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a filter="button"
            href="https://leapmotor.com.gt/#contacto"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-[var(--leap-white)] text-[var(--leap-black)] px-8 py-4 rounded-full font-bold text-[13px] uppercase tracking-[0.05em] transition-colors duration-300 hover:bg-[var(--leap-coral)] hover:text-white"
          >
            Agendar test drive →
          </a>
          <a
            href="https://wa.me/50212345678" /* Placeholder for actual WhatsApp */
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-transparent border border-[var(--leap-white)] text-[var(--leap-white)] px-8 py-4 rounded-full font-bold text-[13px] uppercase tracking-[0.05em] transition-colors duration-300 hover:bg-[var(--leap-white)] hover:text-[var(--leap-black)]"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
