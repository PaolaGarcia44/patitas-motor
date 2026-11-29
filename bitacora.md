diagrama de nodos y flechas. Después “pierde” un enlace a propósito

       cabeza
          |
          v
   +----------------+
   |     NODO 1     |
   |   Vacunación   |
   |    $85.000     |
   +----------------+
          |
          v
   +----------------+
   |     NODO 2     |
   | Control de peso|
   |    $40.000     |
   +----------------+
          |
          v
   +----------------+
   |     NODO 3     |
   | Limpieza dental|
   |   $150.000     |
   +----------------+
          |
          v
         null



En este ejercicio aprendí que los nodos necesitan estar conectados para poder recorrer toda la lista. Al principio teníamos las tres atenciones de Lola organizadas por fecha y cada nodo apuntaba al siguiente.

Después hice una prueba cambiando `nodo1.siguiente` por `null`. Al ejecutar el recorrido, solamente apareció la primera atención, porque el programa ya no encontró una conexión para continuar.

Con esto entendí que, aunque los otros nodos todavía existen, si pierdo un enlace ya no puedo llegar a ellos desde la cabeza. ¡Así que hay que tener mucho cuidado con las conexiones para no dejar información por fuera!


# 1. Agregar a una lista vacía

Cuando la lista está vacía, no tenemos ningún nodo y cabeza tiene el valor null.

**Estado inicial:**

```text
cabeza
   |
   v
  null
```

**Agregar al inicio o al final:**

Como no hay ningún nodo, el nuevo será el primero y también el último.

```text
cabeza
   |
   v
+-----------+
|   NUEVO   |
+-----------+
     |
     v
    null
```

**Referencias que cambian:**
- cabeza ahora apunta al nodo nuevo.
- nuevo.siguiente queda en null.

# 2. Agregar a una lista que tiene un nodo

Inicialmente tenemos:

```text
cabeza
   |
   v
+-----------+
|  NODO A   |
+-----------+
     |
     v
    null
```

**A. Agregar al final**

El nuevo nodo se conecta después del nodo A.

```text
cabeza
   |
   v
+-----------+       +-----------+
|  NODO A   | ----> |   NUEVO   |
+-----------+       +-----------+
                         |
                         v
                        null
```

¿Qué cambia?
- nodoA.siguiente ahora apunta al nuevo nodo.
- nuevo.siguiente queda en null.
- cabeza sigue apuntando al nodo A.

**B. Agregar al inicio**

El nuevo nodo queda antes del nodo A.

```text
cabeza
   |
   v
+-----------+       +-----------+
|   NUEVO   | ----> |  NODO A   |
+-----------+       +-----------+
                         |
                         v
                        null
```

¿Qué cambia?
- nuevo.siguiente apunta al nodo A.
- cabeza ahora apunta al nodo nuevo.
- El nodo A conserva su conexión con null.

# 3. Agregar a una lista con varios nodos

Inicialmente tenemos tres nodos conectados:

```text
cabeza
   |
   v
+-----------+     +-----------+     +-----------+
|  NODO A   | --> |  NODO B   | --> |  NODO C   |
+-----------+     +-----------+     +-----------+
                                          |
                                          v
                                         null
```

**A. Agregar al final**

El nuevo nodo se conecta después del último nodo, que es el C.

```text
cabeza
   |
   v
+-----------+     +-----------+     +-----------+     +-----------+
|  NODO A   | --> |  NODO B   | --> |  NODO C   | --> |   NUEVO   |
+-----------+     +-----------+     +-----------+     +-----------+
                                                             |
                                                             v
                                                            null
```

¿Qué cambia?
- nodoC.siguiente ahora apunta al nodo nuevo.
- nuevo.siguiente queda en null.
- cabeza sigue apuntando al nodo A.

**B. Agregar al inicio**

El nuevo nodo se coloca antes del nodo A.

```text
cabeza
   |
   v
+-----------+     +-----------+     +-----------+     +-----------+
|   NUEVO   | --> |  NODO A   | --> |  NODO B   | --> |  NODO C   |
+-----------+     +-----------+     +-----------+     +-----------+
                                                             |
                                                             v
                                                            null
```

¿Qué cambia?
- nuevo.siguiente apunta al nodo A.
- cabeza ahora apunta al nodo nuevo.
- Los demás nodos conservan sus conexiones.

# Complejidad de las operaciones de la lista enlazada

En este minireto aprendí que no todas las operaciones de una lista enlazada tienen la misma complejidad. Algunas son bastante rápidas porque ya tenemos referencias como `cabeza` y `cola`, mientras que otras necesitan recorrer varios nodos para encontrar lo que estamos buscando.

Esta es la complejidad de cada operación que construimos:

| Operación | Complejidad | ¿Por qué? |
|---|---|---|
| `agregarAlInicio()` | O(1) | Solo necesitamos conectar el nuevo nodo con la cabeza y actualizarla. |
| `agregarAlFinal()` | O(1) | Ya tenemos la referencia `cola`, así que no necesitamos recorrer la lista. |
| `estaVacia()` | O(1) | Solo comprobamos si el tamaño es cero. |
| `obtenerTamanio()` | O(1) | Simplemente devolvemos el valor de `tamanio`. |
| `recorrer()` | O(n) | Tenemos que visitar todos los nodos para ejecutar la función. |
| `aArreglo()` | O(n) | Recorremos la lista y guardamos cada dato en un arreglo. |
| `buscar()` | O(n) | En el peor caso debemos revisar todos los nodos para encontrar lo que buscamos. |
| `insertarDespuesDe()` | O(n) | Primero debemos encontrar el nodo donde queremos insertar y después realizar la conexión. |
| `eliminar()` | O(n) | Necesitamos recorrer la lista para encontrar el nodo y conocer cuál es el anterior. |

## ¿Por qué eliminar la cola requiere recorrer la lista?

Esta fue una de las cosas que más me llamó la atención.

Al principio pensaba que eliminar el último nodo sería muy fácil, porque ya tenemos una referencia llamada `cola` que nos indica dónde termina la lista.

Pero resulta que hay un detalle: nuestra lista es simplemente enlazada, es decir, cada nodo solamente conoce al siguiente, no al anterior.

Por ejemplo, tenemos:

```text
cabeza
  |
  v
[NODO A] → [NODO B] → [NODO C] → null
                              ↑
                             cola
```

Si queremos eliminar el nodo C, necesitamos que el nodo B se convierta en la nueva cola y que su propiedad `siguiente` quede en `null`.

El problema es que la cola solamente nos permite llegar al nodo C. No tenemos una conexión directa para regresar al nodo B.

Por eso debemos comenzar desde la cabeza y recorrer los nodos hasta encontrar al que está antes de la cola.

```text
[NODO A] → [NODO B] → [NODO C]

              |
              v
       Nueva cola

[NODO A] → [NODO B] → null
```

Por esta razón, eliminar la cola tiene una complejidad O(n).

## Mi conclusión

La verdad, me sorprendió ver todo lo que se puede hacer con una estructura que al principio parecía solamente un montón de cajitas conectadas.

Aprendí que tener las referencias `cabeza` y `cola` nos ahorra bastante trabajo al agregar elementos, porque no necesitamos recorrer toda la lista.

También entendí que, aunque tengamos una cola, eso no significa que podamos regresar fácilmente al nodo anterior. Para eso necesitaríamos una estructura diferente, como una lista doblemente enlazada.

Me quedó claro que no se trata solamente de hacer que el código funcione, sino de buscar una manera de hacerlo sin darle tantas vueltas al asunto. ¡Quién iba a pensar que conectar unas cajitas tenía tanta ciencia!

# Comparación entre ListaEnlazada y arreglo

En este ejercicio aprendí que las listas enlazadas y los arreglos permiten guardar información, pero cada uno tiene ventajas dependiendo de la operación.

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder a posición k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar el primero | O(1) | O(n) |

**Lo que aprendí:**

La lista enlazada facilita agregar y eliminar elementos al inicio porque solamente debemos actualizar las conexiones.

También puede agregar al final en O(1) gracias a la referencia `cola`.

En cambio, el arreglo permite acceder rápidamente a una posición mediante su índice, pero necesita desplazar elementos cuando agregamos o eliminamos al principio.

**Mi conclusión:**

Me sorprendió descubrir que ninguna estructura es mejor para todo. Cada una tiene sus ventajas y debemos escogerla dependiendo de lo que necesitemos hacer.

¡Resulta que hasta para organizar unas atenciones veterinarias hay que saber escoger bien las herramientas!