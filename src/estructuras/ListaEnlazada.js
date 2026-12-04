const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // Agregar un nodo al final
    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }

        this.tamanio++;
    }

    // Agregar un nodo al inicio
    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }

        this.tamanio++;
    }


   // Recorrer la lista
recorrer(callback) {
    let actual = this.cabeza;

    while (actual !== null) {
        callback(actual.dato);

        actual = actual.siguiente;
    }
}

 // Convertir la lista en un arreglo
aArreglo() {
    const arreglo = [];

    this.recorrer(function(dato) {
        arreglo.push(dato);
    });

    return arreglo;
}

// Saber si la lista está vacía
estaVacia() {
    return this.tamanio === 0;
}

// Obtener la cantidad de nodos
obtenerTamanio() {
    return this.tamanio;
}
// Buscar un nodo que cumpla con una condición
buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {

        if (condicion(actual.dato)) {
            return actual.dato;
        }

        actual = actual.siguiente;
    }

    return null;
}

// Insertar un nodo después de un nodo que cumpla con una condición
insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {

        if (condicion(actual.dato)) {
            const nuevo = new Nodo(dato);

            nuevo.siguiente = actual.siguiente;
            actual.siguiente = nuevo;

            if (actual === this.cola) {
                this.cola = nuevo;
            }

            this.tamanio++;

            return true;
        }

        actual = actual.siguiente;
    }

    return false;
}


eliminar(condicion) {
    let actual = this.cabeza;
    let anterior = null;

    while (actual !== null) {

        if (condicion(actual.dato)) {

            // Si estamos eliminando la cabeza
            if (anterior === null) {
                this.cabeza = actual.siguiente;
            } else {
                anterior.siguiente = actual.siguiente;
            }

            // Si estamos eliminando la cola
            if (actual === this.cola) {
                this.cola = anterior;
            }

            this.tamanio--;

            return actual.dato;
        }

        anterior = actual;
        actual = actual.siguiente;
    }

    return null;
}

// CONTAR ELEMENTOS CON RECURSIVIDAD
tamanioRecursivo() {
    return this.contarDesde(this.cabeza);
}

contarDesde(nodo) {
    // Caso base
    if (nodo === null) {
        return 0;
    }

    // Contar el nodo actual y continuar
    return 1 + this.contarDesde(nodo.siguiente);
}


// SUMAR COSTOS CON RECURSIVIDAD
costoTotalRecursivo() {
    return this.sumarDesde(this.cabeza);
}

sumarDesde(nodo) {
    // Caso base
    if (nodo === null) {
        return 0;
    }

    let costo = 0;

    if (nodo.dato.costo !== undefined) {
        costo = nodo.dato.costo;
    }

    return costo + this.sumarDesde(nodo.siguiente);
}


// BUSCAR UN ELEMENTO CON RECURSIVIDAD
buscarRecursivo(condicion) {
    return this.buscarDesde(this.cabeza, condicion);
}

buscarDesde(nodo, condicion) {
    // Caso base
    if (nodo === null) {
        return null;
    }

    // Revisar si el dato cumple la condición
    if (condicion(nodo.dato)) {
        return nodo.dato;
    }

    // Continuar con el siguiente nodo
    return this.buscarDesde(nodo.siguiente, condicion);
}

// Imprimir el historial desde la atención más reciente
imprimirAlReves() {
    this.imprimirDesde(this.cabeza);
}

// Recorrer la lista de forma recursiva
imprimirDesde(nodo) {

    // Caso base
    if (nodo === null) {
        return;
    }

    // Avanzar hasta el último nodo
    this.imprimirDesde(nodo.siguiente);

    // Imprimir cuando la función empieza a regresar
    console.log(nodo.dato);

}
}



module.exports = ListaEnlazada;