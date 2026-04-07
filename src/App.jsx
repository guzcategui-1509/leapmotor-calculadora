import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ModelSelector from './components/ModelSelector';
import CarForm from './components/CarForm';
import Results from './components/Results';
import CTA from './components/CTA';
import Footer from './components/Footer';

import { PRECIOS_GASOLINA_GT, calcularAhorro } from './lib/calculator';
import { MODELOS } from './lib/models';

function App() {
  const [modeloSeleccionado, setModeloSeleccionado] = useState(null);
  const [inputs, setInputs] = useState({
    vehiculo: '',
    kmMes: '',
    rendimientoKmGal: '',
    gasolinaTipo: 'superior',
    precioGalon: PRECIOS_GASOLINA_GT.superior,
    mantenimientoMes: ''
  });

  // Load first model as default optionally, or leave as null. Leave as null to show empty state in Results.
  
  const resultados = useMemo(() => {
    if (!modeloSeleccionado) return null;
    if (!inputs.kmMes || !inputs.rendimientoKmGal || !inputs.precioGalon) return null;
    
    return calcularAhorro(inputs, modeloSeleccionado);
  }, [inputs, modeloSeleccionado]);

  return (
    <div className="bg-leap-pattern min-h-screen selection:bg-[var(--leap-coral)] selection:text-white">
      <Header />
      
      <main className="pb-16 flex flex-col items-center">
        <Hero />
        
        <ModelSelector 
          modeloSeleccionado={modeloSeleccionado} 
          setModeloSeleccionado={setModeloSeleccionado} 
        />

        <section className="w-full max-w-6xl mx-auto px-6 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 min-h-[500px]">
            <CarForm inputs={inputs} setInputs={setInputs} />
            <Results modeloSeleccionado={modeloSeleccionado} resultados={resultados} inputs={inputs} />
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
