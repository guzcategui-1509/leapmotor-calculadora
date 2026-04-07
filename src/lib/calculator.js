// Constantes del mercado guatemalteco (verificadas abril 2026 — fuente MEM)
export const PRECIOS_GASOLINA_GT = {
  superior: 40.49,  // Q por galón
  regular: 39.49    // Q por galón
};

export const TARIFA_ELECTRICA_GT = 1.50;     // Q por kWh residencial promedio
export const PCT_MODO_ELECTRICO_REEV = 0.85; // 85% del tiempo en modo eléctrico (uso urbano)
export const REDUCCION_MANTENIMIENTO_EV = 0.6; // 60% menos mantenimiento (sin aceite, sin filtros)

export function calcularAhorro(inputs, modelo) {
  const { kmMes, rendimientoKmGal, precioGalon, mantenimientoMes } = inputs;

  // 1. Costo del carro actual
  const galonesMes = kmMes / rendimientoKmGal;
  const gastoGasolinaMes = galonesMes * precioGalon;
  const costoActualTotal = gastoGasolinaMes + (mantenimientoMes || 0);

  // 2. Costo del Leapmotor
  let costoEnergiaLeapmotor;
  let detalleCalculo;

  if (!modelo.esREEV) {
    // 100% eléctrico (TEO)
    const kwhMes = kmMes * modelo.consumoKwhKm;
    costoEnergiaLeapmotor = kwhMes * TARIFA_ELECTRICA_GT;
    detalleCalculo = `${kwhMes.toFixed(0)} kWh × Q${TARIFA_ELECTRICA_GT}/kWh`;
  } else {
    // REEV: 85% eléctrico + 15% combustible
    const kmElectrico = kmMes * PCT_MODO_ELECTRICO_REEV;
    const kmCombustible = kmMes * (1 - PCT_MODO_ELECTRICO_REEV);
    const kwhMes = kmElectrico * modelo.consumoKwhKm;
    const galonesReev = kmCombustible / modelo.consumoKmGal;
    costoEnergiaLeapmotor = (kwhMes * TARIFA_ELECTRICA_GT) + (galonesReev * precioGalon);
    detalleCalculo = `85% modo eléctrico + 15% combustible`;
  }

  const mantenimientoLeapmotor = (mantenimientoMes || 0) * (1 - REDUCCION_MANTENIMIENTO_EV);
  const costoLeapmotorTotal = costoEnergiaLeapmotor + mantenimientoLeapmotor;

  // 3. Ahorro
  const ahorroMes = costoActualTotal - costoLeapmotorTotal;

  return {
    costoActualTotal,
    gastoGasolinaMes,
    galonesMes,
    costoLeapmotorTotal,
    costoEnergiaLeapmotor,
    mantenimientoLeapmotor,
    detalleCalculo,
    ahorroMes,
    ahorroAnual: ahorroMes * 12,
    ahorro5anos: ahorroMes * 60
  };
}
