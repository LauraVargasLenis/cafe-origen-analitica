/** MiniReto 5: operaciones (no milisegundos) realizadas por las funciones. */
const { generarVentas } = require("./generador");

function totalVendidoConteo(ventas, contador = { operaciones: 0 }) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones++;
    if (venta.cantidad > 0) total += venta.cantidad * venta.precio;
  }
  return total;
}

function ventaMayorConteo(ventas, contador = { operaciones: 0 }) {
  let mayor = null;
  let maximo = 0;
  for (const venta of ventas) {
    contador.operaciones++;
    const total = venta.cantidad * venta.precio;
    if (venta.cantidad > 0 && total > maximo) {
      maximo = total;
      mayor = venta;
    }
  }
  return mayor;
}

function totalPorCiudadConteo(ventas, contador = { operaciones: 0 }) {
  const totales = {};
  for (const venta of ventas) {
    contador.operaciones++;
    if (venta.cantidad <= 0) continue;
    const ciudad = venta.ciudad.trim().toLowerCase();
    totales[ciudad] = (totales[ciudad] || 0) + venta.cantidad * venta.precio;
  }
  return totales;
}

function primeraVenta(ventas, contador = { operaciones: 0 }) {
  if (ventas.length) contador.operaciones++;
  return ventas.length ? ventas[0] : null;
}

function medirOperaciones(n) {
  const ventas = generarVentas(n);
  const funciones = [totalVendidoConteo, ventaMayorConteo, totalPorCiudadConteo, primeraVenta];
  const resultados = { n };
  for (const fn of funciones) {
    const contador = { operaciones: 0 };
    fn(ventas, contador);
    resultados[fn.name] = contador.operaciones;
  }
  return resultados;
}

if (require.main === module) {
  const tabla = [100, 1000, 10000, 100000].map(medirOperaciones);
  console.log("Operaciones contadas (una visita o comparación por elemento):");
  console.table(tabla);
  console.log("Clasificación: tres recorridos O(n); primeraVenta O(1).");
}
module.exports = { medirOperaciones, totalVendidoConteo, ventaMayorConteo, totalPorCiudadConteo, primeraVenta };
