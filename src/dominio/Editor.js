const Pila = require("../estructuras/Pila");

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        let lista = this.registro.historiales[mascota];
        let anterior = null;

        if (lista) {
            anterior = lista.cola;
        }

        this.registro.registrarAtencion(mascota, atencion);

        lista = this.registro.historiales[mascota];

        const accion = {
            tipo: "agregar",
            mascota: mascota,
            nodo: lista.cola,
            anterior: anterior
        };

        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, condicion) {
        const lista = this.registro.historiales[mascota];

        if (!lista) {
            return null;
        }

        let actual = lista.cabeza;
        let anterior = null;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const accion = {
                    tipo: "eliminar",
                    mascota: mascota,
                    nodo: actual,
                    anterior: anterior
                };

                this.quitar(accion);

                this.pilaDeshacer.apilar(accion);
                this.pilaRehacer = new Pila();

                return actual.dato;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }

    quitar(accion) {
        const lista = this.registro.historiales[accion.mascota];
        const nodo = accion.nodo;
        const anterior = accion.anterior;

        if (anterior === null) {
            lista.cabeza = nodo.siguiente;
        } else {
            anterior.siguiente = nodo.siguiente;
        }

        if (nodo === lista.cola) {
            lista.cola = anterior;
        }

        nodo.siguiente = null;
        lista.tamanio--;
    }

    restaurar(accion) {
        const lista = this.registro.historiales[accion.mascota];
        const nodo = accion.nodo;
        const anterior = accion.anterior;

        if (anterior === null) {
            nodo.siguiente = lista.cabeza;
            lista.cabeza = nodo;
        } else {
            nodo.siguiente = anterior.siguiente;
            anterior.siguiente = nodo;
        }

        if (nodo.siguiente === null) {
            lista.cola = nodo;
        }

        lista.tamanio++;
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar();

        if (accion === null) {
            return null;
        }

        if (accion.tipo === "agregar") {
            this.quitar(accion);
        } else {
            this.restaurar(accion);
        }

        this.pilaRehacer.apilar(accion);

        return accion;
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar();

        if (accion === null) {
            return null;
        }

        if (accion.tipo === "agregar") {
            this.restaurar(accion);
        } else {
            this.quitar(accion);
        }

        this.pilaDeshacer.apilar(accion);

        return accion;
    }
}

module.exports = Editor;