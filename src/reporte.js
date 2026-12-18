/**
 * MiniReto 4 · Reporte de Café Origen.
 * Uso: node src/reporte.js
 */
const { ventas } = require("./datos");
const {
  totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia
} = require("./analitica");

function pesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

function imprimirReporte(registros = ventas, fecha = "2026-09-01") {
  console.log("\n=== CAFÉ ORIGEN · MOTOR DE ANALÍTICA v0.1 ===");
  console.log("\n1. RESUMEN GENERAL");
  console.log("Registros:", registros.length);
  console.log("Ventas válidas:", registros.filter(venta => venta.cantidad > 0).length);
  console.log("Total vendido:", pesos(totalVendido(registros)));
  console.log("Unidades:", unidadesVendidas(registros));
  console.log("Ticket promedio:", pesos(ticketPromedio(registros)));
  const mayor = ventaMayor(registros);
  console.log("Mayor venta:", mayor ? mayor.producto + " · " + pesos(mayor.cantidad * mayor.precio) : "Sin ventas");
  const delDia = ventasDelDia(registros, fecha);
  console.log("Ventas del " + fecha + ":", delDia.length, "·", pesos(totalVendido(delDia)));

  console.log("\n2. VENTAS POR CIUDAD");
  console.table(Object.entries(totalPorCiudad(registros)).map(([ciudad, total]) => ({
    ciudad, total: pesos(total)
  })));

  console.log("\n3. UNIDADES POR PRODUCTO");
  console.table(Object.entries(unidadesPorProducto(registros)).map(([producto, unidades]) => ({
    producto, unidades
  })));

  console.log("\n4. TOP 3 PRODUCTOS POR VALOR");
  console.table(topProductosPorValor(registros, 3).map(([producto, total]) => ({
    producto, total: pesos(total)
  })));
  console.log("=== FIN DEL REPORTE ===\n");
}

if (require.main === module) imprimirReporte();
module.exports = { imprimirReporte, pesos };
