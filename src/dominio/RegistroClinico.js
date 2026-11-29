
const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = {};
    }

    obtenerHistorial(nombreMascota) {

        if (!this.historiales[nombreMascota]) {
            this.historiales[nombreMascota] = new ListaEnlazada();
        }

        return this.historiales[nombreMascota];
    }
    registrarAtencion(mascota, atencion) {
    const historial = this.obtenerHistorial(mascota);

    historial.agregarAlFinal(atencion);
}
}

module.exports = RegistroClinico;
