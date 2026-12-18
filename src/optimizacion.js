/** MiniReto 9: reemplazar la búsqueda cuadrática por Set y Map. */
function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();
  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) recurrentes.add(venta.cliente);
    else vistos.add(venta.cliente);
  }
  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const conteos = new Map();
  for (const venta of ventas) {
    conteos.set(venta.cliente, (conteos.get(venta.cliente) || 0) + 1);
  }
  return conteos;
}

function clientesRecurrentesMap(ventas) {
  const conteos = comprasPorCliente(ventas);
  const recurrentes = [];
  for (const [cliente, cantidad] of conteos) {
    if (cantidad > 1) recurrentes.push(cliente);
  }
  return recurrentes;
}
module.exports = { clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap };
