const RegistroClinico = require("./dominio/RegistroClinico");

const registro = new RegistroClinico();

// Atenciones de Lola

registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// Atenciones de Toby

registro.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// Atenciones de Mía

registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});

// Reporte de historiales

console.log("=== MOTOR PATITAS v1.0 ===");

for (const mascota in registro.historiales) {
    const historial = registro.historiales[mascota];

    let total = 0;

    console.log("\n=== " + mascota + " ===");

    historial.recorrer(function(atencion) {
        console.log(
            atencion.fecha,
            atencion.motivo,
            atencion.veterinario,
            "$" + atencion.costo
        );

        total += atencion.costo;
    });

    console.log("Número de atenciones:", historial.obtenerTamanio());
    console.log("Costo total: $" + total);

    // Buscar la última vacunación

    let ultimaVacuna = null;

    historial.buscar(function(atencion) {
        if (atencion.motivo === "Vacunación anual") {
            ultimaVacuna = atencion;
        }

        return false;
    });

    if (ultimaVacuna !== null) {
        console.log("Última vacunación:", ultimaVacuna.fecha);
    } else {
        console.log("Última vacunación: sin registro");
    }
}