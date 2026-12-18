/** MiniReto 10: complementos, frecuencias y primer elemento único. */
function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

function comboRegalo(catalogo, valor) {
  const vistos = new Map();
  for (const producto of catalogo) {
    const complemento = valor - producto.precio;
    if (vistos.has(complemento)) return [vistos.get(complemento), producto];
    // Se guarda la primera referencia por precio para que sean dos artículos distintos.
    if (!vistos.has(producto.precio)) vistos.set(producto.precio, producto);
  }
  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const ciudades = new Map();
  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;
    const ciudad = venta.ciudad.trim().toLowerCase();
    if (!ciudades.has(ciudad)) ciudades.set(ciudad, new Map());
    const conteos = ciudades.get(ciudad);
    conteos.set(venta.producto, (conteos.get(venta.producto) || 0) + 1);
  }
  const estrellas = {};
  for (const [ciudad, conteos] of ciudades) {
    let productoEstrella = null;
    let frecuenciaMaxima = 0;
    for (const [producto, frecuencia] of conteos) {
      // Empate: mantiene el producto que aparece primero para esa ciudad.
      if (frecuencia > frecuenciaMaxima) {
        frecuenciaMaxima = frecuencia;
        productoEstrella = producto;
      }
    }
    estrellas[ciudad] = productoEstrella;
  }
  return estrellas;
}

function primerClienteUnico(ventas) {
  const conteos = new Map();
  for (const venta of ventas) {
    conteos.set(venta.cliente, (conteos.get(venta.cliente) || 0) + 1);
  }
  for (const venta of ventas) {
    if (conteos.get(venta.cliente) === 1) return venta.cliente;
  }
  return null;
}

if (require.main === module) {
  const assert = require("node:assert/strict");
  const { catalogo } = require("./catalogo");
  const { ventas } = require("./datos");
  for (const valor of [87000, 61000, 40000]) {
    const brute = comboRegaloFuerzaBruta(catalogo, valor);
    const rapido = comboRegalo(catalogo, valor);
    assert.equal(Boolean(rapido), Boolean(brute));
    if (rapido) assert.equal(rapido[0].precio + rapido[1].precio, valor);
  }
  assert.equal(primerClienteUnico(ventas), "C04");
  console.log("Combo regalo $87.000:", comboRegalo(catalogo, 87000)?.map(x => x.producto));
  console.log("Combo regalo $61.000:", comboRegalo(catalogo, 61000)?.map(x => x.producto));
  console.log("Combo regalo $40.000:", comboRegalo(catalogo, 40000));
  console.log("Estrellas por ciudad:", productoEstrellaPorCiudad(ventas));
  console.log("Primer cliente único:", primerClienteUnico(ventas));
  console.log("OK: casos, montos y cliente correctos.");
}
module.exports = { comboRegaloFuerzaBruta, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico };
