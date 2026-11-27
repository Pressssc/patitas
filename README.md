# Patitas Motor v0.2

Patitas Motor es un proyecto desarrollado durante las sesiones de algoritmia de RIWI. Su objetivo es crear un sistema básico para administrar los historiales clínicos y los turnos de atención de una clínica veterinaria.

El proyecto utiliza estructuras de datos desarrolladas desde cero con JavaScript, aplicando los conceptos aprendidos durante las sesiones.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Git
- GitHub
- Visual Studio Code

## Funcionalidades

- Creación y conexión de nodos.
- Registro de historiales clínicos por mascota.
- Inserción de elementos al inicio y al final.
- Recorrido de listas enlazadas.
- Búsqueda y eliminación de atenciones.
- Cálculo de costos de historiales.
- Consulta de últimas vacunaciones.
- Administración de turnos mediante colas FIFO.
- Atención prioritaria de urgencias.
- Sistema de deshacer y rehacer mediante pilas LIFO.
- Simulación de una mañana de atención veterinaria.
- Cálculo de tiempos de espera.
- Manejo de estructuras vacías.

## Estructura del proyecto

```text
patitas/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── reporte.js
│   ├── Cola.js
│   ├── Recepcion.js
│   ├── Pila.js
│   ├── Editor.js
│   └── simulacion.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── cola.js
│   └── editor.js
├── bitacora.md
└── README.md
```

## Instalación

Es necesario tener Node.js y Git instalados en el computador.

Clonar el repositorio:

```bash
git clone https://github.com/Pressssc/patitas.git
```

Ingresar a la carpeta:

```bash
cd patitas
```

No es necesario instalar dependencias externas.

## Ejecución del proyecto

### Prueba de nodos

```bash
node pruebas/nodos.js
```

### Prueba de listas enlazadas

```bash
node pruebas/lista.js
```

### Reporte de historiales clínicos

```bash
node src/reporte.js
```

### Prueba de colas

```bash
node pruebas/cola.js
```

### Prueba del editor

```bash
node pruebas/editor.js
```

### Simulación completa

```bash
node src/simulacion.js
```

## Avances del proyecto

### Día 1 – Versión v0.1

#### MiniReto 1 – Nodos

Creación de la clase Nodo, conexión manual de atenciones clínicas y recorrido utilizando un ciclo while.

#### MiniReto 2 – Listas enlazadas

Implementación de una lista enlazada con cabeza, cola y tamaño. Se agregaron métodos de inserción al inicio, inserción al final y recorrido.

#### MiniReto 3 – Modificación de listas

Implementación de métodos para buscar, insertar después de un nodo y eliminar elementos, teniendo en cuenta los casos borde.

#### MiniReto 4 – Registro clínico

Creación de un registro para almacenar los historiales de diferentes mascotas y generar reportes de atenciones, costos y vacunaciones.

### Día 2 – Versión v0.2

#### MiniReto 5 – Cola FIFO

Implementación de una cola basada en nodos para administrar los turnos de las mascotas. Comparación de rendimiento con arreglos utilizando 100.000 turnos.

#### MiniReto 6 – Recepción con prioridad

Implementación de dos colas para organizar las urgencias y las consultas generales. Simulación de los tiempos de atención y espera.

#### MiniReto 7 – Pila LIFO

Creación de una pila y un editor para deshacer y rehacer acciones realizadas sobre los historiales clínicos.

#### MiniReto 8 – Integración del motor

Integración de las estructuras de datos desarrolladas durante los dos días en una simulación completa de atención veterinaria.

## Estructuras de datos utilizadas

| Estructura | Función |
|---|---|
| Nodo | Almacenar datos y referencias |
| Lista enlazada | Administrar historiales clínicos |
| Cola FIFO | Organizar los turnos |
| Pila LIFO | Almacenar acciones reversibles |
| Objeto | Organizar historiales por mascota |

## Resultados del día 1

Costos esperados de los historiales de demostración:

| Mascota | Atenciones | Costo total |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |

## Resultados del día 2

### Comparación de rendimiento

Prueba realizada con 100.000 turnos.

| Operación | Tiempo |
|---|---:|
| Cola - encolar | 7.732 ms |
| Cola - desencolar | 2.731 ms |
| Arreglo - push | 3.038 ms |
| Arreglo - shift | 538.402 ms |

### Simulación de atención

| Indicador | Resultado |
|---|---|
| Mascotas atendidas | 7 |
| Atenciones registradas | 7 |
| Espera promedio de urgencias | 8.33 minutos |
| Espera promedio de generales | 58.75 minutos |
| Registros incorrectos restantes | 0 |
| Hora de finalización | 10:20 |

## Complejidades principales

| Operación | Complejidad |
|---|---|
| Crear un nodo | O(1) |
| Agregar al inicio de una lista | O(1) |
| Agregar al final de una lista | O(1) |
| Recorrer una lista | O(n) |
| Buscar en una lista | O(n) |
| Eliminar mediante una condición | O(n) |
| Encolar | O(1) |
| Desencolar | O(1) |
| Apilar | O(1) |
| Desapilar | O(1) |

## Estado del proyecto

Versión actual: v0.2.

Se comprobó el funcionamiento del recorrido manual de nodos, las colas, el sistema de deshacer y rehacer y la simulación completa de atención veterinaria.

El proyecto continuará con nuevas estructuras de datos y operaciones durante las próximas sesiones.

## Próximas actualizaciones

- Implementación de recursión.
- Organización del catálogo de servicios de la clínica.

## Autor

Mateo Cárdenas Correa

Clan Ritchie AM – RIWI