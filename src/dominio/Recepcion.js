const Cola = require ("../estructuras/Cola")

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    // Registrar la llegada de una mascota
    registrarLlegada(turno) {
        if (turno.tipo === "Urgencia") {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === "General") {
            this.generales.encolar(turno);
        }
    }

    // Llamar al siguiente turno
    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        }

        return null;
    }
}

module.exports = Recepcion;