# Café Origen · Motor de analítica v1.0 ☕

Motor de analítica de ventas en JavaScript con Node.js, construido a lo largo de los **12 MiniRetos de RIWI**. Usa 12 ventas de muestra y genera hasta 100.000 o más registros para realizar mediciones. Las funciones utilizadas en el reporte final no hacen búsquedas cuadráticas de clientes.

## Ejecución

Requisito: Node.js 18 o superior. No se requieren dependencias externas.

```bash
node src/reporte.js          # Reporte de las 12 ventas
node src/reporte.js 100000   # Reporte de 100.000 ventas
npm test                     # Pruebas automáticas
node src/comparar-versiones.js
```

### Otros ejercicios y mediciones

```bash
node src/explorar.js
node src/verificar.js
node src/medir.js
node src/medir-recurrentes.js
node src/memoria.js
node src/comparar-recurrentes.js
node src/comercial.js
node src/ventanas.js
```

## Preguntas que responde

1. Ingresos, unidades, ticket promedio y venta mayor.
2. Resumen de compras de un día y totales por ciudad.
3. Unidades y ranking de ingresos por producto.
4. Clientes recurrentes en tiempo lineal con Set.
5. Producto estrella de cada ciudad por frecuencia de aparición.
6. Combinación de productos para un regalo de $87.000 y par cercano al presupuesto de $100.000.
7. Primer cliente que aparece una sola vez en el histórico.
8. Mejor semana de siete días consecutivos en la serie de septiembre del ejercicio.

## Estructura

Los archivos originales `src/datos.js`, `src/analitica.js`, `src/explorar.js` y `src/verificar.js` se conservan. `src/reporte.js` integra los análisis. `src/generador.js`, `src/medir.js`, `src/recurrentes.js`, `src/medir-recurrentes.js`, `src/memoria.js`, `src/optimizacion.js` y `src/comparar-recurrentes.js` aportan pruebas de rendimiento. `src/catalogo.js`, `src/comercial.js`, `src/ventas-diarias.js` y `src/ventanas.js` implementan los MiniRetos comerciales. `test/pruebas.js` comprueba valores y casos borde.

## Datos y decisiones

- La fuente de 12 registros no se modifica; `cantidad = 0` no se cuenta como compra válida.
- Para ciudades se aplica `trim().toLowerCase()`.
- Las listas vacías devuelven 0 o null de forma explícita.
- Las salidas de Set/Map pueden diferir en orden, por eso las pruebas de igualdad de grupos ordenan primero.
- La mejor semana utiliza la serie fija de 30 días del MiniReto 11 (en miles de COP), no las ventas aleatorias del generador.
- El algoritmo cuadrático `clientesRecurrentes` se conserva exclusivamente para las mediciones y **no se utiliza en el reporte v1.0**.

## Documentación

Consulta [bitacora.md](bitacora.md) para la explicación de cada MiniReto y [RENDIMIENTO.md](RENDIMIENTO.md) para el análisis Big O, tiempos, riesgos y comparación de versiones. El historial de Git incluye un commit específico por MiniReto.
