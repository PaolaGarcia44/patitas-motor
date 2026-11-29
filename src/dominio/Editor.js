
const RegistroClinico = require("../dominio/RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
    constructor() {
        this.registro = new RegistroClinico();
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    // Agregar una atención
    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);

        this.pilaDeshacer.apilar({
            tipo: "agregar",
            mascota: mascota,
            atencion: atencion
        });

        this.limpiarRehacer();

        return atencion;
    }

    // Eliminar una atención
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        const eliminada = historial.eliminar(condicion);

        if (eliminada !== null) {
            this.pilaDeshacer.apilar({
                tipo: "eliminar",
                mascota: mascota,
                atencion: eliminada
            });

            this.limpiarRehacer();
        }

        return eliminada;
    }

    // Deshacer última acción
    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaDeshacer.desapilar();

        if (accion.tipo === "agregar") {
            const historial = this.registro.obtenerHistorial(accion.mascota);

            historial.eliminar(function(atencion) {
                return atencion === accion.atencion;
            });

        } else if (accion.tipo === "eliminar") {
            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
        }

        this.pilaRehacer.apilar(accion);

        return true;
    }

    // Rehacer última acción deshecha
    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === "agregar") {
            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );

        } else if (accion.tipo === "eliminar") {
            const historial = this.registro.obtenerHistorial(accion.mascota);

            historial.eliminar(function(atencion) {
                return atencion === accion.atencion;
            });
        }

        this.pilaDeshacer.apilar(accion);

        return true;
    }

    // Limpiar acciones que ya no se pueden rehacer
    limpiarRehacer() {
        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }
    }
}

module.exports = Editor;
