// Cargar tareas desde localStorage
document.addEventListener("DOMContentLoaded", mostrarTareas);

function agregarTarea() {
    const input = document.getElementById("tareaInput");
    const tarea = input.value.trim();

    if (tarea === "") {
        alert("Escribe una tarea primero");
        return;
    }

    let tareas = obtenerTareas();
    tareas.push({ texto: tarea, completada: false });
    localStorage.setItem("tareas", JSON.stringify(tareas));

    input.value = "";
    mostrarTareas();
}

function mostrarTareas() {
    const lista = document.getElementById("listaTareas");
    lista.innerHTML = "";

    let tareas = obtenerTareas();

    tareas.forEach((t, index) => {
        let li = document.createElement("li");
        li.textContent = t.texto;

        if (t.completada) {
            li.classList.add("completada");
        }

        // Click para marcar como completada
        li.addEventListener("click", () => toggleTarea(index));

        // Botón de eliminar
        let btn = document.createElement("button");
        btn.textContent = "X";
        btn.classList.add("delete-btn");
        btn.onclick = (e) => {
            e.stopPropagation();
            eliminarTarea(index);
        };

        li.appendChild(btn);
        lista.appendChild(li);
    });
}

function obtenerTareas() {
    let tareas = localStorage.getItem("tareas");
    return tareas ? JSON.parse(tareas) : [];
}

function toggleTarea(index) {
    let tareas = obtenerTareas();
    tareas[index].completada = !tareas[index].completada;
    localStorage.setItem("tareas", JSON.stringify(tareas));
    mostrarTareas();
}

function eliminarTarea(index) {
    let tareas = obtenerTareas();
    tareas.splice(index, 1);
    localStorage.setItem("tareas", JSON.stringify(tareas));
    mostrarTareas();
}
