/** MiniReto 7: cuatro recorridos/varios arreglos frente a uno sin arreglos extra. */
function totalCiudadCadena(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  return ventas
    .map(venta => ({ ...venta, ciudad: venta.ciudad.trim().toLowerCase() }))
    .filter(venta => venta.cantidad > 0 && venta.ciudad === buscada)
    .map(venta => venta.cantidad * venta.precio)
    .reduce((suma, subtotal) => suma + subtotal, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = ciudad.trim().toLowerCase();
  let total = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0 && venta.ciudad.trim().toLowerCase() === buscada) {
      total += venta.cantidad * venta.precio;
    }
  }
  return total;
}

if (require.main === module) {
  const assert = require("node:assert/strict");
  const { generarVentas } = require("./generador");
  const datos = generarVentas(10000);
  for (const ciudad of ["Medellín", "Bogotá", "Cali", "Pereira", " NUNCA "]) {
    assert.equal(totalCiudadCadena(datos, ciudad), totalCiudadUnaPasada(datos, ciudad));
  }
  console.log("OK: ambas versiones coinciden en 10.000 ventas.");
  console.table([
    { version: "Cadena", recorridos: 4, arreglosIntermedios: 3, tiempo: "O(n)", espacio: "O(n)" },
    { version: "Una pasada", recorridos: 1, arreglosIntermedios: 0, tiempo: "O(n)", espacio: "O(1)" }
  ]);
}
module.exports = { totalCiudadCadena, totalCiudadUnaPasada };
