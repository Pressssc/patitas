const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");

const {
    simular,
    convertirHora
} = require("./src/simulacion");

const {
    catalogo,
    listarCatalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("./src/dominio/catalogo");

const registro = new RegistroClinico();
const editor = new Editor(registro);

console.log("================================");
console.log("      MOTOR PATITAS v1.0");
console.log("================================");

// SECCIÓN 1

console.log("\n1. CATÁLOGO DE SERVICIOS");

listarCatalogo(catalogo);

console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

// SECCIÓN 2

console.log("\n2. SIMULACIÓN DE LA MAÑANA");

simular(function(turno, tiempo) {
    editor.agregar(turno.mascota, {
        fecha: "Sábado",
        motivo: turno.motivo,
        horaFinal: convertirHora(tiempo),
        costo: null
    });
});

// SECCIÓN 3

console.log("\n3. DESHACER Y REHACER");

const atencionIncorrecta = {
    motivo: "Registro equivocado",
    costo: 0
};

editor.agregar("Max", atencionIncorrecta);

console.log("Atención registrada por error en Max");

console.log(
    "Atenciones de Max:",
    registro.historiales["Max"].obtenerTamanio()
);

editor.deshacer();

console.log("Deshacer: registro incorrecto eliminado");

console.log(
    "Atenciones de Max:",
    registro.historiales["Max"].obtenerTamanio()
);

editor.rehacer();

console.log("Rehacer: registro recuperado");

console.log(
    "Atenciones de Max:",
    registro.historiales["Max"].obtenerTamanio()
);

editor.deshacer();

console.log("Corrección definitiva: registro eliminado");

// SECCIÓN 4

console.log("\n4. HISTORIALES FINALES");

let totalAtenciones = 0;

for (const mascota in registro.historiales) {
    const historial = registro.historiales[mascota];

    console.log("\nMascota:", mascota);

    historial.recorrer(function(atencion) {
        console.log("Motivo:", atencion.motivo);
        console.log("Hora final:", atencion.horaFinal);
    });

    console.log("Atenciones:", historial.obtenerTamanio());

    totalAtenciones += historial.obtenerTamanio();
}

console.log("\nTotal de atenciones:", totalAtenciones);

// SECCIÓN 5

console.log("\n5. BÚSQUEDA Y PRECIO DE PAQUETES");

const servicio = buscarServicio(catalogo, "Gata");

console.log("Servicio encontrado:", servicio);

const ruta = rutaDeServicio(catalogo, "Gata");

console.log("Ruta:", ruta.join(" > "));

const cirugias = catalogo.subcategorias[1];

console.log("Paquete de cirugías: $" + precioPaquete(cirugias));

console.log("\n=== FIN DE LA DEMOSTRACIÓN ===");