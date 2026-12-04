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

# Cola FIFO – Recepción de Motor Patitas

En este ejercicio aprendí cómo funciona una cola utilizando nodos. La regla es que la primera mascota que llega es la primera que se atiende.

## Estado inicial: encolar las tres mascotas

Primero llegan Lola, Toby y Mía.

```text
frente                                      final
  |                                           |
  v                                           v
[LOLA]  →  [TOBY]  →  [MÍA]  →  null
```

- `frente` apunta a Lola porque fue la primera en llegar.
- `final` apunta a Mía porque fue la última en ingresar.
- Cada nodo está conectado con el siguiente.

## Después de desencolar una vez

La recepcionista llama a Lola y la saca de la fila.

```text
frente                  final
  |                       |
  v                       v
[TOBY]  →  [MÍA]  →  null
```

Ahora:
- Lola sale de la cola porque ya fue atendida.
- `frente` cambia y ahora apunta a Toby.
- `final` sigue apuntando a Mía.
- Toby será el próximo en ser atendido.

## Mi conclusión

Me quedó claro que una cola funciona como una fila en la vida real: el primero que llega es el primero que sale.

También entendí que `frente` indica quién sigue para ser atendido y `final` señala quién fue el último en llegar.

### Comparación de rendimiento: Cola enlazada vs. arreglo

| Estructura | Encolar | Desencolar | Tiempo total |
|---|---:|---:|---:|
| Cola enlazada | 18 ms | 13 ms | 31 ms |
| Arreglo | 4 ms | 11.271 ms | 11.275 ms |

Diferencia:

En la cola enlazada, agregar y retirar elementos es O(1) porque solamente actualizamos las referencias frente y final.

En el arreglo, push() es O(1) amortizado, pero shift() es O(n) porque debe desplazar los elementos restantes para retirar el primero.

Mi conclusión: entendí por qué nuestra cola enlazada resulta más eficiente para atender turnos: no necesita mover los demás elementos cada vez que sale una mascota.

Cálculo manual para la bitácora
Orden	Mascota	Tipo	Llegada	Inicio de atención	Finaliza
1	Toby	General	08:00	08:00	08:20
2	Luna	Urgencia	08:10	08:20	08:40
3	Kira	Urgencia	08:25	08:40	09:00
4	Rocky	Urgencia	09:00	09:00	09:20
5	Max	General	08:05	09:20	09:40
6	Simón	General	08:20	09:40	10:00
7	Nala	General	08:40	10:00	10:20

¿Por qué queda así?
1. 08:00: Toby comienza porque es el único que ha llegado.
2. 08:20: Toby termina. Luna ya llegó y tiene prioridad.
3. 08:40: Kira espera desde las 08:25 y tiene prioridad.
4. 09:00: Rocky acaba de llegar y se atiende antes que las consultas generales.
5. 09:20: Ya no hay urgencias. Comienza Max.
6. 09:40: Sigue Simón.
7. 10:00: Finalmente se atiende Nala.
Conclusión para la bitácora
La parte que más me llamó la atención fue entender que no basta con organizar las urgencias primero. También debemos revisar la hora de llegada, porque no podemos atender a una mascota que todavía no está en la clínica.

La atención termina a las 10:20 a. m. y se respeta la prioridad sin interrumpir ninguna consulta que ya comenzó.

### Comparación del cálculo manual y el programa

Al comparar los resultados, comprobé que los promedios de espera coinciden.

- **Urgencias:** 8.33 minutos.
- **Generales:** 58.75 minutos.

No encontré diferencias entre el cálculo manual y el resultado del programa. Por lo tanto, no fue necesario realizar correcciones.

**Conclusión:** La simulación respeta la prioridad de las urgencias y calcula correctamente los tiempos de espera.


### Comparación del cálculo manual con el programa

Al ejecutar la simulación y comparar los resultados con los cálculos que había realizado manualmente, comprobé que todos coincidían.

El programa respetó el orden de llegada y la prioridad de las urgencias cuando el consultorio quedaba libre.

También comprobé que los promedios de espera eran correctos:

- Urgencias: 8.33 minutos.
- Generales: 58.75 minutos.

**Síntoma:** No se presentaron diferencias entre los resultados.

**Hipótesis:** La lógica de las colas y la simulación estaban funcionando correctamente.

**Corrección:** No fue necesario realizar cambios en el código.

**Conclusión:** La simulación funcionó como esperaba y permitió comprobar cómo las urgencias tienen prioridad sobre las consultas generales.


### Prueba de deshacer y rehacer

Realicé la secuencia: agregar A, agregar B, eliminar A, deshacer, deshacer, rehacer, agregar C y rehacer.

Durante la prueba comprobé que:

- Las acciones nuevas se guardan en la pila de deshacer.
- Al deshacer, la acción pasa a la pila de rehacer.
- Al rehacer, la acción regresa a la pila de deshacer.
- Al agregar C, la pila de rehacer se vacía.
- El último intento de rehacer no produce cambios porque la pila está vacía.

**Conclusión:** El sistema cumple la regla de deshacer y rehacer utilizando dos pilas LIFO. También comprobé que una acción nueva elimina la posibilidad de recuperar acciones deshechas anteriormente.

### Estructuras del motor Patitas

| Estructura | Principio | Uso en Patitas | Complejidad |
|---|---|---|---|
| Lista enlazada | Secuencial | Guarda las atenciones de cada mascota. | Buscar y eliminar: O(n). |
| Cola | FIFO | Organiza las mascotas que esperan turno. | Agregar y retirar: O(1). |
| Pila | LIFO | Permite deshacer y rehacer cambios. | Apilar y desapilar: O(1). |
| Nodo | Enlace | Une los datos de las listas, colas y pilas. | Crear y enlazar: O(1). |

### Lo que aprendí

Con este trabajo aprendí que cada estructura tiene su función. La cola organiza los turnos, la pila ayuda a corregir errores y la lista guarda los historiales. También entendí que algunas operaciones son más rápidas que otras, dependiendo de cómo se hagan.

### Bitácora – Recursividad en el catálogo de Patitas

Antes de empezar a programar, revisé qué debe hacer cada función y cómo se puede resolver por partes.

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios()` | Cuando una categoría ya no tiene subcategorías. | Recorrer cada subcategoría y contar sus servicios. | Sumar los servicios de la categoría con los resultados de sus subcategorías. |
| `listarServicios()` | Cuando ya no hay más subcategorías para recorrer. | Entrar en cada subcategoría para buscar sus servicios. | Juntar los servicios encontrados y mostrarlos con el nombre de su categoría. |
| `calcularProfundidad()` | Cuando una categoría no tiene subcategorías, su profundidad es 1. | Calcular la profundidad de cada subcategoría. | Tomar la profundidad más grande y sumarle 1. |

### Lo que entendí

Me di cuenta de que la recursividad sirve para recorrer información que está dentro de otras categorías. En este caso, cada función revisa una categoría y va entrando en sus subcategorías hasta llegar al final. Después junta los resultados para obtener el total, mostrar los servicios o conocer qué tan profundo es el catálogo.


### Traza de la pila – Categoría Cirugías

Primero, la función entra a Cirugías y encuentra que no tiene servicios propios. Después revisa sus subcategorías.

En Esterilización encuentra 2 servicios (Gata y Perra), luego pasa a Limpieza dental y encuentra 1 servicio (Con anestesia).

Cuando termina de recorrer las subcategorías, regresa a Cirugías y suma los resultados: 0 + 2 + 1 = 3.

**Resultado final: 3 servicios.**

Con esta traza entendí que la función va entrando en cada categoría y luego regresa para juntar los resultados. 

### Error común: aplicar el descuento en cada llamada recursiva

Un error que se puede cometer en este ejercicio es aplicar el 10 % de descuento cada vez que la función entra en una subcategoría.

Por ejemplo, en el paquete de Cirugías tenemos:

| Servicio | Precio |
|---|---:|
| Gata | $280.000 |
| Perra | $350.000 |
| Con anestesia | $150.000 |
| **Total** | **$780.000** |

El cálculo correcto sería:

- Total: $780.000.
- Descuento del 10 %: $78.000.
- Precio final: **$702.000**.

Pero si aplicamos el descuento en cada llamada:

1. Esterilización: $630.000 - 10 % = $567.000.
2. Limpieza dental: $150.000 - 10 % = $135.000.
3. Sumamos los resultados: $567.000 + $135.000 = $702.000.
4. Aplicamos otro 10 % en Cirugías: $702.000 - $70.200 = **$631.800**.

El resultado sería incorrecto porque terminamos aplicando el descuento varias veces.

**Lo que aprendí:** primero debemos sumar todos los servicios de las categorías y subcategorías. Después, cuando tengamos el total, aplicamos el 10 % una sola vez. Así evitamos descontar de más y cobrar un precio equivocado.

### Impresión del historial al revés

Implementé `imprimirAlReves()` usando recursividad para mostrar las atenciones desde la más reciente hasta la más antigua.

Primero, la función avanza por los nodos hasta llegar al final de la lista. Después empieza a regresar e imprime cada atención.

Me di cuenta de que la pila de llamadas hace el trabajo de guardar el orden de las funciones pendientes. Por eso no tuve que crear otra pila ni utilizar arreglos.

**Lo que aprendí:** la recursividad permite recorrer la lista hacia adelante y mostrar los datos al revés, aprovechando el regreso de las llamadas.

### Comparación de operaciones: iterativas y recursivas

| Operación | Tiempo | Memoria |
|---|---|---|
| Contar elementos (iterativa) | O(n) | O(1) |
| Contar elementos (recursiva) | O(n) | O(n) |
| Sumar costos (iterativa) | O(n) | O(1) |
| Sumar costos (recursiva) | O(n) | O(n) |
| Buscar (iterativa) | O(n) | O(1) |
| Buscar (recursiva) | O(n) | O(n) |
| Imprimir al revés (iterativa)* | O(n) | O(n) |
| Imprimir al revés (recursiva) | O(n) | O(n) |

*Para imprimir al revés de forma iterativa normalmente se necesita una pila auxiliar.*

### Lo que aprendí

Me di cuenta de que las dos versiones pueden hacer el mismo trabajo, pero no gastan la misma memoria. La iterativa usa menos espacio porque va pasando de nodo en nodo. La recursiva va guardando llamadas en la pila y, cuando hay muchos datos, puede quedarse sin espacio, como me pasó con las 100.000 atenciones.

En conclusión, no siempre lo recursivo es mejor; toca saber cuándo conviene usar cada forma.


### Decisión de las versiones oficiales

Después de hacer las pruebas, decidí dejar estas versiones en el motor de Patitas:

| Operación | Versión elegida | ¿Por qué? |
|---|---|---|
| Contar atenciones | Iterativa | Usa menos memoria y funciona mejor con listas grandes. |
| Sumar costos | Iterativa | Hace la suma sin llenar la pila de llamadas. |
| Buscar una atención | Iterativa | Encuentra los datos sin tantas llamadas adicionales. |
| Imprimir al revés | Recursiva | Permite mostrar las atenciones desde la más reciente sin usar arreglos ni otra pila. |

### Lo que aprendí

Me di cuenta de que no siempre la recursividad es la mejor opción. Aunque ayuda a escribir algunas funciones de manera sencilla, también puede consumir mucha memoria.

Por eso prefiero dejar las operaciones principales en su versión iterativa y usar la recursividad cuando realmente sea útil.


# Cierre de bitácora – Proyecto Patitas Motor

Durante los MiniRetos desarrollé diferentes funcionalidades para simular el funcionamiento de una recepción veterinaria, aplicando estructuras de datos y algoritmos en JavaScript.

### MiniReto 1. Lista enlazada
Construí una lista enlazada con nodos que permiten almacenar y conectar registros. Implementé operaciones para agregar al inicio y al final, recorrer, buscar, insertar y eliminar elementos.

**Estructura elegida:** Lista enlazada, porque permite administrar registros dinámicamente y agregar elementos sin necesidad de reorganizar un arreglo completo.

### MiniReto 2. Cola de atención
Desarrollé una cola para organizar los turnos de las mascotas mediante las operaciones encolar y desencolar.

**Estructura elegida:** Cola FIFO, porque permite atender los turnos en orden de llegada y mantener una organización de la recepción.

### MiniReto 3. Pila y editor
Implementé una pila para controlar las operaciones de deshacer y rehacer. También desarrollé un editor que permite corregir registros de atención.

**Estructura elegida:** Pila LIFO, porque permite recuperar primero la última acción realizada, facilitando la corrección de errores.

### MiniReto 4. Historiales clínicos
Construí la gestión de historiales clínicos para almacenar las atenciones de cada mascota, consultar registros y mostrar las atenciones desde la más reciente hasta la más antigua.

**Estructura elegida:** Lista enlazada, porque permite agregar y consultar registros de manera dinámica para cada mascota.

### MiniReto 5. Simulación de recepción
Desarrollé una simulación de la mañana veterinaria, registrando las llegadas, organizando las atenciones y calculando los tiempos de espera. También probé la corrección de un registro equivocado utilizando las operaciones de deshacer y rehacer.

**Estructuras elegidas:** Cola para administrar los turnos, listas enlazadas para los historiales y pila para controlar los cambios.

### MiniReto 6. Catálogo de servicios y recursividad
Construí un catálogo jerárquico con categorías, subcategorías y servicios. Implementé funciones para contar, buscar, listar, calcular la profundidad, sumar precios y aplicar descuentos.

**Estructura elegida:** Objeto jerárquico con arreglos anidados, porque permite representar las categorías y sus relaciones. Utilicé recursividad para recorrer los diferentes niveles.

### MiniReto 7. Pruebas y documentación
Finalmente, construí pruebas para verificar el funcionamiento de Nodo, Cola, Pila y Lista enlazada, incluyendo casos normales y casos borde. También documenté el proyecto en el README, explicando sus funcionalidades, estructuras y complejidades.

**Estrategia elegida:** Pruebas con `assert` para comprobar los resultados esperados y detectar posibles errores.

### Reflexión final

Este proyecto me permitió comprender que elegir una estructura de datos depende del problema que se necesita resolver. Aprendí a utilizar listas para almacenar información, colas para organizar turnos, pilas para controlar acciones y recursividad para recorrer estructuras jerárquicas.

También fortalecí mi capacidad para dividir un problema en partes pequeñas, probar cada funcionalidad y corregir errores sin afectar el funcionamiento general del sistema.