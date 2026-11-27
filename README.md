# Motor Patitas v1.0

Patitas Motor es un proyecto desarrollado durante la semana 5 de algoritmia en RIWI.

Su objetivo es administrar los historiales clínicos, los turnos de atención y el catálogo de servicios de una clínica veterinaria utilizando estructuras de datos desarrolladas desde cero con JavaScript.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Git
- GitHub
- Visual Studio Code

## Funcionalidades

- Registro de historiales clínicos por mascota.
- Inserción, búsqueda y eliminación de atenciones.
- Cálculo de costos de historiales.
- Consulta de últimas vacunaciones.
- Administración de turnos mediante colas FIFO.
- Atención prioritaria de urgencias.
- Sistema de deshacer y rehacer mediante pilas LIFO.
- Simulación de una mañana de atención.
- Cálculo de tiempos de espera.
- Catálogo de servicios con categorías anidadas.
- Búsqueda recursiva de servicios.
- Consulta de rutas dentro del catálogo.
- Cálculo de precios de paquetes con descuento.
- Búsqueda por rango de precios.
- Operaciones recursivas sobre listas enlazadas.
- Pruebas automatizadas.

## Estructura del proyecto

```text
patitas/
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── cola.js
│   ├── editor.js
│   ├── catalogo.js
│   ├── busqueda.js
│   ├── recursion.js
│   └── todo.js
├── demo.js
├── bitacora.md
└── README.md
```

## Instalación

Es necesario tener Node.js y Git instalados.

Clonar el repositorio:

```bash
git clone https://github.com/Pressssc/patitas.git
cd patitas
```

No es necesario instalar dependencias externas.

## Ejecutar la demostración

```bash
node demo.js
```

La demostración contiene cinco secciones:

1. Catálogo de servicios.
2. Simulación de la mañana.
3. Deshacer y rehacer.
4. Historiales finales.
5. Búsqueda y precio de paquetes.

## Ejecutar todas las pruebas finales

```bash
node pruebas/todo.js
```

Resultado obtenido:

```text
Pruebas correctas: 39
Pruebas fallidas: 0
Todas las pruebas fueron correctas
```

## Ejecutar pruebas individuales

### Día 1 – Listas enlazadas

```bash
node pruebas/nodos.js
node pruebas/lista.js
node src/reporte.js
```

### Día 2 – Pilas y colas

```bash
node pruebas/cola.js
node pruebas/editor.js
node src/simulacion.js
```

### Día 3 – Recursión

```bash
node pruebas/catalogo.js
node pruebas/busqueda.js
node pruebas/recursion.js
```

La prueba de recursión utiliza 100.000 nodos para comprobar las limitaciones de la pila de llamadas. El desbordamiento de pila es parte intencional de esta prueba.

## Estructuras implementadas

| Estructura | Principio | Uso en Patitas |
|---|---|---|
| Nodo | Referencias | Almacenar datos y conexiones |
| Lista enlazada | Secuencial | Administrar historiales clínicos |
| Cola | FIFO | Administrar turnos |
| Pila | LIFO | Guardar acciones reversibles |
| Recepcion | FIFO con prioridad | Atender urgencias primero |
| RegistroClinico | Índice por mascota | Separar historiales |
| Editor | LIFO | Deshacer y rehacer cambios |
| Catálogo | Jerárquico | Organizar categorías y servicios |
| Recursión | Pila de llamadas | Recorrer categorías y nodos |

## Tabla de complejidades

| Estructura | Operación | Tiempo | Memoria adicional |
|---|---|---|---|
| Nodo | Crear | O(1) | O(1) |
| Lista enlazada | Agregar al inicio | O(1) | O(1) |
| Lista enlazada | Agregar al final | O(1) | O(1) |
| Lista enlazada | Obtener tamaño | O(1) | O(1) |
| Lista enlazada | Comprobar si está vacía | O(1) | O(1) |
| Lista enlazada | Recorrer | O(n) | O(1) |
| Lista enlazada | aArreglo | O(n) | O(n) |
| Lista enlazada | Buscar | O(n) | O(1) |
| Lista enlazada | Insertar después | O(n) | O(1) |
| Lista enlazada | Eliminar por condición | O(n) | O(1) |
| Lista enlazada | Tamaño recursivo | O(n) | O(n) |
| Lista enlazada | Costo recursivo | O(n) | O(n) |
| Lista enlazada | Búsqueda recursiva | O(n) | O(n) |
| Lista enlazada | Imprimir al revés | O(n) | O(n) |
| Cola | Encolar | O(1) | O(1) |
| Cola | Desencolar | O(1) | O(1) |
| Cola | Ver frente | O(1) | O(1) |
| Cola | Obtener tamaño | O(1) | O(1) |
| Cola | Comprobar si está vacía | O(1) | O(1) |
| Pila | Apilar | O(1) | O(1) |
| Pila | Desapilar | O(1) | O(1) |
| Pila | Ver tope | O(1) | O(1) |
| Pila | Obtener tamaño | O(1) | O(1) |
| Pila | Comprobar si está vacía | O(1) | O(1) |
| Recepcion | Registrar llegada | O(1) | O(1) |
| Recepcion | Llamar siguiente | O(1) | O(1) |
| RegistroClinico | Registrar atención | O(1) promedio | O(1) |
| Editor | Agregar | O(1) promedio | O(1) |
| Editor | Eliminar por condición | O(n) | O(1) |
| Editor | Deshacer | O(1) promedio | O(1) |
| Editor | Rehacer | O(1) promedio | O(1) |
| Catálogo | Contar servicios | O(c) | O(h) |
| Catálogo | Listar con sangría | O(nh) | O(h²) |
| Catálogo | Calcular profundidad | O(c) | O(h) |
| Catálogo | Buscar servicio | O(n) | O(h) |
| Catálogo | Obtener ruta | O(n + h²) | O(h) |
| Catálogo | Sumar precios | O(n) | O(h) |
| Catálogo | Calcular paquete | O(n) | O(h) |
| Catálogo | Servicios en rango | O(nh) | O(n + h) |

Las complejidades representan el peor caso, excepto las operaciones indicadas como promedio. Para el catálogo se utilizan cotas superiores que consideran el trabajo adicional de generar sangrías y copiar resultados.

n: cantidad de nodos o cantidad total de categorías y servicios, según la operación.

c: cantidad de categorías.

h: profundidad del catálogo.

## Avances del proyecto

### Día 1 – Versión v0.1

| MiniReto | Desarrollo |
|---|---|
| 1 | Creación y recorrido de nodos |
| 2 | Implementación de listas enlazadas |
| 3 | Búsqueda, inserción y eliminación |
| 4 | Registro clínico y reporte |

### Día 2 – Versión v0.2

| MiniReto | Desarrollo |
|---|---|
| 5 | Cola FIFO y medición de rendimiento |
| 6 | Recepción con prioridad de urgencias |
| 7 | Pila LIFO, deshacer y rehacer |
| 8 | Integración de la recepción y los historiales |

### Día 3 – Versión v1.0

| MiniReto | Desarrollo |
|---|---|
| 9 | Catálogo recursivo de servicios |
| 10 | Búsqueda, rutas y paquetes |
| 11 | Operaciones recursivas sobre listas |
| 12 | Integración, organización y pruebas finales |

## Resultados del proyecto

### Historiales clínicos originales

| Mascota | Atenciones | Costo esperado |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |

### Rendimiento con 100.000 turnos

| Operación | Tiempo obtenido |
|---|---:|
| Cola - encolar | 7.732 ms |
| Cola - desencolar | 2.731 ms |
| Arreglo - push | 3.038 ms |
| Arreglo - shift | 538.402 ms |

En esta medición, la cola enlazada fue aproximadamente 197 veces más rápida al retirar los elementos.

### Simulación de la mañana

| Indicador | Resultado |
|---|---|
| Mascotas atendidas | 7 |
| Atenciones registradas | 7 |
| Espera promedio de urgencias | 8.33 minutos |
| Espera promedio de generales | 58.75 minutos |
| Registros incorrectos restantes | 0 |
| Finalización | 10:20 |

### Catálogo

| Indicador | Resultado |
|---|---|
| Servicios originales | 9 |
| Profundidad original | 3 niveles |
| Precio original de Cirugías | $780.000 |
| Precio con descuento | $702.000 |
| Servicios entre $80.000 y $150.000 | 5 |

### Recursión con 100.000 nodos

```text
Tamaño iterativo: 100000
Error encontrado: RangeError
Maximum call stack size exceeded
```

La prueba permitió comprobar que la recursión utiliza memoria adicional en la pila de llamadas y puede superar los límites de JavaScript.

Por esta razón, el motor conserva las operaciones iterativas para trabajar con historiales grandes.

## Resultados de las pruebas finales

| Estructura | Pruebas correctas |
|---|---:|
| Nodo | 2 |
| Lista enlazada | 9 |
| Cola | 5 |
| Pila | 5 |
| Registro clínico | 3 |
| Recepción | 3 |
| Editor | 5 |
| Catálogo | 7 |
| Total | 39 |

Pruebas fallidas: 0.

## Estado del proyecto

Versión: v1.0.

Las 39 pruebas finales de las estructuras fueron ejecutadas correctamente. El proyecto integra los conceptos trabajados durante las tres sesiones de algoritmia.

Los detalles del desarrollo, diagramas, errores encontrados y resultados están documentados en bitacora.md.

## Autor

Mateo Cárdenas Correa

Clan Ritchie AM – RIWI