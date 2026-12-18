# Café Origen · Informe de rendimiento v0.2

## Alcance de la medición

Versión base del Día 1 (MiniRetos 1–4), herramientas del Día 2 (MiniRetos 5–7) y diagnóstico previo a la optimización. Se utiliza Node.js, sin dependencias externas. `node src/medir.js` cuenta operaciones; `node src/medir-recurrentes.js` mide milisegundos. Las mediciones fluctúan según el hardware, la carga y los datos aleatorios; una proyección **no** es una ejecución.

`n` = registros, `c` = ciudades distintas, `p` = productos distintos, `d` = ventas en un día, `r` = clientes que repiten.

## Complejidad del motor

| Función | Función de negocio | Tiempo | Memoria extra | Justificación / evidencia con 10.000 ventas |
|---|---|---|---|---|
| `valorVenta` | Subtotal de una venta | O(1) | O(1) | Una multiplicación. |
| `totalVendido` | Ingreso total | O(n) | O(1) | Un ciclo; versión instrumentada: 10.000 visitas. |
| `unidadesVendidas` | Unidades despachadas | O(n) | O(1) | Un ciclo y un acumulador. |
| `ventaMayor` | Venta de mayor monto | O(n) | O(1) | Un ciclo; versión instrumentada: 10.000 visitas. |
| `ticketPromedio` | Total / compras válidas | O(n) | O(1) | Ciclo, suma y contador; 0 si no hay ventas. |
| `ventasPorCiudad` | Ingreso de una ciudad | O(n) | O(1) | Un ciclo con normalización y comparación. |
| `totalVendidoM` | Ingreso con métodos | O(n) | O(n) | `filter`, `map`, `reduce` crean dos arreglos. |
| `unidadesVendidasM` | Unidades con métodos | O(n) | O(n) | Filtrado y transformación crean arreglos. |
| `ventasPorCiudadM` | Ingreso por ciudad con métodos | O(n) | O(n) | Tres recorridos, dos arreglos temporales. |
| `totalPorCiudad` | Acumular por ciudad | O(n) | O(n+c) | Filtra, agrupa en diccionario; versión instrumentada: 10.000 visitas en un ciclo. |
| `unidadesPorProducto` | Unidades por artículo | O(n) | O(n+p) | Filtra y agrupa por clave de producto. |
| `topProductosPorValor` | Ranking de productos | O(n+p log p) | O(n+p) | Agrupa p productos y los ordena. |
| `ventasDelDia` | Compras en una fecha | O(n) | O(d) | Filtro que retorna un nuevo arreglo. |
| `primeraVenta` | Obtener primer registro | O(1) | O(1) | Una lectura; 1 operación medida con n=10.000. |
| `clientesRecurrentes` | Clientes que compran más de una vez | **O(n²)** | O(r) | Dos bucles anidados, `includes` para evitar duplicados. |
| `totalCiudadCadena` | Total de ciudad usando métodos | O(n) | O(n) | Cuatro recorridos y tres arreglos intermedios. |
| `totalCiudadUnaPasada` | Total de ciudad en un ciclo | O(n) | O(1) | Una pasada sin nuevos arreglos. |

## Evidencia de operaciones del MiniReto 5

| Registros | Total vendido | Mayor venta | Total por ciudad | Primera venta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 100 | 100 | 1 |
| 1.000 | 1.000 | 1.000 | 1.000 | 1 |
| 10.000 | 10.000 | 10.000 | 10.000 | 1 |
| 100.000 | 100.000 | 100.000 | 100.000 | 1 |

Contamos **una visita a un registro** por operación. La tabla no representa instrucciones de CPU ni milisegundos.

## Evidencia de tiempos del MiniReto 6

| n | Pares comparados | Tiempo observado (ms) |
|---:|---:|---:|
| 1.000 | 499.500 | 6,67 |
| 2.000 | 1.999.000 | 14,73 |
| 4.000 | 7.998.000 | 69,68 |
| 8.000 | 31.996.000 | 230,18 |
| 16.000 | 127.992.000 | 901,84 |

**Proyección a 1.000.000:** tomando 901,84 ms con 16.000, el factor cuadrático es `(1.000.000 / 16.000)^2 = 3.906,25`; la estimación es **3.522,81 segundos** (aprox. 58,7 minutos), *no ejecutados*. Es aproximada porque el tiempo del sistema y el tamaño de la lista `recurrentes` también influyen.

## Riesgos, ordenados por prioridad

1. **Crítico:** `clientesRecurrentes`, O(n²), no escala a 100.000 ni 1.000.000 de ventas; comparaciones crecen con el cuadrado.
2. **Medio:** `totalCiudadCadena` y versiones `...M` crean arreglos temporales O(n); presión sobre recolector de basura y memoria.
3. **Medio-bajo:** `topProductosPorValor` ordena la lista de productos O(p log p), normalmente mucho menor que n; conviene conservarla.
4. **Bajo:** los indicadores basados en una pasada O(n) necesitan leer los datos para calcular resultados exactos.

## Plan de optimización (sin implementar todavía en v0.2)

**Objetivo:** reemplazar los dos bucles de clientes recurrentes. El trabajo repetido consiste en volver a comparar cada venta con todas las ventas posteriores. Se puede usar un `Set` para conservar identificadores vistos y otro para recurrentes, o un `Map` para contar compras por cliente. La búsqueda esperada en `Set`/`Map` es O(1) por acceso, lo que reduce el tiempo total esperado a O(n), a cambio de O(u) memoria adicional para u clientes únicos. Validar equivalencia sobre 12 y 5.000 ventas, y comparar tiempo en 1.000/10.000/100.000.

**Decisión de arquitectura:** para agregados por ciudad que se consultan continuamente, preferir un acumulado por ciudad en una pasada en lugar de recalcular filtros independientes, y documentar el uso de memoria.

## Revisión técnica

Se recomienda que otra persona reproduzca los scripts y revise: casos vacíos, entrada con cantidad cero, comparación de complejidad y proyección. **La revisión por un compañero está pendiente**; no se registra como realizada.
