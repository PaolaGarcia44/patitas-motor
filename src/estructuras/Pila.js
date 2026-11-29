
class Nodo {
    constructor(dato) {
        this.dato = dato;
        this.siguiente = null;
    }
}

class Pila {
    constructor() {
        this.tope = null;
        this.contador = 0;
    }

    // Agregar un elemento
    apilar(dato) {
        const nuevo = new Nodo(dato);

        nuevo.siguiente = this.tope;
        this.tope = nuevo;

        this.contador++;
    }

    // Eliminar y devolver el último elemento
    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;

        this.contador--;

        return dato;
    }

    // Consultar el último elemento
    verTope() {
        if (this.estaVacia()) {
            return null;
        }

        return this.tope.dato;
    }

    // Comprobar si está vacía
    estaVacia() {
        return this.tope === null;
    }

    // Consultar cantidad de elementos
    tamanio() {
        return this.contador;
    }
}

module.exports = Pila;
