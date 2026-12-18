/** MiniReto 12: tiempos reales del reporte y comparación del cuello de botella. */
const assert = require("node:assert/strict");
const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador");
const { totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia } = require("./analitica");
const { clientesRecurrentes } = require("./recurrentes");
const { clientesRecurrentesSet } = require("./optimizacion");
const { calcularReporte } = require("./reporte");

// Solo el subconjunto de indicadores disponible en el reporte v0.1.
function calcularBase(ventas) {
  return {
    total: totalVendido(ventas), unidades: unidadesVendidas(ventas),
    mayor: ventaMayor(ventas), promedio: ticketPromedio(ventas),
    ciudades: totalPorCiudad(ventas), productos: unidadesPorProducto(ventas),
    top: topProductosPorValor(ventas, 3), dia: ventasDelDia(ventas, "2026-09-01")
  };
}
function medir(fn, datos) {
  const inicio = performance.now();
  const resultado = fn(datos);
  return { resultado, ms: performance.now() - inicio };
}
function compararVersiones() {
  const reportes = [];
  const recurrencias = [];
  for (const n of [10000, 100000]) {
    const datos = generarVentas(n);
    const base = medir(calcularBase, datos);
    const nueva = medir(calcularReporte, datos);
    for (const campo of ["total", "unidades", "mayor", "promedio", "ciudades", "productos", "top", "dia"]) {
      assert.deepEqual(nueva.resultado[campo], base.resultado[campo]);
    }
    reportes.push({ ventas: n, version_01_ms: Number(base.ms.toFixed(2)), version_10_ms: Number(nueva.ms.toFixed(2)) });

    // El informe v0.1 del Día 1 no incluye recurrentes. Para aislar la
    // mejora del MiniReto 9, se mide también el algoritmo cuadrático del Día 2.
    const original = n <= 10000 ? medir(clientesRecurrentes, datos) : null;
    const set = medir(clientesRecurrentesSet, datos);
    if (original) assert.deepEqual(original.resultado.sort(), set.resultado.sort());
    recurrencias.push({ ventas: n, cuadratico_ms: original ? Number(original.ms.toFixed(2)) : null,
      set_ms: Number(set.ms.toFixed(2)), nota: original ? "ambos medidos" : "cuadrático omitido por costo O(n²)" });
  }
  return { reportes, recurrencias };
}

if (require.main === module) {
  const comparacion = compararVersiones();
  console.log("REPORTES: v0.1 mide indicadores originales; v1.0 incluye más funcionalidades.");
  console.table(comparacion.reportes);
  console.log("CUELLO DE BOTELLA: las dos implementaciones reciben los mismos datos.");
  console.table(comparacion.recurrencias);
  console.log("JSON_RESULTADOS=" + JSON.stringify(comparacion));
}
module.exports = { compararVersiones, calcularBase };
