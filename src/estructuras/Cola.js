const Nodo = require("../estructuras/Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this._tamanio = 0;
    }

    // Agregar una mascota a la fila
    encolar(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }

        this._tamanio++;
    }

    // Atender y retirar la primera mascota
    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.frente.dato;

        this.frente = this.frente.siguiente;

        this._tamanio--;

        if (this.estaVacia()) {
            this.final = null;
        }

        return dato;
    }

    // Consultar quién sigue sin retirarlo
    verFrente() {
        if (this.estaVacia()) {
            return null;
        }

        return this.frente.dato;
    }

    // Comprobar si la cola está vacía
    estaVacia() {
        return this._tamanio === 0;
    }

    // Consultar cuántos esperan
    tamanio() {
        return this._tamanio;
    }
}

module.exports = Cola;