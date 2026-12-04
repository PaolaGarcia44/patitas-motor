
const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: [
                        {
                            nombre: "Oftalmología",
                            servicios: [
                                { nombre: "Examen ocular", precio: 95000 }
                            ],
                            subcategorias: []
                        }
                    ]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

// Contar todos los servicios del catálogo
function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (let i = 0; i < categoria.subcategorias.length; i++) {
        total += contarServicios(categoria.subcategorias[i]);
    }

    return total;
}

// Mostrar el catálogo completo
function listarCatalogo(categoria, nivel) {
    let sangria = "";

    // Crear espacios según el nivel
    for (let i = 0; i < nivel; i++) {
        sangria += "  ";
    }

    // Mostrar el nombre de la categoría
    console.log(sangria + categoria.nombre);

    // Mostrar los servicios y sus precios
    for (let i = 0; i < categoria.servicios.length; i++) {
        const servicio = categoria.servicios[i];

        console.log(
            sangria + "  - " + servicio.nombre + ": $" + servicio.precio
        );
    }

    // Recorrer las subcategorías
    for (let i = 0; i < categoria.subcategorias.length; i++) {
        listarCatalogo(categoria.subcategorias[i], nivel + 1);
    }
}

// Calcular la profundidad del catálogo
function profundidad(categoria) {
    // Caso base
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let mayor = 0;

    // Revisar la profundidad de cada subcategoría
    for (let i = 0; i < categoria.subcategorias.length; i++) {
        let nivel = profundidad(categoria.subcategorias[i]);

        if (nivel > mayor) {
            mayor = nivel;
        }
    }

    // Devolver el nivel mayor más la categoría actual
    return mayor + 1;
}

// Buscar un servicio por su nombre
function buscarServicio(categoria, nombre) {

    // Buscar en los servicios de la categoría actual
    for (let i = 0; i < categoria.servicios.length; i++) {

        if (categoria.servicios[i].nombre === nombre) {
            return categoria.servicios[i];
        }
    }

    // Buscar en las subcategorías
    for (let i = 0; i < categoria.subcategorias.length; i++) {

        const encontrado = buscarServicio(
            categoria.subcategorias[i],
            nombre
        );

        // Si lo encuentra, termina la búsqueda
        if (encontrado !== null) {
            return encontrado;
        }
    }

    // Si no existe en ninguna categoría
    return null;
}

// Buscar la ruta completa de un servicio
function rutaDeServicio(categoria, nombre) {

    // Revisar los servicios de la categoría actual
    for (let i = 0; i < categoria.servicios.length; i++) {

        if (categoria.servicios[i].nombre === nombre) {
            return [categoria.nombre, nombre];
        }
    }

    // Buscar en las subcategorías
    for (let i = 0; i < categoria.subcategorias.length; i++) {

        const rutaHija = rutaDeServicio(
            categoria.subcategorias[i],
            nombre
        );

        // Si encuentra el servicio, arma la ruta completa
        if (rutaHija !== null) {

            let rutaCompleta = [categoria.nombre];

            for (let j = 0; j < rutaHija.length; j++) {
                rutaCompleta.push(rutaHija[j]);
            }

            return rutaCompleta;
        }
    }

    // Si no encuentra el servicio
    return null;
}

// Sumar los precios de todos los servicios
function sumarServicios(categoria) {
    let total = 0;

    // Sumar los servicios de la categoría actual
    for (let i = 0; i < categoria.servicios.length; i++) {
        total += categoria.servicios[i].precio;
    }

    // Sumar los servicios de las subcategorías
    for (let i = 0; i < categoria.subcategorias.length; i++) {
        total += sumarServicios(categoria.subcategorias[i]);
    }

    return total;
}

// Calcular el precio del paquete con descuento
function precioPaquete(categoria) {
    let total = sumarServicios(categoria);

    let descuento = total * 0.10;

    return total - descuento;
}

// Buscar servicios según un rango de precios
function serviciosEnRango(categoria, min, max) {
    let encontrados = [];

    // Revisar los servicios de la categoría actual
    for (let i = 0; i < categoria.servicios.length; i++) {
        let servicio = categoria.servicios[i];

        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    // Revisar las subcategorías
    for (let i = 0; i < categoria.subcategorias.length; i++) {
        let resultado = serviciosEnRango(
            categoria.subcategorias[i],
            min,
            max
        );

        // Agregar los servicios encontrados
        for (let j = 0; j < resultado.length; j++) {
            encontrados.push(resultado[j]);
        }
    }

    return encontrados;
}

// PRUEBAS DEL CATÁLOGO
// Se ejecutan solamente cuando abrimos este archivo directamente
if (require.main === module) {

    console.log("Total de servicios:", contarServicios(catalogo));

    console.log("\nCATÁLOGO COMPLETO:");
    listarCatalogo(catalogo, 0);

    console.log("\nPROFUNDIDAD DEL CATÁLOGO:");
    console.log(profundidad(catalogo));

    console.log("\nBUSCAR SERVICIO:");
    console.log(buscarServicio(catalogo, "Gata"));
    console.log(buscarServicio(catalogo, "Baño"));

    console.log("\nRUTAS DE SERVICIOS:");
    console.log(rutaDeServicio(catalogo, "Gata"));
    console.log(rutaDeServicio(catalogo, "Dermatología"));
    console.log(rutaDeServicio(catalogo, "Baño"));

    console.log("\nPRECIO DE PAQUETES:");
    console.log(
        "Paquete de Cirugías:",
        precioPaquete(catalogo.subcategorias[1])
    );

    console.log(
        "Paquete completo:",
        precioPaquete(catalogo)
    );

    console.log("\nSERVICIOS ENTRE 80.000 Y 120.000:");
    console.table(serviciosEnRango(catalogo, 80000, 120000));

    // PRUEBAS DE BÚSQUEDA
    console.log("\n===== PRUEBAS DE BUSQUEDA =====");

    console.log("\nServicio: Rabia");
    console.log(buscarServicio(catalogo, "Rabia"));
    console.log(rutaDeServicio(catalogo, "Rabia"));

    console.log("\nServicio: Examen ocular");
    console.log(buscarServicio(catalogo, "Examen ocular"));
    console.log(rutaDeServicio(catalogo, "Examen ocular"));

    console.log("\nServicio: Baño");
    console.log(buscarServicio(catalogo, "Baño"));
    console.log(rutaDeServicio(catalogo, "Baño"));

    // PRUEBAS DE SERVICIOS POR RANGO DE PRECIO
    console.log("\n===== SERVICIOS EN RANGO =====");

    console.log("Precio de Rabia:");
    console.table(serviciosEnRango(catalogo, 45000, 45000));

    console.log("Precio de Examen ocular:");
    console.table(serviciosEnRango(catalogo, 95000, 95000));

    console.log("Rango sin resultados:");
    console.table(serviciosEnRango(catalogo, 999999, 1000000));

    // PRUEBAS GENERALES DEL CATÁLOGO
    console.log("\nTotal de servicios:", contarServicios(catalogo));

    console.log("\nProfundidad:", profundidad(catalogo));

    console.log("\nPaquete de Cirugías:");
    console.log(precioPaquete(catalogo.subcategorias[1]));
}

// Exportar el catálogo y sus funciones para poder usarlos en demo.js
module.exports = {
    catalogo: catalogo,
    contarServicios: contarServicios,
    listarCatalogo: listarCatalogo,
    profundidad: profundidad,
    buscarServicio: buscarServicio,
    rutaDeServicio: rutaDeServicio,
    precioPaquete: precioPaquete,
    serviciosEnRango: serviciosEnRango
};
