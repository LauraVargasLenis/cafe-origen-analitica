const assert = require("node:assert/strict");
const { performance } = require("node:perf_hooks");
const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./recurrentes");
const { clientesRecurrentesSet, clientesRecurrentesMap } = require("./optimizacion");

function ordenar(resultado) { return [...resultado].sort(); }
function medir(fn, registros) {
  const inicio = performance.now();
  const resultado = fn(registros);
  return { ms: Number((performance.now() - inicio).toFixed(3)), resultado };
}

function comparar() {
  const pequeno = ordenar(clientesRecurrentes(ventas));
  assert.deepEqual(ordenar(clientesRecurrentesSet(ventas)), pequeno);
  assert.deepEqual(ordenar(clientesRecurrentesMap(ventas)), pequeno);
  const generado = generarVentas(5000);
  const referencia = ordenar(clientesRecurrentes(generado));
  assert.deepEqual(ordenar(clientesRecurrentesSet(generado)), referencia);
  assert.deepEqual(ordenar(clientesRecurrentesMap(generado)), referencia);
  const tabla = [];
  for (const n of [1000, 10000, 100000]) {
    const registros = generarVentas(n);
    const original = n <= 10000 ? medir(clientesRecurrentes, registros) : null;
    const set = medir(clientesRecurrentesSet, registros);
    const map = medir(clientesRecurrentesMap, registros);
    assert.deepEqual(ordenar(set.resultado), ordenar(map.resultado));
    if (original) assert.deepEqual(ordenar(original.resultado), ordenar(map.resultado));
    tabla.push({ n, original_ms: original ? original.ms : "no ejecutado", set_ms: set.ms, map_ms: map.ms });
  }
  return tabla;
}

if (require.main === module) {
  console.log("Clientes recurrentes de la muestra:", ordenar(clientesRecurrentesSet(ventas)));
  console.log("Coincidencia exacta: muestra real y 5.000 ventas generadas: OK");
  console.table(comparar());
}
module.exports = { comparar };
