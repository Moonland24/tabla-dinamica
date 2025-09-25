
// Array de nombres para la tabla
const nombres = [
    "Ana", "Juan", "María", "Pedro", "Laura", 
    "Carlos", "Sofía", "Miguel", "Isabel", "David"
];

// Crear tabla
const tabla = document.createElement("table");
tabla.id = "tablaPersonas";

// Crear encabezado
const thead = document.createElement("thead");
const trHead = document.createElement("tr");
const thNombre = document.createElement("th");
const thEdad = document.createElement("th");

thNombre.textContent = "Nombre";
thEdad.textContent = "Edad";

trHead.appendChild(thNombre);
trHead.appendChild(thEdad);
thead.appendChild(trHead);
tabla.appendChild(thead);

// Crear cuerpo de la tabla
const tbody = document.createElement("tbody");
tabla.appendChild(tbody);

// Crear botón para añadir filas
const btnAnadir = document.createElement("button");
btnAnadir.textContent = "Añadir Persona";
btnAnadir.id = "btnAnadir";

// Función para generar edad aleatoria
function generarEdadAleatoria() {
    return Math.floor(Math.random() * 101); // 0-100
}

// Función para obtener nombre aleatorio
function obtenerNombreAleatorio() {
    return nombres[Math.floor(Math.random() * nombres.length)];
}

// Función para añadir fila
function anadirFila() {
    const tr = document.createElement("tr");
    const tdNombre = document.createElement("td");
    const tdEdad = document.createElement("td");

    tdNombre.textContent = obtenerNombreAleatorio();
    tdEdad.textContent = generarEdadAleatoria();

    tr.appendChild(tdNombre);
    tr.appendChild(tdEdad);
    tbody.appendChild(tr);
}

// Agregar evento al botón
btnAnadir.addEventListener("click", anadirFila);

// Agregar elementos al body
document.body.appendChild(tabla);
document.body.appendChild(btnAnadir);

let topPos = 0;
let leftPos = 0;

document.addEventListener("keydown", (e) => {
    switch (e.key) {
        case "ArrowUp":
            topPos -= 10;
            break;
        case "ArrowDown":
            topPos += 10;
            break;
        case "ArrowLeft":
            leftPos -= 10;
            break;
        case "ArrowRight":
            leftPos += 10;
            break;
        default:
            return;
    }
    square.style.top = topPos + "px";
    square.style.left = leftPos + "px";
});