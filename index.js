/**
 * Calculadora de costo de envío (CLI)
 *
 * Reglas del problema:
 * - Costo base: L50.00
 * - Si peso > 5 lb, recargo de L20.00 por cada lb excedente
 * - Si distancia > 50 km, recargo de L10.00 por cada km excedente
 *
 * Fecha estimada de entrega:
 * - Tiempo de procesamiento fijo: 2 días
 * - + 1 día por cada 100 km (redondeo hacia arriba)
 *
 * Parámetros solicitados "como parte del código":
 * - PESO_LB y DISTANCIA_KM definidos en constantes
 *
 * Extra (opcional): si pasas 2 números desde consola (peso y distancia),
 * el programa los usará en lugar de las constantes. Ej:
 *    node index.js 8 120
 */

const dayjs = require('dayjs');

//Parámetros definidos en el código 
const PESO_LB_DEF = 8;     
const DISTANCIA_KM_DEF = 120;

const args = process.argv.slice(2).map(Number);
const pesoLb = Number.isFinite(args[0]) ? args[0] : PESO_LB_DEF;
const distanciaKm = Number.isFinite(args[1]) ? args[1] : DISTANCIA_KM_DEF;

//Validación d entradas =====
if (pesoLb < 0 || distanciaKm < 0) {
  console.error('Error: El peso y la distancia no pueden ser negativos.');
  process.exit(1);
}

//Lógica de costos
const COSTO_BASE = 50.0;

const excesoPeso = Math.max(0, pesoLb - 5);
const recargoPeso = excesoPeso * 20.0;

const excesoDistancia = Math.max(0, distanciaKm - 50);
const recargoDistancia = excesoDistancia * 10.0;

const costoTotal = COSTO_BASE + recargoPeso + recargoDistancia;

//logica de fecha estimada
// Procesamiento: 2 días
const diasProcesamiento = 2;
// Transportede 1 día por cada 100 km
const diasTransporte = Math.ceil(distanciaKm / 100);

const diasTotales = diasProcesamiento + diasTransporte;
const fechaEntrega = dayjs().add(diasTotales, 'day').format('YYYY-MM-DD');

//salida
const fmt = (n) => `L${n.toFixed(2)}`;

console.log(`Peso del paquete: ${pesoLb} lb`);
console.log(`Distancia del envío: ${distanciaKm} km`);
console.log(`Costo base: ${fmt(COSTO_BASE)}`);
console.log(`Recargo por peso: ${fmt(recargoPeso)}`);
console.log(`Recargo por distancia: ${fmt(recargoDistancia)}`);
console.log(`Costo total: ${fmt(costoTotal)}`);
console.log(`Fecha estimada de entrega: ${fechaEntrega}`);