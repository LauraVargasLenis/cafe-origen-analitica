/**
 * MiniReto 12 · Café Origen v1.0.
 * node src/reporte.js          -> 12 ventas originales
 * node src/reporte.js 100000   -> 100.000 ventas generadas
 */
const { performance } = require("node:perf_hooks");
const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const {
  totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia
} = require("./analitica");
const { clientesRecurrentesSet } = require("./optimizacion");
const { catalogo } = require("./catalogo");
const { comboRegalo, productoEstrellaPorCiudad, primerClienteUnico } = require("./comercial");
const { ventasDiarias } = require("./ventas-diarias");
const { mejorSemana, parMasCercano } = require("./ventanas");

function pesos(numero) {
  return "$" + numero.toLocaleString("es-CO", { maximumFractionDigits: 2 });
}

function calcularReporte(registros) {
  return {
    cantidadRegistros: registros.length,
    ventasValidas: registros.filter(venta => venta.cantidad > 0).length,
    total: totalVendido(registros),
    unidades: unidadesVendidas(registros),
    promedio: ticketPromedio(registros),
    mayor: ventaMayor(registros),
    ciudades: totalPorCiudad(registros),
    productos: unidadesPorProducto(registros),
    top: topProductosPorValor(registros, 3),
    dia: ventasDelDia(registros, "2026-09-01"),
    recurrentes: clientesRecurrentesSet(registros),
    estrellas: productoEstrellaPorCiudad(registros),
    regalo: comboRegalo(catalogo, 87000),
    primerUnico: primerClienteUnico(registros),
    semana: mejorSemana(ventasDiarias, 7),
    parPresupuesto: parMasCercano(catalogo, 100000)
  };
}

function imprimirReporte(registros = ventas) {
  const inicio = performance.now();
  const r = calcularReporte(registros);
  console.log("\n=== CAFÉ ORIGEN · ANALÍTICA v1.0 ===");
  console.log("\n1. RESUMEN GENERAL");
  console.log("Registros:", r.cantidadRegistros, "| Compras válidas:", r.ventasValidas);
  console.log("Total vendido:", pesos(r.total), "| Unidades:", r.unidades);
  console.log("Ticket promedio:", pesos(r.promedio));
  console.log("Venta mayor:", r.mayor ? r.mayor.producto + " · " + pesos(r.mayor.cantidad * r.mayor.precio) : "Sin ventas");
  console.log("Resumen del 2026-09-01:", r.dia.length, "compras ·", pesos(totalVendido(r.dia)));

  console.log("\n2. VENTAS POR CIUDAD");
  console.table(Object.entries(r.ciudades).map(([ciudad, total]) => ({ ciudad, total: pesos(total) })));

  console.log("\n3. UNIDADES POR PRODUCTO");
  console.table(Object.entries(r.productos).map(([producto, unidades]) => ({ producto, unidades })));

  console.log("\n4. TOP 3 PRODUCTOS POR VALOR");
  console.table(r.top.map(([producto, total]) => ({ producto, total: pesos(total) })));

  console.log("\n5. CLIENTES RECURRENTES (Set, O(n))");
  console.log("Total:", r.recurrentes.length, "| Ejemplos:", r.recurrentes.slice(0, 10).join(", ") || "Ninguno");

  console.log("\n6. PRODUCTO ESTRELLA POR CIUDAD");
  console.table(Object.entries(r.estrellas).map(([ciudad, producto]) => ({ ciudad, producto })));

  console.log("\n7. COMBO DE REGALO DE $87.000");
  console.log(r.regalo ? r.regalo.map(p => p.producto).join(" + ") : "No existe combinación exacta");
  console.log("Par hasta $100.000:", r.parPresupuesto ? r.parPresupuesto.map(p => p.producto).join(" + ") : "Sin solución");

  console.log("\n8. PRIMER CLIENTE DE UNA SOLA COMPRA");
  console.log(r.primerUnico || "No hay cliente único");

  console.log("\n9. MEJOR SEMANA DEL EJERCICIO (serie de septiembre en miles de COP)");
  console.log(r.semana ? "Día inicial: " + r.semana.diaInicio + " | Total: " + pesos(r.semana.total * 1000) : "Sin suficientes días");
  console.log("\nTiempo total:", (performance.now() - inicio).toFixed(2), "ms");
  console.log("=== FIN DEL REPORTE ===\n");
  return r;
}

if (require.main === module) {
  const argumento = process.argv[2];
  if (argumento !== undefined && (!/^\d+$/.test(argumento) || !Number.isSafeInteger(Number(argumento)))) {
    console.error("Uso: node src/reporte.js [número entero de ventas a generar]");
    process.exitCode = 1;
  } else {
    imprimirReporte(argumento === undefined ? ventas : generarVentas(Number(argumento)));
  }
}
module.exports = { imprimirReporte, calcularReporte, pesos };
