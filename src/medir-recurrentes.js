const { performance } = require("node:perf_hooks");
const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./recurrentes");

function medirRecurrentes(tamanos = [1000, 2000, 4000, 8000, 16000]) {
  const tabla = [];
  for (const n of tamanos) {
    const datos = generarVentas(n);
    console.time("recurrentes " + n);
    const inicio = performance.now();
    const clientes = clientesRecurrentes(datos);
    const ms = performance.now() - inicio;
    console.timeEnd("recurrentes " + n);
    tabla.push({ n, comparacionesDePares: n * (n - 1) / 2, milisegundos: Number(ms.toFixed(2)), clientes: clientes.length });
  }
  return tabla;
}

if (require.main === module) {
  console.log("Muestra inicial:", clientesRecurrentes(ventas));
  const tabla = medirRecurrentes();
  console.table(tabla);
  const ultima = tabla[tabla.length - 1];
  console.log("Estimaciones cuadráticas desde n = " + ultima.n + " (sin ejecutarlas):");
  console.table([100000, 1000000].map(n => ({
    n, milisegundosEstimados: Math.round(ultima.milisegundos * (n / ultima.n) ** 2)
  })));
}
module.exports = { medirRecurrentes };
