const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");
const assert = require("node:assert/strict");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { motivo: "A", costo: 10000 };
const B = { motivo: "B", costo: 20000 };
const C = { motivo: "C", costo: 30000 };

function mostrarPila(pila) {
    let actual = pila.tope;
    const acciones = [];

    while (actual !== null) {
        acciones.push(
            actual.dato.tipo + " " +
            actual.dato.nodo.dato.motivo
        );

        actual = actual.siguiente;
    }

    return acciones;
}

function mostrarEstado(paso, esperado) {
    const historial = registro.historiales["Lola"];
    const datos = historial.aArreglo();
    const motivos = [];

    for (const dato of datos) {
        motivos.push(dato.motivo);
    }

    assert.deepEqual(motivos, esperado);
    assert.equal(historial.obtenerTamanio(), esperado.length);

    if (esperado.length === 0) {
        assert.equal(historial.cabeza, null);
        assert.equal(historial.cola, null);
    } else {
        assert.equal(historial.cabeza.dato.motivo, esperado[0]);
        assert.equal(historial.cola.dato.motivo, esperado[esperado.length - 1]);
        assert.equal(historial.cola.siguiente, null);
    }

    console.log("\n" + paso);
    console.log("Historial:", motivos);
    console.log("Deshacer:", mostrarPila(editor.pilaDeshacer));
    console.log("Rehacer:", mostrarPila(editor.pilaRehacer));
}

assert.equal(editor.deshacer(), null);
assert.equal(editor.rehacer(), null);

editor.agregar("Lola", A);
mostrarEstado("1. Agregar A", ["A"]);

editor.agregar("Lola", B);
mostrarEstado("2. Agregar B", ["A", "B"]);

editor.eliminar("Lola", dato => dato.motivo === "A");
mostrarEstado("3. Eliminar A", ["B"]);

editor.deshacer();
mostrarEstado("4. Deshacer", ["A", "B"]);

editor.deshacer();
mostrarEstado("5. Deshacer", ["A"]);

editor.rehacer();
mostrarEstado("6. Rehacer", ["A", "B"]);

editor.agregar("Lola", C);
mostrarEstado("7. Agregar C", ["A", "B", "C"]);

assert.equal(editor.rehacer(), null);
mostrarEstado("8. Rehacer", ["A", "B", "C"]);

console.log("\nTodas las pruebas fueron correctas");