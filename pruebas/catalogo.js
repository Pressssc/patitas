const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad
} = require("../src/dominio/catalogo");

const assert = require("node:assert/strict");

console.log("=== CATÁLOGO ORIGINAL ===");

listarCatalogo(catalogo);

console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);

// Agregar una subcategoría nueva

const especializada = catalogo.subcategorias[0].subcategorias[0];

especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [
        { nombre: "Examen ocular", precio: 95000 }
    ],
    subcategorias: []
});

console.log("\n=== CATÁLOGO ACTUALIZADO ===");

listarCatalogo(catalogo);

console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);

// Restaurar el catálogo original para las siguientes pruebas

especializada.subcategorias.pop();

console.log("Todas las pruebas fueron correctas");