# 🐾 Motor Patitas – Registro Clínico Veterinario

## Descripción
Proyecto desarrollado en JavaScript para administrar los historiales clínicos de diferentes mascotas mediante estructuras de datos.

Permite registrar atenciones, buscar información y generar reportes de cada mascota.

## Funcionalidades
- Registrar atenciones veterinarias.
- Administrar historiales independientes.
- Buscar, insertar y eliminar atenciones.
- Consultar cantidad de atenciones.
- Generar reportes con costos y vacunaciones.

## Estructuras utilizadas
- **Nodo:** almacena datos y conexiones.
- **ListaEnlazada:** organiza las atenciones.
- **Cola:** trabaja con el principio FIFO.
- **Pila:** trabaja con el principio LIFO.
- **RegistroClinico:** administra los historiales de las mascotas.

## Tecnologías
JavaScript y Node.js.

## Estructura del proyecto
```text
motor-patitas/
├── src/
│   ├── dominio/
│   │   └── RegistroClinico.js
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   └── reporte.js
├── pruebas/
│   └── nodos.js
└── README.md
```

## Ejecución

Generar reportes:
```bash
node src/reporte.js
```

Ejecutar pruebas:
```bash
node pruebas/nodos.js
```

## Objetivo
Practicar estructuras de datos, recorridos, búsquedas, inserciones, eliminaciones y análisis de complejidad mediante un caso práctico veterinario.