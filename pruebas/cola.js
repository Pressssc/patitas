const Cola = require("../src/estructuras/Cola");
const assert = require("node:assert/strict");

const cola = new Cola();

const turnos = [
    { mascota: "Lola", tutor: "Ana", horaLlegada: "8:00", motivo: "Vacunación" },
    { mascota: "Toby", tutor: "Juan", horaLlegada: "8:05", motivo: "Consulta" },
    { mascota: "Mía", tutor: "Laura", horaLlegada: "8:10", motivo: "Control" },
    { mascota: "Max", tutor: "Carlos", horaLlegada: "8:15", motivo: "Revisión" },
    { mascota: "Luna", tutor: "Sofia", horaLlegada: "8:20", motivo: "Vacunación" }
];

for (const turno of turnos) {
    cola.encolar(turno);
}

console.log("=== SALA DE ESPERA ===");
console.log("Turnos pendientes:", cola.tamanio());
console.log("Siguiente mascota:", cola.verFrente());

console.log("\n=== ORDEN DE ATENCIÓN ===");

for (const turno of turnos) {
    const atendido = cola.desencolar();

    assert.equal(atendido, turno);
    console.log(atendido.mascota);
}

assert.equal(cola.desencolar(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.estaVacia(), true);

console.log("Cola vacía:", cola.estaVacia());
console.log("Desencolar vacía:", cola.desencolar());

// Comparación de rendimiento

const colaGrande = new Cola();
const arreglo = [];
const cantidad = 100000;

const turno = {
    mascota: "Lola",
    tutor: "Ana",
    horaLlegada: "8:00",
    motivo: "Consulta"
};

console.log("\n=== COMPARACIÓN DE RENDIMIENTO ===");

console.time("Cola - encolar");

for (let i = 0; i < cantidad; i++) {
    colaGrande.encolar(turno);
}

console.timeEnd("Cola - encolar");

console.time("Cola - desencolar");

while (!colaGrande.estaVacia()) {
    colaGrande.desencolar();
}

console.timeEnd("Cola - desencolar");

console.time("Arreglo - push");

for (let i = 0; i < cantidad; i++) {
    arreglo.push(turno);
}

console.timeEnd("Arreglo - push");

console.time("Arreglo - shift");

while (arreglo.length > 0) {
    arreglo.shift();
}

console.timeEnd("Arreglo - shift");