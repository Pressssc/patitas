const Nodo = require("../src/estructuras/Nodo");

const n1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Rios",
    costo: 85000
});

const n2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gomez",
    costo: 40000
});

const n3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Rios",
    costo: 150000
});

n1.siguiente = n2;
n2.siguiente = n3;

const cabeza = n1;

let actual = cabeza;

console.log("=== historial lola===");

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}

let total = 0;
actual = cabeza;

while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}

console.log("Costo total: $" + total);

n1.siguiente = null;
actual = cabeza;

console.log("Hsitorial con enlace perdido");

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}