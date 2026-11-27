const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");

const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");

const {
    catalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo");

let correctas = 0;
let fallidas = 0;

function verificar(nombre, condicion) {
    if (condicion) {
        console.log("OK - " + nombre);
        correctas++;
    } else {
        console.log("FALLA - " + nombre);
        fallidas++;
    }
}

// PRUEBAS DE NODO

const nodo1 = new Nodo("A");
const nodo2 = new Nodo("B");

nodo1.siguiente = nodo2;

verificar("Conexión entre nodos", nodo1.siguiente === nodo2);
verificar("Nodo final", nodo2.siguiente === null);

// PRUEBAS DE LISTA ENLAZADA

const lista = new ListaEnlazada();

verificar("Lista vacía", lista.estaVacia());
verificar("Eliminar en lista vacía", lista.eliminar(() => true) === null);

lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlInicio("C");

verificar("Tamaño de lista", lista.obtenerTamanio() === 3);
verificar("Cabeza correcta", lista.cabeza.dato === "C");
verificar("Cola correcta", lista.cola.dato === "B");
verificar("Tamaño recursivo", lista.tamanioRecursivo() === 3);

lista.eliminar(dato => dato === "B");

verificar("Eliminar cola", lista.cola.dato === "A");
verificar("Cola termina en null", lista.cola.siguiente === null);

verificar(
    "Búsqueda inexistente",
    lista.buscar(dato => dato === "Z") === null
);

// PRUEBAS DE COLA

const cola = new Cola();

verificar("Desencolar vacía", cola.desencolar() === null);

cola.encolar("Lola");
cola.encolar("Toby");

verificar("Consultar frente", cola.verFrente() === "Lola");
verificar("FIFO primero", cola.desencolar() === "Lola");
verificar("FIFO segundo", cola.desencolar() === "Toby");

verificar(
    "Cola sin referencias",
    cola.frente === null && cola.final === null
);

// PRUEBAS DE PILA

const pila = new Pila();

verificar("Desapilar vacía", pila.desapilar() === null);

pila.apilar("A");
pila.apilar("B");

verificar("Consultar tope", pila.verTope() === "B");
verificar("LIFO primero", pila.desapilar() === "B");
verificar("LIFO segundo", pila.desapilar() === "A");
verificar("Pila vacía", pila.estaVacia());

// PRUEBAS DE REGISTRO CLÍNICO

const registro = new RegistroClinico();

verificar(
    "Registro sin mascotas",
    Object.keys(registro.historiales).length === 0
);

registro.registrarAtencion("Lola", {
    motivo: "Vacunación",
    costo: 85000
});

verificar(
    "Registrar atención",
    registro.historiales["Lola"].obtenerTamanio() === 1
);

verificar(
    "Costo recursivo",
    registro.historiales["Lola"].costoTotalRecursivo() === 85000
);

// PRUEBAS DE RECEPCIÓN

const recepcion = new Recepcion();

verificar("Recepción vacía", recepcion.llamarSiguiente() === null);

recepcion.registrarLlegada({
    mascota: "Toby",
    tipo: "General"
});

recepcion.registrarLlegada({
    mascota: "Luna",
    tipo: "Urgencia"
});

verificar(
    "Prioridad de urgencias",
    recepcion.llamarSiguiente().mascota === "Luna"
);

verificar(
    "Consulta general",
    recepcion.llamarSiguiente().mascota === "Toby"
);

// PRUEBAS DEL EDITOR

const editor = new Editor(registro);

verificar("Deshacer vacío", editor.deshacer() === null);
verificar("Rehacer vacío", editor.rehacer() === null);

editor.agregar("Lola", {
    motivo: "Control",
    costo: 40000
});

editor.deshacer();

verificar(
    "Deshacer atención",
    registro.historiales["Lola"].obtenerTamanio() === 1
);

editor.rehacer();

verificar(
    "Rehacer atención",
    registro.historiales["Lola"].obtenerTamanio() === 2
);

editor.deshacer();

editor.agregar("Lola", {
    motivo: "Consulta nueva",
    costo: 60000
});

verificar(
    "Acción nueva elimina rehacer",
    editor.rehacer() === null
);

// PRUEBAS DEL CATÁLOGO

verificar("Nueve servicios", contarServicios(catalogo) === 9);
verificar("Tres niveles", profundidad(catalogo) === 3);

verificar(
    "Buscar Gata",
    buscarServicio(catalogo, "Gata").precio === 280000
);

verificar(
    "Servicio inexistente",
    buscarServicio(catalogo, "Peluquería") === null
);

verificar(
    "Ruta de Gata",
    rutaDeServicio(catalogo, "Gata").join(" > ") ===
    "Patitas > Cirugías > Esterilización > Gata"
);

verificar(
    "Paquete con descuento",
    precioPaquete(catalogo.subcategorias[1]) === 702000
);

verificar(
    "Servicios en rango",
    serviciosEnRango(catalogo, 80000, 150000).length === 5
);

console.log("\n=== RESULTADO FINAL ===");

console.log("Pruebas correctas:", correctas);
console.log("Pruebas fallidas:", fallidas);

if (fallidas === 0) {
    console.log("Todas las pruebas fueron correctas");
} else {
    process.exitCode = 1;
}