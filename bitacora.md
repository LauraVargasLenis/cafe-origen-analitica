#__________________________________________________________________________________________
Diccionario de datos

1. id
    a. tipo: number
    b. registro de venta

2. fecha
    a. tipo: string
    b. fecha de la venta

3. cliente
    a. tipo: string
    b. identificación de los clientes

4. producto
    a. tipo: string
    b. descripción del producto vendido

5. ciudad
    a. tipo: string
    b. origen de la compra

6. cantidad
    a. tipo: number
    b. precio unitario del producto

#_______________________________________________________________________________
CASOS BORDE DETECTADOS

1. Ciudades: se encuentra escrito Medellín y medellín
2. Cantidades:En el registro 8, se encuentra cantidad = 0
3. Clientes: Dado que medellín no cuenta con la misma estructura se le asignó a otro cliente, Medellín C01 y medellín C04

#________________________________________________________________________________
CICLOS

1. Cuánto se vendió en total?
    a. inicio
        const total = 0

        f


# Bitácora de Análisis - Café Origen v0.1

## 1. Diccionario de datos (Minirreto 1)

| Propiedad | Tipo de dato | Significado |
| :--- | :--- | :--- |
| id | number | Identificador único de cada registro de venta. | 1 |
| fecha | string | Fecha de la venta en formato AAAA-MM-DD. | "2026-09-01" |
| cliente | string | Código de identificación del cliente. | "C01" |
| producto | string | Nombre y presentación del producto comercializado. | "Origen Huila 500 g" |
| ciudad | string | Ciudad en la que se registró la venta. | "Medellín" |
| cantidad | number | Número de unidades registradas en la venta. | 2 |
| precio | number | Precio unitario del producto en pesos colombianos. | 42000 |

---

## 2. Casos borde detectados en los datos (Minirreto 1)

### Hallazgo 1: Diferencias de mayúsculas en el nombre de una ciudad
- **Descripción**: En el registro 5, la ciudad aparece como "medellín", mientras que en los registros 1, 4 y 11 aparece como "Medellín". Una comparación directa podría dejar el registro 5 fuera del total de Medellín
- **¿Cómo se debe tratar en el análisis?**:Aplicar .trim().toLowerCase() tanto a la ciudad buscada como a la ciudad de cada registro. Así, una búsqueda como "  MEDELLÍN  " incluye las cuatro ventas y devuelve $356.000 COP, igual que la suma manual

### Hallazgo 2: Registro con cantidad igual a cero
- **Descripción**: El registro 8, de Cali, tiene cantidad: 0 y precio: 42000. Su subtotal es $0 COP, pero si se cuenta como compra, cambia el ticket promedio
- **¿Cómo se debe tratar en el análisis?**: Conservar el registro en los datos originales y aplicar la condición venta.cantidad > 0 al calcular los indicadores de ventas válidas. Así se cuentan 11 compras válidas y el ticket esperado es $985.000 ÷ 11 = $89.545,45 COP. Tu función ya suma y cuenta esas compras, pero necesita devolver la división después del ciclo

---

## 3. Patrones con ciclos manuales (Minirreto 2)

- **`totalVendido(ventas)`**:
  - INICIO
        Recibir un objeto venta.
        Multiplicar la cantidad por el precio.
        Retornar el valor obtenido.
    FIN
- **`totalUnidades(ventas)`**:
  - INICIO
        Inicializar totalUnd en 0.

        PARA CADA venta EN ventas:
            SI cantidad > 0:
                Sumar la cantidad a totalUnd.
            FIN SI
        FIN PARA

        Retornar totalUnd.
    FIN
- **`ventaMayorValor(ventas)`**:
  - INICIO
        Inicializar mayorValor en 0.
        Inicializar mayorRegistro en null.

        PARA CADA venta EN ventas:
            SI cantidad > 0:
                Calcular el valor de la venta.

                SI valorVenta > mayorValor:
                    Actualizar mayorValor.
                    Guardar el registro completo en mayorRegistro.
                FIN SI
            FIN SI
        FIN PARA

        Retornar mayorRegistro.
    FIN
- **`ventasDeCiudad(ventas, ciudad)`**:
  - INICIO
        Inicializar total en 0.
        Normalizar el nombre de la ciudad buscada.

        PARA CADA venta EN ventas:
            Normalizar el nombre de la ciudad de la venta.

            SI cantidad > 0 Y las ciudades coinciden:
                Sumar el valor de la venta al total.
            FIN SI
        FIN PARA

        Retornar total.
    FIN

---

## 4. Del ciclo al método: Preguntas de transformación y agrupación (Minirreto 3)
Para totalVendidoM(ventas)

- **¿Qué filtro? (`.filter`)**: Los registros cuya cantidad es mayor que 0
- **¿Qué transformo? (`.map`)**: Cada objeto de venta en su subtotal monetario mediante map() y valorVenta()
- **¿Qué reduzco / acumulo? (`.reduce`)**: Los subtotales
- **¿Cómo agrupo en un diccionario?**: N/A
- **¿Cómo ordeno sin modificar el arreglo original? (`.sort`)**: N/A

---

## 5. Verificación del reporte y pureza de funciones (Minirreto 4)

- **¿Cómo comprobaste que el arreglo `ventas` original no fue modificado?**:
- **Comando para ejecutar el reporte**:


### MiniReto 4: depuración e integración del informe v0.1

- **Error reproducido:** el reporte anterior importaba `totalUnidades`, `ventaMayorValor`, `ventasDeCiudad` y otras funciones no exportadas por `analitica.js`. Síntoma: `TypeError: totalUnidades is not a function`. Hipótesis: la plantilla tenía nombres diferentes. Prueba: inspeccionar las exportaciones reales. Causa: desacople entre módulos. Corrección: importar `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `totalPorCiudad`, `unidadesPorProducto` y `topProductosPorValor`.
- **Error del día vacío:** si se divide un total entre cero compras válidas, aparece `NaN`. Prueba: `ticketPromedio([])` y `ventasDelDia(ventas, "2026-10-01")`; corrección: el ticket retorna 0 y el día vacío suma 0. No se imprimen valores `undefined`.
- **Comando:** `node src/reporte.js`. Cuatro secciones: resumen general, ventas por ciudad, unidades por producto y ranking.
- **Traza manual:** suma de ventas $985.000; 21 unidades; 11 compras válidas; Medellín $356.000; ticket = 985.000 / 11 = $89.545,45. El dato original con cantidad cero permanece intacto.

### MiniReto 5: generador y medición de operaciones (v0.2)

**Predicción antes de medir:** si `n` se multiplica por 10, las operaciones de `totalVendidoConteo`, `ventaMayorConteo` y `totalPorCiudadConteo` se multiplicarán por 10 (O(n)). `primeraVenta` usa un solo acceso y su costo es O(1).

| n | Total | Mayor | Por ciudad | Primera |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 100 | 100 | 100 | 1 |
| 1.000 | 1.000 | 1.000 | 1.000 | 1 |
| 10.000 | 10.000 | 10.000 | 10.000 | 1 |
| 100.000 | 100.000 | 100.000 | 100.000 | 1 |

**Comparación:** los resultados confirman crecimiento lineal frente a constante. Generador: cantidades aleatorias entre 1 y 5, clientes repetidos en torno a n/3, ciudades y productos fijos, IDs únicos.
Comandos: `node src/medir.js`. Las funciones reciben el contador como objeto por referencia.

### MiniReto 6: diagnóstico de clientes recurrentes O(n²)

**Traza de 5 ventas:** para C01, C02, C01, C03, C02, el ciclo compara los pares (0,1), (0,2), (0,3), (0,4), (1,2), (1,3), (1,4), (2,3), (2,4), (3,4): **10** comparaciones. El resultado es C01 y C02, una sola vez cada uno.

**Muestra de 12 ventas:** C01, C02 y C03.

**Predicción:** si n se duplica, el número de pares pasa de n(n-1)/2 a 2n(2n-1)/2, casi cuatro veces más. El `includes` dentro del doble ciclo añade otro recorrido; en el peor caso formal puede elevar el costo por encima de O(n²) si crece la lista de recurrentes. El cuello principal ya es el doble ciclo y la optimización eliminará tanto las comparaciones como la búsqueda lineal.

**Prueba:** `node src/medir-recurrentes.js`. Se miden 1.000, 2.000, 4.000, 8.000 y 16.000 registros; las estimaciones para 100.000 y 1.000.000 se calculan desde la última medición, sin ejecutar tamaños excesivos. `console.time` y `console.timeEnd` verifican duración real.

### MiniReto 7: tiempo, memoria y métodos encadenados

`totalCiudadCadena` normaliza ciudades con `map`, selecciona válidas con `filter`, transforma subtotales con otro `map` y los suma con `reduce`: cuatro pasadas O(n), tres arreglos intermedios O(n) de memoria adicional. `totalCiudadUnaPasada` hace un solo `for...of`: una pasada O(n) y O(1) espacio extra. Ambas coinciden para 10.000 ventas (y caso ciudad inexistente).

**¿Por qué O(4n) = O(n)?** Big O ignora constantes, pero para una misma plataforma cuatro pasadas pueden costar más tiempo y memoria.

| Función | Tiempo | Espacio extra |
| --- | --- | --- |
| valorVenta, primeraVenta | O(1) | O(1) |
| totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, ventasDelDia | O(n) | O(1), salvo ventasDelDia O(n) por el resultado |
| totalVendidoM, unidadesVendidasM, ventasPorCiudadM | O(n) | O(n) |
| totalPorCiudad, unidadesPorProducto | O(n) | O(u) por grupos únicos |
| topProductosPorValor | O(n + p log p) | O(p+n) |
| clientesRecurrentes (versión de diagnóstico) | O(n²) por pares; includes podría añadir costo | O(u) |
| totalCiudadCadena | O(n) | O(n) |
| totalCiudadUnaPasada | O(n) | O(1) |

**Decisión:** dejar `totalCiudadUnaPasada` como versión preferida de totalCiudad por su ahorro de arreglos temporales y claridad.
Prueba: `node src/memoria.js`.

### MiniReto 8: versión v0.2 e informe de rendimiento

Se consolidaron las funciones del Día 1 y las herramientas de los MiniRetos 5–7 en `RENDIMIENTO.md`: tabla de complejidades temporal/espacial, mediciones de 10.000 ventas, extrapolación a 1.000.000, riesgos y plan de optimización. La medición de tiempos corresponde al entorno de prueba local; los equipos pueden reportar valores diferentes.

**Observación para revisión de otro compañero:** corroborar el alcance de la complejidad de `clientesRecurrentes`, ya que `includes` introduce un recorrido adicional que puede elevar su costo de peor caso. Revisión humana pendiente.

### MiniReto 9: clientes recurrentes en tiempo lineal

**Problema:** entrada: ventas con identificadores de cliente; salida: clientes que aparecen en más de una compra, sin duplicados; casos borde: lista vacía, todos únicos, todos iguales, cambio del orden; restricción: identificar en tiempo lineal.

**Solución de fuerza bruta:** comparar cada venta con posteriores usando dos bucles O(n²), con `includes` potencialmente más costoso.

**Optimización:** `clientesRecurrentesSet` usa `vistos` y `recurrentes`; cada cliente se consulta/añade en O(1) esperado, por lo que tiempo O(n), espacio O(u). Alternativa `comprasPorCliente` usa `Map` de frecuencias y `clientesRecurrentesMap` filtra los conteos O(n+u).

**Validación:** al ordenar los resultados, las tres versiones coinciden en 12 ventas (C01, C02, C03) y en 5.000 aleatorias. `node src/comparar-recurrentes.js` mide 1.000, 10.000 y 100.000 ventas. Se omite la versión cuadrática con 100.000 por costo. **Intercambio:** mayor memoria adicional O(u) a cambio de evitar comparar pares. La v1.0 usa Set.

### MiniReto 10: complementos y frecuencias con Map

1. `comboRegaloFuerzaBruta` recorre parejas distintas O(p²). `comboRegalo` consulta el complemento `valor - precio` en un `Map` durante una sola pasada, O(p) tiempo esperado y O(p) espacio. Con $87.000 devuelve Origen Huila 500 g ($42.000) + Origen Sierra 500 g ($45.000). Con $61.000 retorna null; con $40.000 devuelve filtros ($18.000) si existiera otro de $22.000, pero el catálogo real no tiene esa pareja y retorna null.
2. `productoEstrellaPorCiudad`: Map de ciudad a Map de frecuencias por producto, ignorando cantidad cero. Se cuenta aparición por venta, no unidades. En empates conserva el primer producto visto en esa ciudad, por orden de entrada. Tiempo O(n+g); espacio O(g).
3. `primerClienteUnico`: primera pasada Map de frecuencias, segunda pasada conserva orden original; devuelve C04 para la muestra de 12. O(n) tiempo y O(u) espacio. En arreglo vacío devuelve null.

**Traza del combo 87.000:** vistos 26.000; llega 42.000, busca 45.000 (no); llega 45.000, busca 42.000 (sí). Un único recorrido.

Prueba: `node src/comercial.js`. Se contemplan sin combinación, empate de frecuencias y arreglo vacío.

### MiniReto 11: ventana deslizante y dos punteros

**Mejor semana:** fuerza bruta `mejorSemanaBruta(dias,k)` suma cada ventana desde cero, O(nk). `mejorSemana(dias,k)` suma la primera y luego, al desplazar, resta el valor que sale y suma el que entra: O(n), O(1) espacio adicional. Devuelve `{ total, diaInicio }` con índice de inicio basado en 1. Se conserva el primer resultado si hay empate. Si k no es válido o excede días, ambas devuelven null.

**Traza de tres primeras ventanas, k = 7:** [1..7] = 3.230; [2..8] = 3.210 (3.230-320+300); [3..9] = 3.090 (3.210-410+290), en miles de pesos. Se prueba equivalencia de ambas versiones sobre septiembre y 100.000 días aleatorios.

**Presupuesto:** `parMasCercano` copia y ordena precios O(p log p); recorre con dos punteros desde los extremos O(p). Si la suma supera presupuesto, retrocede el derecho; si cabe, registra mejor par y avanza el izquierdo. O(p) espacio extra. No devuelve montos mayores al presupuesto, y null cuando no existe solución (por ejemplo $40.000 con el catálogo actual).

Comando: `node src/ventanas.js`. Los costos incluyen la ordenación sin mutar el catálogo.

### MiniReto 12: integración final Café Origen v1.0

El reporte se amplió a nueve secciones: resumen general, ciudades, unidades por producto, ranking de productos, clientes recurrentes, producto estrella por ciudad, combo de regalo y par para presupuesto, primer cliente único y mejor semana. `process.argv[2]` permite generar n ventas para medir el rendimiento sin tocar los 12 datos originales.

**Comandos:** `node src/reporte.js`, `node src/reporte.js 100000`, `node src/comparar-versiones.js`, `npm test`.

**Pruebas:** muestra total de $985.000, 21 unidades, 11 compras válidas, caso día vacío, Medellín normalizado a $356.000, cliente único C04, regalo de $87.000, mejor semana desde el día 24 con 3.670 miles de pesos, presupuesto máximo y conservación de las ventas originales. Todos los scripts y pruebas del ZIP local se ejecutaron sin errores.

**Corrección sobre la nota del MiniReto 10:** el catálogo SÍ permite una combinación de $61.000: Origen Nariño 250 g ($26.000) + Taza de cerámica ($35.000); la nota anterior que decía 'sin solución' era incorrecta. El ejemplo de $40.000 sí carece de solución.

**Resumen de la semana:** MiniReto 1 creó la muestra y el diccionario; 2 indicadores con ciclos; 3 agrupaciones y rankings; 4 reporte v0.1 y depuración; 5 generador y operaciones; 6 diagnóstico de recurrencia con bucles anidados; 7 memoria y recorridos; 8 informe Big O v0.2; 9 optimización Set/Map; 10 complementos y frecuencias; 11 ventana deslizante y dos punteros; 12 integración, mediciones y pruebas.

**Cierre:** se mantienen funciones puras y el arreglo original; para cada necesidad se seleccionó una estructura apropiada: diccionarios, Set, Map, recorrido único y ventana deslizante. La optimización reduce el cuello de botella recurrente de O(n²) a O(n) esperado, con memoria O(u).
