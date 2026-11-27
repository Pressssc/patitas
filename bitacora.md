# Bitácora – Motor Patitas v1.0

* Mateo Cárdenas Correa  

# Día 1 – Listas enlazadas

## MiniReto 1 – La consulta cero: el repositorio y el nodo

### Objetivo

Comprender cómo funcionan los nodos y cómo conectarlos para almacenar las atenciones clínicas de una mascota.

### Desarrollo

Creé la clase Nodo con las propiedades dato y siguiente. La primera almacena la información de una atención y la segunda permite conectar un nodo con otro.

### Diagrama de nodos

```text
cabeza
  ↓
[Vacunación anual]
  ↓
[Control de peso]
  ↓
[Limpieza dental]
  ↓
null
```

Utilicé un ciclo while para recorrer las tres atenciones de Lola sin utilizar arreglos ni índices.

### Resultados obtenidos

| Fecha | Motivo | Costo |
|---|---|---:|
| 02/02 | Vacunación anual | $85.000 |
| 15/03 | Control de peso | $40.000 |
| 20/05 | Limpieza dental | $150.000 |
| Total | | $275.000 |

### Pérdida de un enlace

Para comprobar qué sucede al romper una conexión, utilicé:

```javascript
n1.siguiente = null;
```

Resultado:

```text
cabeza
  ↓
[n1] → null

[n2] → [n3] → null
```

El recorrido solamente mostró la primera atención porque los otros nodos dejaron de ser alcanzables desde la cabeza.

### Complejidades

| Operación | Complejidad |
|---|---|
| Crear nodo | O(1) |
| Conectar nodos | O(1) |
| Recorrer historial | O(n) |
| Calcular costo total | O(n) |

### Error encontrado

Síntoma: TypeError: Nodo is not a constructor.

Causa: el archivo que contenía la clase estaba ubicado fuera de la carpeta src.

Solución: moví el archivo a la ubicación correcta y comprobé su exportación mediante module.exports.

### Aprendizaje

Aprendí cómo funcionan las referencias entre objetos y la importancia de mantener las conexiones entre los nodos.

---

## MiniReto 2 – El historial clínico como lista enlazada

### Objetivo

Implementar una lista enlazada que permita agregar elementos al inicio y al final sin recorrer toda la estructura.

### Desarrollo

Creé la clase ListaEnlazada con las propiedades cabeza, cola y tamanio.

### Diagramas de inserción

Caso 1: agregar al final de una lista vacía.

```text
Antes:
cabeza = null
cola = null

Después:
cabeza y cola
     ↓
    [A] → null
```

Caso 2: agregar al final con un nodo.

```text
Antes:
[A] → null

Después:
cabeza    cola
  ↓         ↓
 [A]  →   [B] → null
```

Caso 3: agregar al final con varios nodos.

```text
Antes:
[A] → [B] → null

Después:
cabeza          cola
  ↓               ↓
 [A] → [B] →    [C] → null
```

Caso 4: agregar al inicio de una lista vacía.

```text
Antes:
cabeza = null
cola = null

Después:
cabeza y cola
     ↓
    [A] → null
```

Caso 5: agregar al inicio con un nodo.

```text
Antes:
[A] → null

Después:
cabeza    cola
  ↓         ↓
 [B]  →   [A] → null
```

Caso 6: agregar al inicio con varios nodos.

```text
Antes:
[B] → [A] → null

Después:
cabeza          cola
  ↓               ↓
 [C] → [B] →    [A] → null
```

### Casos de prueba

| Caso | Resultado esperado | Tamaño |
|---|---|---:|
| Final de lista vacía | A | 1 |
| Final con un nodo | A, B | 2 |
| Final con varios nodos | A, B, C | 3 |
| Inicio de lista vacía | A | 1 |
| Inicio con un nodo | B, A | 2 |
| Inicio con varios nodos | C, B, A | 3 |

### Complejidades

| Método | Tiempo |
|---|---|
| agregarAlFinal | O(1) |
| agregarAlInicio | O(1) |
| recorrer | O(n) |
| aArreglo | O(n) |
| estaVacia | O(1) |
| obtenerTamanio | O(1) |

Las inserciones tienen complejidad O(1) porque se mantienen referencias directas a la cabeza y a la cola.

### Aprendizaje

Comprendí cómo administrar una lista enlazada y cómo utilizar callbacks para ejecutar funciones durante un recorrido.

---

## MiniReto 3 – Corregir el historial sin romper la cadena

### Objetivo

Implementar búsqueda, inserción intermedia y eliminación de elementos.

### Desarrollo

Agregué los métodos buscar, insertarDespuesDe y eliminar.

Para eliminar elementos utilicé una referencia al nodo actual y otra al nodo anterior.

### Inserción intermedia

```text
Antes:
[A] → [B] → [C] → null

Insertar X después de B:

[A] → [B] → [X] → [C] → null
```

### Eliminación de la cabeza

```text
Antes:
cabeza
  ↓
 [A] → [B] → [C] → null

Después:
cabeza
  ↓
 [B] → [C] → null
```

### Eliminación intermedia

```text
Antes:
[A] → [B] → [C] → null

Después:
[A] ──────→ [C] → null
```

### Eliminación de la cola

```text
Antes:
              cola
                ↓
[A] → [B] →   [C] → null

Después:
       cola
         ↓
[A] →  [B] → null
```

### Casos borde

| Caso | Resultado esperado |
|---|---|
| Eliminar en lista vacía | null |
| Eliminar el único nodo | Cabeza y cola en null |
| Eliminar la cabeza | Actualizar cabeza |
| Eliminar la cola | Actualizar cola |
| Eliminar algo inexistente | null |
| Insertar después de la cola | Actualizar cola |
| Eliminar nodo intermedio | Conservar conexiones |

### Complejidades

| Operación | Peor caso |
|---|---|
| buscar | O(n) |
| insertarDespuesDe | O(n) |
| eliminar | O(n) |

Eliminar la cola requiere recorrer la lista para encontrar el nodo anterior, debido a que los nodos solamente conocen al siguiente.

### Aprendizaje

Aprendí a modificar referencias sin perder la conexión entre los nodos y a manejar situaciones especiales como las listas vacías.

---

## MiniReto 4 – Patitas v0.1: historiales completos

### Objetivo

Integrar los historiales clínicos de diferentes mascotas y generar un reporte de sus atenciones.

### Desarrollo

Creé la clase RegistroClinico utilizando un objeto para almacenar una lista enlazada por cada mascota.

### Diagrama

```text
RegistroClinico
    |
    |-- Lola → Vacunación → Peso → Limpieza
    |
    |-- Toby → Cojera → Radiografía → Vacunación
    |
    |-- Mía → Esterilización → Control
```

### Resultados esperados

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | Sin registro |

### Comparación entre listas y arreglos

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder al elemento k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar el primero | O(1) | O(n) |

Las listas enlazadas permiten agregar y retirar elementos al inicio sin reorganizar toda la estructura. Los arreglos permiten acceder directamente a una posición mediante índices.

### Aprendizaje

Comprendí cómo reutilizar una clase dentro de otra y cómo organizar diferentes historiales mediante objetos.

## Conclusión del día 1

Durante esta sesión aprendí a trabajar con nodos, referencias y listas enlazadas. Estas estructuras permitieron construir la base del motor Patitas v0.1.

---

# Día 2 – Pilas y colas

## MiniReto 5 – La sala de espera: una cola de turnos

### Objetivo

Implementar una cola FIFO utilizando nodos y comparar su rendimiento con un arreglo.

### Desarrollo

Creé la clase Cola con las propiedades frente, final y cantidad.

FIFO significa que el primero en entrar es el primero en salir.

### Diagramas

Estado inicial:

```text
frente = null
final = null
```

Encolar a Lola:

```text
frente y final
      ↓
   [Lola] → null
```

Encolar a Toby:

```text
frente      final
  ↓           ↓
[Lola] →   [Toby] → null
```

Encolar a Mía:

```text
frente               final
  ↓                    ↓
[Lola] → [Toby] →    [Mía] → null
```

Desencolar:

```text
frente      final
  ↓           ↓
[Toby] →   [Mía] → null
```

### Resultados obtenidos

Los cinco turnos salieron en el orden correcto:

1. Lola.
2. Toby.
3. Mía.
4. Max.
5. Luna.

Al retirar todos los elementos, la cola quedó vacía y desencolar devolvió null.

### Medición con 100.000 turnos

| Operación | Tiempo obtenido |
|---|---:|
| Cola - encolar | 7.732 ms |
| Cola - desencolar | 2.731 ms |
| Arreglo - push | 3.038 ms |
| Arreglo - shift | 538.402 ms |

### Complejidades

| Operación | Cola con nodos | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Retirar el primero | O(1) | O(n) |
| Consultar el primero | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |
| Comprobar si está vacía | O(1) | O(1) |

### Análisis de resultados

El arreglo fue más rápido al agregar elementos. Sin embargo, la cola con nodos fue aproximadamente 197 veces más rápida al retirar los 100.000 turnos.

Esto sucede porque desencolar solamente cambia una referencia, mientras que shift puede reorganizar las posiciones del arreglo.

### Aprendizaje

Aprendí cómo funciona una cola FIFO y cómo la estructura elegida puede afectar el rendimiento de un programa.

---

## MiniReto 6 – Urgencias primero

### Objetivo

Implementar una recepción que atienda las urgencias antes que las consultas generales.

### Desarrollo

Creé la clase Recepcion utilizando dos instancias de Cola.

```text
Recepción
    |
    |-- Urgencias
    |
    |-- Consultas generales
```

Las urgencias tienen prioridad cuando el consultorio queda libre, pero no interrumpen una atención que ya comenzó.

### Cálculo manual y resultados obtenidos

| Orden | Mascota | Llegada | Atención | Espera |
|---:|---|---|---|---:|
| 1 | Toby | 8:00 | 8:00 | 0 min |
| 2 | Luna | 8:10 | 8:20 | 10 min |
| 3 | Kira | 8:25 | 8:40 | 15 min |
| 4 | Rocky | 9:00 | 9:00 | 0 min |
| 5 | Max | 8:05 | 9:20 | 75 min |
| 6 | Simón | 8:20 | 9:40 | 80 min |
| 7 | Nala | 8:40 | 10:00 | 80 min |

### Promedios

Urgencias:

(10 + 15 + 0) / 3 = 8.33 minutos.

Generales:

(0 + 75 + 80 + 80) / 4 = 58.75 minutos.

La última atención terminó a las 10:20.

### Traza de las colas

Estado de las colas antes de seleccionar cada turno:

| Hora | Urgencias | Generales | Seleccionado |
|---|---|---|---|
| 8:00 | Vacía | Toby | Toby |
| 8:20 | Luna | Max, Simón | Luna |
| 8:40 | Kira | Max, Simón, Nala | Kira |
| 9:00 | Rocky | Max, Simón, Nala | Rocky |
| 9:20 | Vacía | Max, Simón, Nala | Max |
| 9:40 | Vacía | Simón, Nala | Simón |
| 10:00 | Vacía | Nala | Nala |

Después de seleccionar una mascota, esta se retira de su respectiva cola.

### Verificación

Los resultados de la simulación coincidieron con el cálculo manual. Ninguna mascota fue atendida antes de llegar y se respetó la prioridad de las urgencias.

### Complejidades

| Operación | Tiempo |
|---|---|
| registrarLlegada | O(1) |
| llamarSiguiente | O(1) |
| estaVacia | O(1) |
| Simular n turnos ordenados | O(n) |

### Aprendizaje

Comprendí cómo utilizar dos colas para establecer prioridades y calcular tiempos de espera.

---

## MiniReto 7 – Deshacer y rehacer: la pila

### Objetivo

Implementar una pila LIFO y utilizar dos pilas para deshacer y rehacer acciones.

### Desarrollo

Creé las clases Pila y Editor.

Elegí utilizar nodos porque permiten agregar y retirar elementos directamente desde el tope.

### Diagrama

Después de apilar A, B y C:

```text
tope
  ↓
 [C]
  ↓
 [B]
  ↓
 [A]
  ↓
 null
```

Después de desapilar:

```text
tope
  ↓
 [B]
  ↓
 [A]
  ↓
 null
```

### Traza de las pruebas

Las pilas se muestran desde el tope hasta el fondo.

| Paso | Acción | Historial | Deshacer | Rehacer |
|---|---|---|---|---|
| 1 | Agregar A | A | +A | Vacía |
| 2 | Agregar B | A, B | +B, +A | Vacía |
| 3 | Eliminar A | B | -A, +B, +A | Vacía |
| 4 | Deshacer | A, B | +B, +A | -A |
| 5 | Deshacer | A | +A | +B, -A |
| 6 | Rehacer | A, B | +B, +A | -A |
| 7 | Agregar C | A, B, C | +C, +B, +A | Vacía |
| 8 | Rehacer | A, B, C | +C, +B, +A | Vacía |

El símbolo + representa agregar y el símbolo - representa eliminar.

### Resultados obtenidos

Todas las pruebas del editor fueron correctas.

Al agregar C se vació la pila de rehacer, por lo que el último intento de rehacer no produjo cambios.

El historial final quedó con A, B y C.

### Complejidades

| Operación | Tiempo |
|---|---|
| apilar | O(1) |
| desapilar | O(1) |
| verTope | O(1) |
| estaVacia | O(1) |
| tamanio | O(1) |
| deshacer | O(1) promedio |
| rehacer | O(1) promedio |
| Eliminar por condición | O(n) |

### Aprendizaje

Aprendí cómo funciona una pila LIFO y cómo utilizar acciones almacenadas para revertir cambios.

---

## MiniReto 8 – Patitas v0.2: la recepción completa

### Objetivo

Integrar las listas enlazadas, colas y pilas en una simulación de atención veterinaria.

### Desarrollo

Cada atención finalizada se agregó al historial de la mascota mediante el Editor.

Para simular un error, registré la atención de Toby en Max y utilicé deshacer para eliminar el registro incorrecto. Después registré la atención correctamente.

### Historiales obtenidos

| Mascota | Motivo | Hora final |
|---|---|---|
| Toby | Control de vacunas | 8:20 |
| Luna | Intoxicación | 8:40 |
| Kira | Herida en pata | 9:00 |
| Rocky | Dificultad para respirar | 9:20 |
| Max | Revisión de piel | 9:40 |
| Simón | Corte de uñas | 10:00 |
| Nala | Desparasitación | 10:20 |

### Resultados finales

| Indicador | Resultado |
|---|---|
| Mascotas atendidas | 7 |
| Atenciones registradas | 7 |
| Registros incorrectos restantes | 0 |
| Espera promedio de urgencias | 8.33 minutos |
| Espera promedio de generales | 58.75 minutos |
| Finalización | 10:20 |

Al llamar al siguiente turno con la sala vacía, apareció el mensaje:

```text
No hay mascotas en la sala de espera
```

El programa terminó correctamente.

### Tabla de estructuras

| Estructura | Principio | Uso | Complejidad principal |
|---|---|---|---|
| Nodo | Referencias | Conectar datos | O(1) |
| Lista enlazada | Secuencial | Historiales | Inserción O(1), búsqueda O(n) |
| Cola | FIFO | Turnos | O(1) |
| Pila | LIFO | Acciones | O(1) |
| Recepcion | FIFO con prioridad | Urgencias | O(1) |
| RegistroClinico | Índice por mascota | Historiales | Registro O(1) promedio |
| Editor | LIFO | Deshacer y rehacer | O(1) promedio |

### Errores encontrados

Error 1: método llamarSiguiente fuera de la clase Recepcion.

Solución: restauré la clase completa y coloqué el método dentro de ella.

Error 2: RegistroClinico is not a constructor.

Solución: restauré la clase RegistroClinico y su exportación mediante module.exports.

Después de las correcciones, el editor y la simulación funcionaron correctamente.

### Aprendizaje

Comprendí cómo integrar diferentes estructuras de datos dentro de un mismo proyecto.

## Conclusión del día 2

Aprendí a utilizar colas y pilas para administrar turnos, establecer prioridades y corregir errores en los historiales. Con esto se completó la versión v0.2 del motor Patitas.

---

# Día 3 – Recursión y pensamiento recursivo

## MiniReto 9 – El catálogo de servicios anidado

### Objetivo

Implementar funciones recursivas para recorrer un catálogo organizado mediante categorías y subcategorías.

### Desarrollo

Creé el archivo catalogo.js con funciones para contar servicios, listar categorías y calcular la profundidad.

### Diagrama del catálogo

```text
Patitas
├── Consultas
│   ├── Consulta general
│   ├── Consulta a domicilio
│   └── Especializada
│       ├── Dermatología
│       └── Cardiología
├── Cirugías
│   ├── Esterilización
│   │   ├── Gata
│   │   └── Perra
│   └── Limpieza dental
│       └── Con anestesia
└── Vacunas
    ├── Rabia
    └── Triple felina
```

### Diseño de las funciones recursivas

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | Categoría sin subcategorías | Recorrer cada subcategoría | Sumar cantidades |
| listarCatalogo | Categoría sin subcategorías | Aumentar el nivel y continuar | Mostrar información con sangría |
| profundidad | Categoría sin subcategorías devuelve 1 | Calcular profundidad de cada rama | Elegir el mayor valor y sumar 1 |

### Traza de contarServicios en Cirugías

```text
contarServicios(Cirugías)
    contarServicios(Esterilización)
        devuelve 2
    contarServicios(Limpieza dental)
        devuelve 1

Resultado: 0 + 2 + 1 = 3
```

### Traza de profundidad

```text
profundidad(Especializada) = 1

profundidad(Consultas) = 1 + 1 = 2

profundidad(Patitas) = 1 + 2 = 3
```

### Traza de listarCatalogo

```text
listarCatalogo(Patitas, 0)
    listarCatalogo(Consultas, 1)
        listarCatalogo(Especializada, 2)
```

Cada llamada aumenta el nivel de sangría para representar correctamente la jerarquía.

### Nueva subcategoría

Se preparó una prueba que agrega temporalmente Oftalmología dentro de Especializada, con un servicio llamado Examen ocular.

| Indicador | Original | Ampliado esperado |
|---|---:|---:|
| Servicios | 9 | 10 |
| Profundidad | 3 | 4 |

Las pruebas finales confirmaron que el catálogo original tiene nueve servicios y tres niveles.

La ampliación permite comprobar que las funciones no dependen de una profundidad fija.

### Aprendizaje

Comprendí cómo una función puede llamarse a sí misma para resolver partes más pequeñas de un problema.

---

## MiniReto 10 – Buscar en profundidad: rutas y paquetes

### Objetivo

Implementar búsquedas recursivas, rutas de servicios y cálculos de paquetes con descuento.

### Diseño de las funciones

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| buscarServicio | Servicio encontrado o rama agotada | Buscar en subcategorías | Devolver primera coincidencia |
| rutaDeServicio | Servicio encontrado o rama agotada | Buscar la ruta en subcategorías | Agregar categoría actual |
| sumarPrecios | Categoría sin subcategorías | Sumar cada rama | Acumular precios |
| serviciosEnRango | Categoría sin subcategorías | Buscar coincidencias en cada rama | Reunir resultados |

La función precioPaquete utiliza sumarPrecios y aplica el descuento al final.

### Traza de búsqueda

```text
buscarServicio(Patitas, Gata)
    buscarServicio(Consultas, Gata)
        buscarServicio(Especializada, Gata)
            devuelve null
        devuelve null
    buscarServicio(Cirugías, Gata)
        buscarServicio(Esterilización, Gata)
            devuelve Gata
        devuelve Gata
    devuelve Gata
```

La búsqueda termina cuando encuentra el servicio.

### Traza de la ruta

```text
Esterilización devuelve:
[Esterilización, Gata]

Cirugías devuelve:
[Cirugías, Esterilización, Gata]

Patitas devuelve:
[Patitas, Cirugías, Esterilización, Gata]
```

### Traza de suma de precios

```text
sumarPrecios(Cirugías)
    sumarPrecios(Esterilización)
        280000 + 350000 = 630000
    sumarPrecios(Limpieza dental)
        150000

Total: 780000
```

### Precio del paquete

Precio original: $780.000.

Descuento del 10 %:

780.000 × 0,9 = 702.000.

Precio final: $702.000.

### Error del descuento repetido

Si se aplicara el descuento dentro de cada llamada recursiva, el resultado sería incorrecto.

Esterilización:

630.000 × 0,9 = 567.000.

Limpieza dental:

150.000 × 0,9 = 135.000.

Cirugías:

(567.000 + 135.000) × 0,9 = 631.800.

El precio incorrecto sería $631.800, porque el descuento se aplicaría dos veces.

Para evitarlo, separé la función que suma los precios de la que aplica el descuento.

### Servicios dentro del rango solicitado

Entre $80.000 y $150.000:

| Servicio | Precio |
|---|---:|
| Consulta a domicilio | $90.000 |
| Dermatología | $110.000 |
| Cardiología | $130.000 |
| Con anestesia | $150.000 |
| Triple felina | $85.000 |

### Traza de serviciosEnRango

```text
serviciosEnRango(Patitas)
    Consultas:
        Consulta a domicilio
        Especializada:
            Dermatología
            Cardiología

    Cirugías:
        Esterilización:
            Sin coincidencias
        Limpieza dental:
            Con anestesia

    Vacunas:
        Triple felina

Total esperado: 5 servicios
```

### Resultados confirmados en las pruebas finales

| Prueba | Resultado |
|---|---|
| Buscar Gata | OK |
| Buscar servicio inexistente | OK |
| Obtener ruta de Gata | OK |
| Precio del paquete | OK |
| Servicios dentro del rango | OK |

### Aprendizaje

Aprendí a utilizar la recursión para encontrar información, construir rutas y combinar resultados de diferentes categorías.

---

## MiniReto 11 – El historial de forma recursiva

### Objetivo

Implementar operaciones recursivas sobre listas enlazadas y analizar su consumo de memoria.

### Desarrollo

Agregué cuatro métodos nuevos a la clase ListaEnlazada:

- tamanioRecursivo.
- costoTotalRecursivo.
- buscarRecursivo.
- imprimirAlReves.

### Diseño de las funciones

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| tamanioRecursivo | Nodo null devuelve 0 | Avanzar al siguiente | Sumar 1 |
| costoTotalRecursivo | Nodo null devuelve 0 | Avanzar al siguiente | Sumar el costo |
| buscarRecursivo | Nodo null o coincidencia | Buscar en el siguiente | Devolver el resultado |
| imprimirAlReves | Nodo null | Avanzar al siguiente | Imprimir al regresar |

### Traza del tamaño recursivo

```text
contar(A)
    1 + contar(B)
        1 + contar(C)
            1 + contar(null)
                0
```

Retorno:

```text
contar(null) = 0
contar(C) = 1
contar(B) = 2
contar(A) = 3
```

### Traza del costo recursivo de Lola

```text
sumar(Vacunación)
    85000 + sumar(Control de peso)
        40000 + sumar(Limpieza dental)
            150000 + sumar(null)
                0
```

Resultado: $275.000.

### Traza de búsqueda recursiva

```text
buscarNodo(Vacunación)
    No coincide
    buscarNodo(Control de peso)
        Coincide
        devuelve Control de peso

Resultado: Control de peso
```

### Impresión inversa

```text
imprimir(A)
    imprimir(B)
        imprimir(C)
            imprimir(null)
        muestra C
    muestra B
muestra A
```

La pila de llamadas permite guardar las funciones pendientes y mostrar los nodos en orden inverso sin utilizar arreglos ni pilas explícitas.

### Comparación de resultados

| Mascota | Tamaño esperado | Costo iterativo esperado | Costo recursivo esperado |
|---|---:|---:|---:|
| Lola | 3 | $275.000 | $275.000 |
| Toby | 3 | $265.000 | $265.000 |
| Mía | 2 | $280.000 | $280.000 |

Las pruebas finales confirmaron el funcionamiento del tamaño recursivo y el cálculo recursivo de costos.

### Prueba real con 100.000 nodos

Al ejecutar pruebas/recursion.js obtuve:

```text
=== PRUEBA CON 100000 NODOS ===
Tamaño iterativo: 100000
Error encontrado: RangeError
Maximum call stack size exceeded

Pruebas finalizadas
```

La versión que consulta el tamaño almacenado funcionó correctamente.

La versión recursiva produjo un desbordamiento de la pila de llamadas porque cada llamada ocupa memoria adicional y JavaScript tiene un límite para esta estructura.

El error fue intencional y permitió comprobar las limitaciones de la recursión.

### Comparación de complejidades

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
|---|---|---|---|---|
| Consultar tamaño almacenado | O(1) | O(1) | O(n) | O(n) |
| Calcular costo | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) con pila auxiliar | O(n) | O(n) |

### Decisión para el motor

Decidí mantener el tamaño almacenado como método principal porque tiene complejidad O(1).

Para calcular costos y buscar datos, considero más convenientes las versiones iterativas porque requieren menos memoria adicional y pueden trabajar con historiales grandes.

La impresión inversa recursiva queda disponible para historiales pequeños. Para listas grandes sería más seguro utilizar una pila auxiliar explícita.

### Aprendizaje

Comprendí que la recursión puede facilitar algunos problemas, pero también puede consumir más memoria y producir errores cuando existen demasiadas llamadas.

---

## MiniReto 12 – Patitas v1.0: lanzamiento

### Objetivo

Integrar todas las estructuras desarrolladas durante la semana, organizar el código y realizar las pruebas finales.

### Organización del proyecto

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

Separé las estructuras de datos de las clases relacionadas con el funcionamiento de la clínica para mejorar la organización del proyecto.

### Demostración final

La demostración fue diseñada con cinco secciones:

1. Catálogo de servicios.
2. Simulación de la mañana.
3. Deshacer y rehacer.
4. Historiales finales.
5. Búsqueda y precio de paquetes.

### Pruebas finales obtenidas

Al ejecutar node pruebas/todo.js obtuve:

```text
=== RESULTADO FINAL ===

Pruebas correctas: 39
Pruebas fallidas: 0

Todas las pruebas fueron correctas
```

### Verificación por estructura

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

### Resultados generales

| Indicador | Resultado |
|---|---|
| Servicios originales | 9 |
| Profundidad original | 3 |
| Paquete de cirugías | $702.000 |
| Servicios dentro del rango | 5 |
| Mascotas atendidas en la simulación | 7 |
| Atenciones registradas | 7 |
| Espera promedio de urgencias | 8.33 minutos |
| Espera promedio de generales | 58.75 minutos |
| Pruebas correctas | 39 |
| Pruebas fallidas | 0 |

### Errores encontrados

**Error 1: MODULE_NOT_FOUND.**

Síntoma: el programa no encontraba ListaEnlazada después de reorganizar las carpetas.

Causa: las rutas de require seguían apuntando a las ubicaciones antiguas.

Solución: actualicé las rutas de las importaciones para utilizar las carpetas estructuras y dominio.

**Error 2: simular is not a function.**

Síntoma: demo.js ejecutaba la simulación automáticamente y después mostraba un error al intentar utilizar la función simular.

Causa: la función no estaba exportada correctamente.

Corrección: se preparó una actualización de simulacion.js que exporta simular y convertirHora mediante module.exports. También se utilizó require.main === module para evitar que la simulación se ejecute automáticamente al importar el archivo.

Queda pendiente comprobar nuevamente la ejecución completa de demo.js después de esta corrección.

### Aprendizaje

Aprendí cómo organizar un proyecto en diferentes módulos, actualizar sus importaciones y realizar pruebas para verificar el funcionamiento de cada estructura.

---

# Resumen de los 12 MiniRetos

| MiniReto | Desarrollo | Estructura elegida y justificación |
|---|---|---|
| 1 | Creación de nodos | Nodos para conectar atenciones |
| 2 | Historial clínico | Lista enlazada para insertar en O(1) |
| 3 | Corrección del historial | Referencias para modificar conexiones |
| 4 | Patitas v0.1 | Objeto de listas para separar historiales |
| 5 | Sala de espera | Cola FIFO para respetar llegadas |
| 6 | Urgencias primero | Dos colas para establecer prioridades |
| 7 | Deshacer y rehacer | Dos pilas LIFO para recuperar acciones |
| 8 | Patitas v0.2 | Integración de listas, colas y pilas |
| 9 | Catálogo anidado | Recursión para recorrer categorías |
| 10 | Rutas y paquetes | Recursión para búsquedas y cálculos |
| 11 | Historial recursivo | Recursión sobre nodos para analizar memoria |
| 12 | Patitas v1.0 | Integración, organización y pruebas |

# Conclusión general

Durante los doce MiniRetos de la semana desarrollé un motor básico para administrar historiales clínicos, turnos de atención y servicios de una clínica veterinaria.

Aprendí a utilizar nodos, listas enlazadas, colas, pilas y funciones recursivas. También comprendí cómo elegir una estructura de datos dependiendo de las necesidades de un problema.

Las mediciones de rendimiento permitieron identificar las ventajas de las colas enlazadas frente a los arreglos. La prueba con 100.000 nodos permitió entender las limitaciones de la pila de llamadas.

Durante el desarrollo también encontré errores relacionados con las clases, las exportaciones y las rutas de los archivos, que me permitieron comprender mejor el funcionamiento de JavaScript y Node.js.

Las 39 pruebas finales fueron correctas y ninguna presentó fallos. Con estos resultados se preparó la versión 1.0 del motor Patitas.