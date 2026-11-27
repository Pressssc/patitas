const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

const turnos = [
    { mascota: "Toby", horaLlegada: 480, tipo: "General", motivo: "Control de vacunas" },
    { mascota: "Max", horaLlegada: 485, tipo: "General", motivo: "Revisión de piel" },
    { mascota: "Luna", horaLlegada: 490, tipo: "Urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", horaLlegada: 500, tipo: "General", motivo: "Corte de uñas" },
    { mascota: "Kira", horaLlegada: 505, tipo: "Urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", horaLlegada: 520, tipo: "General", motivo: "Desparasitación" },
    { mascota: "Rocky", horaLlegada: 540, tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

function convertirHora(minutos) {
    const hora = Math.floor(minutos / 60);
    const minuto = minutos % 60;

    if (minuto < 10) {
        return hora + ":0" + minuto;
    }

    return hora + ":" + minuto;
}

function simular(alTerminar) {
    const recepcion = new Recepcion();

    let tiempo = 480;
    let siguienteLlegada = 0;
    let consultorioLibre = 480;
    let turnoActual = null;

    let esperaUrgencias = 0;
    let esperaGenerales = 0;

    let cantidadUrgencias = 0;
    let cantidadGenerales = 0;

    console.log("=== SIMULACIÓN DE LA MAÑANA ===");

    while (
        siguienteLlegada < turnos.length ||
        !recepcion.estaVacia() ||
        turnoActual !== null
    ) {
        // Registrar llegadas

        while (
            siguienteLlegada < turnos.length &&
            turnos[siguienteLlegada].horaLlegada <= tiempo
        ) {
            recepcion.registrarLlegada(turnos[siguienteLlegada]);
            siguienteLlegada++;
        }

        // Finalizar la atención anterior

        if (turnoActual !== null && tiempo >= consultorioLibre) {
            if (alTerminar) {
                alTerminar(turnoActual, tiempo);
            }

            turnoActual = null;
        }

        // Atender a la siguiente mascota

        if (turnoActual === null && !recepcion.estaVacia()) {
            turnoActual = recepcion.llamarSiguiente();

            const espera = tiempo - turnoActual.horaLlegada;

            console.log(
                turnoActual.mascota,
                "| Llegada:", convertirHora(turnoActual.horaLlegada),
                "| Atención:", convertirHora(tiempo),
                "| Espera:", espera, "minutos"
            );

            if (turnoActual.tipo === "Urgencia") {
                esperaUrgencias += espera;
                cantidadUrgencias++;
            } else {
                esperaGenerales += espera;
                cantidadGenerales++;
            }

            consultorioLibre = tiempo + 20;
        }

        // Avanzar al siguiente evento

        let siguienteEvento = Infinity;

        if (siguienteLlegada < turnos.length) {
            siguienteEvento = turnos[siguienteLlegada].horaLlegada;
        }

        if (turnoActual !== null && consultorioLibre < siguienteEvento) {
            siguienteEvento = consultorioLibre;
        }

        if (siguienteEvento === Infinity) {
            break;
        }

        tiempo = siguienteEvento;
    }

    console.log("\n=== PROMEDIOS ===");

    if (cantidadUrgencias > 0) {
        console.log(
            "Urgencias:",
            (esperaUrgencias / cantidadUrgencias).toFixed(2),
            "minutos"
        );
    }

    if (cantidadGenerales > 0) {
        console.log(
            "Generales:",
            (esperaGenerales / cantidadGenerales).toFixed(2),
            "minutos"
        );
    }
}

// Ejecutar directamente la simulación del día 2

if (require.main === module) {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    let errorSimulado = false;

    function registrarAtencion(turno, tiempo) {
        const atencion = {
            fecha: "Sábado",
            motivo: turno.motivo,
            horaFinal: convertirHora(tiempo),
            veterinario: "Sin asignar",
            costo: null
        };

        if (!errorSimulado) {
            console.log("\nRegistrando atención en mascota equivocada");

            editor.agregar("Max", atencion);

            console.log("Error detectado. Deshaciendo registro");

            editor.deshacer();

            console.log("Registrando atención correctamente");

            errorSimulado = true;
        }

        editor.agregar(turno.mascota, atencion);
    }

    simular(registrarAtencion);

    console.log("\n=== HISTORIALES ACTUALIZADOS ===");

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

    console.log("\nTotal de atenciones registradas:", totalAtenciones);

    const recepcionVacia = new Recepcion();

    recepcionVacia.llamarSiguiente();
}

module.exports = {
    simular,
    convertirHora
};