const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = {};
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales[mascota]) {
            this.historiales[mascota] = new ListaEnlazada();
        }

        this.historiales[mascota].agregarAlFinal(atencion);
    }
}

module.exports = RegistroClinico;