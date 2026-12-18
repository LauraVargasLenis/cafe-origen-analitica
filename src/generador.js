/** MiniReto 5: datos de prueba con la misma estructura de datos.js. */
const productos = [
  { nombre: "Origen Nariño 250 g", precio: 26000 },
  { nombre: "Origen Huila 500 g", precio: 42000 },
  { nombre: "Origen Sierra 500 g", precio: 45000 },
  { nombre: "Prensa francesa", precio: 95000 },
  { nombre: "Molino manual", precio: 120000 }
];
const ciudades = ["Medellín", "medellín", "Bogotá", "Cali", "Pereira"];

function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("n debe ser un entero no negativo");
  const ventas = [];
  const numeroClientes = Math.max(1, Math.floor(n / 3));
  for (let i = 0; i < n; i++) {
    const producto = productos[Math.floor(Math.random() * productos.length)];
    const ciudad = ciudades[Math.floor(Math.random() * ciudades.length)];
    const cantidad = Math.floor(Math.random() * 5) + 1;
    const cliente = "C" + String(Math.floor(Math.random() * numeroClientes) + 1).padStart(5, "0");
    const dia = String((i % 30) + 1).padStart(2, "0");
    ventas.push({ id: i + 1, fecha: "2026-09-" + dia, cliente,
      producto: producto.nombre, ciudad, cantidad, precio: producto.precio });
  }
  return ventas;
}
module.exports = { generarVentas };
