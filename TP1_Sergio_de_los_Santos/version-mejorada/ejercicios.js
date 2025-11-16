
// ==========================
// Ejercicio 1
// ==========================
function calcularAreaRectangulo(ancho, alto) {
  return ancho * alto;
}
console.log(calcularAreaRectangulo(5, 3)); // Resultado: 15

// ==========================
// Ejercicio 2
// ==========================
function contarPalabras(texto) {
  const palabras = texto.trim().split(" ");
  return palabras.length;
}
console.log(contarPalabras("Humahuaca es un lugar copado")); // Resultado: 5

// ==========================
// Ejercicio 3
// ==========================
function contarVocales(cadena) {
  const vocales = "aeiouAEIOU";
  let contador = 0;
  for (let letra of cadena) {
    if (vocales.includes(letra)) contador++;
  }
  return contador;
}
console.log(contarVocales("JavaScript")); // Resultado: 3

// ==========================
// Ejercicio 4
// ==========================
function esPalindromo(texto) {
  const normal = texto.toLowerCase();
  const invertido = normal.split("").reverse().join("");
  return normal === invertido;
}
console.log(esPalindromo("neuquen")); // true

// ==========================
// Ejercicio 5
// ==========================
function edadCanina() {
  const edad = Number(prompt("Ingrese la edad del perro:"));
  const edadHumana = edad * 7;
  console.log(`Tu perro tiene ${edadHumana} años humanos`);
}

// ==========================
// Ejercicio 6
// ==========================
function capitalizarPalabras(texto) {
  return texto
    .split(" ")
    .map(p => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}
console.log(capitalizarPalabras("hola mundo desde javascript"));

// ==========================
// Ejercicio 7
// ==========================
function fibonacci(n) {
  const secuencia = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) secuencia.push(0);
    else if (i === 1) secuencia.push(1);
    else secuencia.push(secuencia[i - 1] + secuencia[i - 2]);
  }
  return secuencia;
}
console.log(fibonacci(5));

// ==========================
// Ejercicio 8
// ==========================
const productos = [
  { id: 1, nombre: 'Laptop', precio: 1200, stock: 15, categoria: 'electrónica' },
  { id: 2, nombre: 'Mouse', precio: 25, stock: 50, categoria: 'electrónica' },
  { id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' },
  { id: 4, nombre: 'Monitor', precio: 300, stock: 20, categoria: 'electrónica' },
  { id: 5, nombre: 'Libro', precio: 15, stock: 100, categoria: 'libros' }
];

productos.forEach(p => console.log(`Producto: ${p.nombre} - Precio: $${p.precio}`));
console.log(productos.map(p => p.nombre));
console.log(productos.filter(p => p.categoria === 'electrónica' && p.stock > 20));
console.log(productos.find(p => p.id === 3));
console.log(productos.reduce((total, p) => total + (p.precio * p.stock), 0));

// ==========================
// Ejercicio 9
// ==========================
const estudiantes = [
  { id: 1, nombre: 'Ana', edad: 20, calificaciones: [8, 9, 7, 8] },
  { id: 2, nombre: 'Carlos', edad: 22, calificaciones: [6, 7, 8, 7] },
  { id: 3, nombre: 'María', edad: 21, calificaciones: [9, 9, 8, 10] },
  { id: 4, nombre: 'Juan', edad: 19, calificaciones: [7, 6, 5, 8] }
];

estudiantes.forEach(e => console.log(`${e.nombre}, ${e.edad} años`));

const promedios = estudiantes.map(e => {
  const suma = e.calificaciones.reduce((a, b) => a + b, 0);
  return { nombre: e.nombre, promedio: suma / e.calificaciones.length };
});
console.log(promedios);

console.log(promedios.filter(e => e.promedio > 7.5));
console.log(estudiantes.find(e => e.nombre === 'María'));
console.log(estudiantes.reduce((acc, e) => acc + e.edad, 0) / estudiantes.length);

// ==========================
// Ejercicio 10
// ==========================
const peliculas = [
  { id: 1, titulo: 'El Padrino', año: 1972, duracion: 175, genero: 'drama', rating: 9.2 },
  { id: 2, titulo: 'Pulp Fiction', año: 1994, duracion: 154, genero: 'crimen', rating: 8.9 },
  { id: 3, titulo: 'El Señor de los Anillos', año: 2001, duracion: 178, genero: 'fantasía', rating: 8.8 },
  { id: 4, titulo: 'Interestelar', año: 2014, duracion: 169, genero: 'ciencia ficción', rating: 8.6 },
  { id: 5, titulo: 'Parásitos', año: 2019, duracion: 132, genero: 'drama', rating: 8.6 }
];

peliculas.forEach(p => console.log(`${p.titulo} (${p.año})`));
console.log(peliculas.map(p => p.titulo.toUpperCase()));
console.log(peliculas.filter(p => p.genero === 'drama' && p.rating > 8.5));
console.log(peliculas.find(p => p.año === 2014));
console.log(peliculas.reduce((acc, p) => acc + p.duracion, 0));

// Trabajo Finalizado

function runEjercicio(n) {
  let out = "";

  switch (n) {
    case 1:
      out = "Área: " + calcularAreaRectangulo(5, 3);
      break;

    case 2:
      out = "Palabras: " + contarPalabras("Humahuaca es un lugar copado");
      break;

    case 3:
      out = "Vocales: " + contarVocales("JavaScript");
      break;

    case 4:
      out = "¿Es palíndromo 'neuquen'? " + esPalindromo("neuquen");
      break;

    case 5:
      out = capitalizarPalabras("hola mundo desde javascript");
      break;

    case 6:
      out = "Fibonacci(5): " + fibonacci(5).join(", ");
      break;

    case 7:
      out = "Productos:\n" + JSON.stringify(productos, null, 2);
      break;

    case 8:
      out = "Estudiantes:\n" + JSON.stringify(estudiantes, null, 2);
      break;

    case 9:
      out = "Películas:\n" + JSON.stringify(peliculas, null, 2);
      break;
  }

  document.getElementById("output").textContent = out;
}
