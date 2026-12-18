# Café Origen | Motor de analítica

Motor de análisis de ventas escrito en JavaScript (Node.js), construido por MiniRetos.

## Versión 0.1 (MiniRetos 1 a 4)

Utiliza los 12 registros originales de `src/datos.js`, calcula indicadores, compara ciclos con métodos de arreglos y muestra cuatro secciones de resultados por consola.

```bash
node src/explorar.js
node src/verificar.js
node src/reporte.js
```

Requisitos: Node.js 18 o posterior. No se necesitan dependencias externas ni instalar paquetes.

**Decisiones:** conservar sin editar la muestra; ignorar ventas con cantidad 0 en los indicadores válidos; normalizar ciudades con `trim().toLowerCase()`; devolver 0 o `null` cuando no hay ventas válidas.

Los planes, pruebas, casos borde y decisiones se registran en [bitacora.md](bitacora.md).
