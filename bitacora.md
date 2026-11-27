# bitacora – Patitas Motor v0.2

 Mateo Cárdenas Correa  
# Día 1 – Listas enlazadas

## MiniReto 1 – Creación y recorrido de nodos

### Objetivo

Comprender el funcionamiento de los nodos y cómo conectarlos para almacenar las atenciones clínicas de una mascota.

### Desarrollo

Creé la clase Nodo con dos propiedades: dato y siguiente. La propiedad dato almacena la información de una atención y siguiente permite conectar un nodo con otro.

Registré tres atenciones de Lola y las conecté manualmente.

### Diagrama

```text
cabeza
  ↓
[n1: Vacunación anual]
  ↓
[n2: Control de peso]
  ↓
[n3: Limpieza dental]
  ↓
null
```

Utilicé un ciclo while para recorrer los nodos sin necesidad de utilizar arreglos ni índices.

### Resultados obtenidos

| Fecha | Motivo | Veterinario | Costo |
|---|---|---|---:|
| 02/02 | Vacunación anual | Dra. Ríos | $85.000 |
| 15/03 | Control de peso | Dr. Gómez | $40.000 |
| 20/05 | Limpieza dental | Dra. Ríos | $150.000 |

Costo total: $275.000.

### Pérdida de un enlace

Modifiqué la referencia del primer nodo de la siguiente manera:

```javascript
n1.siguiente = null;
```

El resultado fue:

```text
cabeza
  ↓
[n1] → null

[n2] → [n3] → null
```

El recorrido solamente mostró la primera atención porque los otros dos nodos dejaron de ser alcanzables desde la cabeza.

### Complejidades

| Operación | Complejidad |
|---|---|
| Crear un nodo | O(1) |
| Conectar dos nodos | O(1) |
| Recorrer los nodos | O(n) |
| Calcular el costo total | O(n) |

### Error encontrado

**Síntoma:** Nodo is not a constructor.

**Causa:** El archivo que contenía la clase Nodo estaba ubicado fuera de la carpeta src.

**Solución:** Moví el archivo a la carpeta correspondiente y comprobé su exportación mediante module.exports.

### Aprendizaje

Aprendí cómo se conectan los nodos y comprendí la importancia de mantener sus referencias correctamente para no perder el acceso a la información.

---

## MiniReto 2 – Implementación de una lista enlazada

### Objetivo

Crear una clase ListaEnlazada que permita agregar y recorrer nodos automáticamente.

### Desarrollo

Implementé las propiedades cabeza, cola y tamanio para controlar el inicio, el final y la cantidad de elementos de la lista.

### Diagramas de inserción

**Caso 1: agregar al final de una lista vacía.**

```text
Antes:

cabeza = null
cola = null

Después:

cabeza y cola
     ↓
    [A] → null
```

Tamaño: 1.

**Caso 2: agregar al final de una lista con un nodo.**

```text
Antes:

[A] → null

Después:

cabeza    cola
  ↓         ↓
 [A]  →   [B] → null
```

Tamaño: 2.

**Caso 3: agregar al final de una lista con varios nodos.**

```text
Antes:

[A] → [B] → null

Después:

cabeza          cola
  ↓               ↓
 [A] → [B] →    [C] → null
```

Tamaño: 3.

**Caso 4: agregar al inicio de una lista vacía.**

```text
Antes:

cabeza = null
cola = null

Después:

cabeza y cola
     ↓
    [A] → null
```

Tamaño: 1.

**Caso 5: agregar al inicio de una lista con un nodo.**

```text
Antes:

[A] → null

Después:

cabeza    cola
  ↓         ↓
 [B]  →   [A] → null
```

Tamaño: 2.

**Caso 6: agregar al inicio de una lista con varios nodos.**

```text
Antes:

[B] → [A] → null

Después:

cabeza          cola
  ↓               ↓
 [C] → [B] →    [A] → null
```

Tamaño: 3.

### Casos de prueba esperados

| Caso | Resultado | Tamaño |
|---|---|---:|
| Agregar al final de lista vacía | A | 1 |
| Agregar al final con un nodo | A, B | 2 |
| Agregar al final con varios nodos | A, B, C | 3 |
| Agregar al inicio de lista vacía | A | 1 |
| Agregar al inicio con un nodo | B, A | 2 |
| Agregar al inicio con varios nodos | C, B, A | 3 |

### Complejidades

| Método | Complejidad |
|---|---|
| agregarAlFinal | O(1) |
| agregarAlInicio | O(1) |
| recorrer | O(n) |
| aArreglo | O(n) |
| estaVacia | O(1) |
| obtenerTamanio | O(1) |

Agregar al inicio y al final tiene una complejidad O(1) porque se utilizan referencias directas y no es necesario recorrer la lista.

### Aprendizaje

Comprendí cómo administrar una lista enlazada mediante referencias y cómo utilizar callbacks para ejecutar una función por cada nodo.

---

## MiniReto 3 – Búsqueda, inserción y eliminación

### Objetivo

Implementar operaciones que permitan modificar una lista enlazada sin perder sus conexiones.

### Desarrollo

Agregué los métodos buscar, insertarDespuesDe y eliminar a la clase ListaEnlazada.

Para eliminar un nodo utilicé dos referencias: actual y anterior.

### Diagrama de búsqueda

```text
Buscar B:

[A] → [B] → [C] → null
       ↑
    encontrado
```

### Inserción después de un nodo

```text
Antes:

[A] → [B] → [C] → null

Insertar X después de B:

[A] → [B] → [X] → [C] → null
```

Primero se conecta el nuevo nodo con el siguiente y después se modifica la referencia del nodo anterior.

### Eliminar la cabeza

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

La cabeza pasa a apuntar al segundo nodo.

### Eliminar un nodo intermedio

```text
Antes:

[A] → [B] → [C] → null

Después:

[A] ──────→ [C] → null
```

El nodo anterior se conecta directamente con el nodo siguiente.

### Eliminar la cola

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

La cola se actualiza y la propiedad siguiente del nuevo último nodo queda en null.

### Casos borde

| Caso | Resultado esperado |
|---|---|
| Eliminar en una lista vacía | Devuelve null |
| Eliminar el único nodo | Cabeza y cola quedan en null |
| Eliminar la cabeza | Se actualiza la cabeza |
| Eliminar la cola | Se actualiza la cola |
| Eliminar un dato inexistente | Devuelve null |
| Insertar después de la cola | Se actualiza la cola |
| Eliminar un nodo intermedio | Se mantiene la conexión |
| Insertar un nodo intermedio | Se conserva el orden |

### Complejidades

| Método | Complejidad en el peor caso |
|---|---|
| buscar | O(n) |
| insertarDespuesDe | O(n) |
| eliminar | O(n) |

Eliminar la cola requiere recorrer la lista porque los nodos solamente conocen al siguiente y no tienen una referencia directa al anterior.

### Aprendizaje

Aprendí a modificar las conexiones entre nodos y a tener en cuenta los casos especiales para evitar que una lista quede incompleta.

---

## MiniReto 4 – Registro clínico

### Objetivo

Administrar los historiales clínicos de diferentes mascotas utilizando listas enlazadas.

### Desarrollo

Creé la clase RegistroClinico, que utiliza un objeto para guardar una lista enlazada por cada mascota.

También implementé un reporte para mostrar las atenciones, el costo total y la última vacunación.

### Diagrama

```text
RegistroClinico
    |
    |-- Lola
    |    Vacunación → Peso → Limpieza
    |
    |-- Toby
    |    Cojera → Radiografía → Vacunación
    |
    |-- Mía
         Esterilización → Control
```

### Resultados esperados del reporte

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | Sin registro |

### Comparación entre listas enlazadas y arreglos

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder al elemento k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar el primero | O(1) | O(n) |

Las listas enlazadas permiten agregar y eliminar elementos al inicio sin reorganizar toda la estructura. Los arreglos tienen la ventaja de permitir el acceso directo mediante índices.

### Aprendizaje

Comprendí cómo utilizar diferentes clases dentro de un mismo proyecto y cómo elegir una estructura de datos dependiendo de las operaciones que se necesitan realizar.

## Conclusión del día 1

Durante esta sesión aprendí sobre nodos, referencias y listas enlazadas. Implementé operaciones para agregar, recorrer, buscar y eliminar elementos, y desarrollé la primera versión del motor Patitas.

---

# Día 2 – Pilas y colas

## MiniReto 5 – Implementación de una cola FIFO

### Objetivo

Implementar una cola utilizando nodos para administrar los turnos de las mascotas respetando su orden de llegada.

### Desarrollo

Creé la clase Cola utilizando las referencias frente y final, junto con una variable que almacena la cantidad de elementos.

La cola funciona mediante el principio FIFO, que significa que el primero en entrar es el primero en salir.

### Diagramas

**Estado inicial:**

```text
frente = null
final = null
```

**Encolar a Lola:**

```text
frente y final
      ↓
   [Lola] → null
```

**Encolar a Toby:**

```text
frente      final
  ↓           ↓
[Lola] →   [Toby] → null
```

**Encolar a Mía:**

```text
frente               final
  ↓                    ↓
[Lola] → [Toby] →    [Mía] → null
```

**Desencolar una vez:**

```text
frente      final
  ↓           ↓
[Toby] →   [Mía] → null
```

### Resultados obtenidos

Las cinco mascotas fueron atendidas en el siguiente orden:

1. Lola.
2. Toby.
3. Mía.
4. Max.
5. Luna.

Al finalizar, la cola quedó vacía y desencolar nuevamente devolvió null.

### Medición de rendimiento con 100.000 turnos

| Operación | Tiempo obtenido |
|---|---:|
| Cola - encolar | 7.732 ms |
| Cola - desencolar | 2.731 ms |
| Arreglo - push | 3.038 ms |
| Arreglo - shift | 538.402 ms |

### Comparación de complejidades

| Operación | Cola con nodos | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Retirar el primero | O(1) | O(n) |
| Consultar el primero | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |
| Comprobar si está vacía | O(1) | O(1) |

### Análisis de resultados

Durante la prueba observé que utilizar push fue más rápido al agregar elementos.

Sin embargo, al retirar los elementos, la cola con nodos fue aproximadamente 197 veces más rápida que el arreglo utilizando shift.

Esto ocurre porque desencolar solamente cambia la referencia del frente, mientras que shift puede necesitar reorganizar las posiciones de los elementos restantes.

### Aprendizaje

Aprendí cómo funciona una cola FIFO y comprendí cómo la elección de una estructura de datos puede afectar el rendimiento de un programa.

---

## MiniReto 6 – Recepción con prioridad de urgencias

### Objetivo

Implementar dos colas para atender primero las urgencias respetando el orden de llegada dentro de cada tipo de consulta.

### Desarrollo

Creé la clase Recepcion con dos instancias de Cola: urgencias y generales.

### Diagrama

```text
Recepción
    |
    |-- Cola de urgencias
    |
    |-- Cola de generales
```

Cuando el consultorio queda libre, primero se revisan las urgencias. Si no hay ninguna, se atiende la siguiente consulta general.

### Cálculo manual

Cada atención tiene una duración de 20 minutos.

| Orden | Mascota | Tipo | Llegada | Atención | Espera |
|---:|---|---|---|---|---:|
| 1 | Toby | General | 8:00 | 8:00 | 0 |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 |
| 5 | Max | General | 8:05 | 9:20 | 75 |
| 6 | Simón | General | 8:20 | 9:40 | 80 |
| 7 | Nala | General | 8:40 | 10:00 | 80 |

### Promedios de espera

Urgencias:

(10 + 15 + 0) / 3 = 8.33 minutos.

Consultas generales:

(0 + 75 + 80 + 80) / 4 = 58.75 minutos.

Hora de finalización: 10:20.

### Traza de las colas

| Hora | Urgencias | Generales | Atendido |
|---|---|---|---|
| 8:00 | Vacía | Toby | Toby |
| 8:20 | Luna | Max, Simón | Luna |
| 8:40 | Kira | Max, Simón, Nala | Kira |
| 9:00 | Rocky | Max, Simón, Nala | Rocky |
| 9:20 | Vacía | Max, Simón, Nala | Max |
| 9:40 | Vacía | Simón, Nala | Simón |
| 10:00 | Vacía | Nala | Nala |

### Verificación

Los resultados obtenidos en la terminal coincidieron con el cálculo manual. Se respetaron los tiempos de llegada y la prioridad de las urgencias.

### Complejidades

| Operación | Complejidad |
|---|---|
| registrarLlegada | O(1) |
| llamarSiguiente | O(1) |
| estaVacia | O(1) |
| Simulación de turnos ordenados | O(n) |

### Aprendizaje

Comprendí cómo utilizar dos colas para establecer prioridades y cómo calcular los tiempos de espera mediante acumuladores.

---

## MiniReto 7 – Pila y sistema de deshacer y rehacer

### Objetivo

Implementar una pila LIFO y utilizar dos pilas para deshacer y rehacer cambios en los historiales clínicos.

### Desarrollo

Creé las clases Pila y Editor.

Decidí implementar la pila mediante nodos porque ya tenía la clase Nodo y podía agregar o eliminar elementos directamente desde el tope.

### Diagrama de la pila

**Después de apilar A, B y C:**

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

**Después de desapilar:**

```text
tope
  ↓
 [B]
  ↓
 [A]
  ↓
 null
```

El último elemento agregado es el primero en salir.

### Traza de las pruebas

Las acciones se muestran desde el tope hasta el fondo de cada pila.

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

El historial final quedó con los elementos A, B y C.

Al agregar C, la pila de rehacer quedó vacía. Por esta razón, el último intento de rehacer no produjo ningún cambio.

También se comprobó que deshacer y rehacer con las pilas vacías devuelve null sin generar errores.

### Complejidades

| Operación | Complejidad |
|---|---|
| apilar | O(1) |
| desapilar | O(1) |
| verTope | O(1) |
| estaVacia | O(1) |
| tamanio | O(1) |
| deshacer | O(1) |
| rehacer | O(1) |
| Eliminar mediante una condición | O(n) |

### Aprendizaje

Aprendí cómo funciona una pila LIFO y cómo utilizar dos pilas para guardar acciones y recuperar cambios anteriores.

---

## MiniReto 8 – Integración del motor Patitas v0.2

### Objetivo

Integrar las listas enlazadas, colas y pilas dentro de una simulación completa de atención veterinaria.

### Desarrollo

Utilicé las clases Nodo, ListaEnlazada, RegistroClinico, Cola, Recepcion, Pila y Editor para simular una mañana en la clínica.

Cada atención finalizada se agregó al historial de la mascota correspondiente.

### Simulación del error

Registré intencionalmente una atención de Toby en el historial de Max.

Después utilicé el método deshacer para eliminar el registro equivocado y registrar correctamente la atención de Toby.

### Historiales finales obtenidos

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

Al intentar llamar al siguiente turno con la sala vacía, el sistema mostró:

```text
No hay mascotas en la sala de espera
```

El programa terminó sin errores.

### Tabla de estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad principal |
|---|---|---|---|
| Nodo | Referencias | Almacenar datos y conexiones | O(1) |
| Lista enlazada | Secuencial | Historiales clínicos | Inserción al inicio y final O(1), búsqueda y eliminación por condición O(n) |
| Cola | FIFO | Administrar turnos | Encolar y desencolar O(1) |
| Pila | LIFO | Almacenar acciones | Apilar y desapilar O(1) |
| Recepcion | FIFO con prioridad | Priorizar urgencias | Registrar y llamar O(1) |
| RegistroClinico | Índice por mascota | Administrar historiales | Registrar O(1) promedio |
| Editor | LIFO | Deshacer y rehacer | O(1) con referencias guardadas |

### Errores encontrados durante el desarrollo

**Error 1: método fuera de la clase.**

Síntoma: error de sintaxis en Recepcion.js.

Causa: reemplacé el contenido completo del archivo en lugar de modificar solamente el método llamarSiguiente.

Solución: restauré la clase completa con sus métodos correspondientes.

**Error 2: RegistroClinico is not a constructor.**

Síntoma: el editor y la simulación no se ejecutaban.

Hipótesis: la clase RegistroClinico no estaba definida o exportada correctamente.

Solución: restauré el contenido de la clase y agregué su exportación mediante module.exports.

Después de las correcciones, el editor y la simulación funcionaron correctamente.

### Aprendizaje

Comprendí cómo integrar diferentes estructuras de datos en un mismo sistema y cómo utilizar cada una dependiendo de las necesidades del programa.

## Conclusión del día 2

Durante esta sesión aprendí a implementar colas FIFO y pilas LIFO reutilizando los nodos creados anteriormente.

También comprendí cómo establecer prioridades, calcular tiempos de espera y utilizar acciones reversibles para corregir errores.

# Conclusión general

Durante los ocho MiniRetos desarrollé un motor básico para administrar los historiales clínicos y los turnos de una clínica veterinaria.

El proyecto me permitió comprender mejor las estructuras de datos, las referencias entre objetos y la complejidad de los algoritmos.

También pude identificar y solucionar diferentes errores relacionados con las clases, las importaciones y la organización de archivos.

La simulación de la versión v0.2 terminó correctamente, registrando las siete atenciones en sus historiales correspondientes.