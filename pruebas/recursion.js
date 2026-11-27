const RegistroClinico = require("../src/dominio/RegistroClinico");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const assert = require("node:assert/strict");

const registro = new RegistroClinico();

registro.registrarAtencion("Lola", {
    motivo: "Vacunación anual", costo: 85000
});

registro.registrarAtencion("Lola", {
    motivo: "Control de peso", costo: 40000
});

registro.registrarAtencion("Lola", {
    motivo: "Limpieza dental", costo: 150000
});

registro.registrarAtencion("Toby", {
    motivo: "Consulta por cojera", costo: 60000
});

registro.registrarAtencion("Toby", {
    motivo: "Radiografía de pata", costo: 120000
});

registro.registrarAtencion("Toby", {
    motivo: "Vacunación anual", costo: 85000
});

registro.registrarAtencion("Mía", {
    motivo: "Esterilización", costo: 280000
});

registro.registrarAtencion("Mía", {
    motivo: "Control posquirúrgico", costo: 0
});

for (const mascota in registro.historiales) {
    const lista = registro.historiales[mascota];

    let totalIterativo = 0;

    lista.recorrer(function(dato) {
        totalIterativo += dato.costo;
    });

    const totalRecursivo = lista.costoTotalRecursivo();

    function condicion(dato) {
        return dato.motivo === "Vacunación anual";
    }

    assert.equal(
        lista.obtenerTamanio(),
        lista.tamanioRecursivo()
    );

    assert.equal(totalIterativo, totalRecursivo);

    assert.equal(
        lista.buscar(condicion),
        lista.buscarRecursivo(condicion)
    );

    console.log("\n=== " + mascota + " ===");

    console.log("Tamaño iterativo:", lista.obtenerTamanio());
    console.log("Tamaño recursivo:", lista.tamanioRecursivo());
    console.log("Costo iterativo:", totalIterativo);
    console.log("Costo recursivo:", totalRecursivo);
    console.log("Búsqueda recursiva:", lista.buscarRecursivo(condicion));

    console.log("Historial al revés:");
    lista.imprimirAlReves();
}

// Lista vacía

const vacia = new ListaEnlazada();

assert.equal(vacia.tamanioRecursivo(), 0);
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(vacia.buscarRecursivo(() => true), null);

// Prueba con 100.000 nodos

console.log("\n=== PRUEBA CON 100000 NODOS ===");

const listaGrande = new ListaEnlazada();

for (let i = 0; i < 100000; i++) {
    listaGrande.agregarAlFinal({
        motivo: "Atención " + i,
        costo: 1000
    });
}

console.log("Tamaño iterativo:", listaGrande.obtenerTamanio());

try {
    console.log(
        "Tamaño recursivo:",
        listaGrande.tamanioRecursivo()
    );
} catch (error) {
    console.log("Error encontrado:", error.name);
    console.log(error.message);
}

console.log("\nPruebas finalizadas");