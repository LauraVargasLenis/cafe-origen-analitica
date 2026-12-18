/** MiniReto 11: ventana deslizante y dos punteros. */
function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) return null;
  let maximo = -Infinity;
  let inicio = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) suma += dias[j];
    if (suma > maximo) { maximo = suma; inicio = i; }
  }
  return { total: maximo, diaInicio: inicio + 1 };
}

function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) return null;
  let ventana = 0;
  for (let i = 0; i < k; i++) ventana += dias[i];
  let maximo = ventana;
  let inicio = 0;
  for (let i = k; i < dias.length; i++) {
    ventana += dias[i] - dias[i - k];
    if (ventana > maximo) { maximo = ventana; inicio = i - k + 1; }
  }
  return { total: maximo, diaInicio: inicio + 1 };
}

function parMasCercano(catalogo, presupuesto) {
  if (catalogo.length < 2 || !Number.isFinite(presupuesto)) return null;
  // Los precios pueden venir del catálogo de objetos o como números.
  const ordenados = [...catalogo].sort((a, b) =>
    (typeof a === "number" ? a : a.precio) - (typeof b === "number" ? b : b.precio));
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorTotal = -Infinity;
  let mejorPar = null;
  while (izquierda < derecha) {
    const a = ordenados[izquierda];
    const b = ordenados[derecha];
    const suma = (typeof a === "number" ? a : a.precio) + (typeof b === "number" ? b : b.precio);
    if (suma > presupuesto) {
      derecha--;
    } else {
      if (suma > mejorTotal) { mejorTotal = suma; mejorPar = [a, b]; }
      izquierda++;
    }
  }
  return mejorPar;
}

if (require.main === module) {
  const assert = require("node:assert/strict");
  const { performance } = require("node:perf_hooks");
  const { ventasDiarias } = require("./ventas-diarias");
  const { catalogo } = require("./catalogo");
  console.log("Tres primeras ventanas (7 días):");
  console.table([0, 1, 2].map(inicio => ({ diaInicio: inicio + 1,
    total: ventasDiarias.slice(inicio, inicio + 7).reduce((a, b) => a + b, 0) })));
  const mejor = mejorSemana(ventasDiarias, 7);
  assert.deepEqual(mejor, mejorSemanaBruta(ventasDiarias, 7));
  console.log("Mejor semana:", mejor, "(ventas expresadas en miles de COP)");
  for (const presupuesto of [100000, 140000, 40000]) {
    const par = parMasCercano(catalogo, presupuesto);
    console.log("Presupuesto", presupuesto, "→", par ?
      par.map(x => x.producto).join(" + ") + " = " + par.reduce((s, x) => s + x.precio, 0) : null);
    if (par) assert.ok(par.reduce((s, x) => s + x.precio, 0) <= presupuesto);
  }
  const dias = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
  const inicioB = performance.now();
  const resultadoB = mejorSemanaBruta(dias, 7);
  const tiempoBruta = performance.now() - inicioB;
  const inicioV = performance.now();
  const resultadoV = mejorSemana(dias, 7);
  const tiempoVentana = performance.now() - inicioV;
  assert.deepEqual(resultadoB, resultadoV);
  console.table([{ version: "Bruta", milisegundos: Number(tiempoBruta.toFixed(3)) },
    { version: "Deslizante", milisegundos: Number(tiempoVentana.toFixed(3)) }]);
  console.log("OK: equivalencia en septiembre y 100.000 días de prueba.");
}
module.exports = { mejorSemanaBruta, mejorSemana, parMasCercano };
