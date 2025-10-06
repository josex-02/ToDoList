/* const input = document.querySelector(".input-task")
const btnAdd = document.querySelector(".btn-add")
const taskList = document.querySelector(".ul-task")

btnAdd.addEventListener('click', AñadirTarea)

function AñadirTarea() {
    const valorTarea = input.value.trim()

    if (valorTarea !== "") {
        const li = document.createElement("li")
        li.setAttribute("class", "li")
        li.textContent = `📌  ` + valorTarea

        const btnDelete = document.createElement("button")
        btnDelete.setAttribute("class", "btn-delete")
        btnDelete.textContent = "⛔";
        btnDelete.style.marginLeft = "10px"

        btnDelete.addEventListener('click', () => { taskList.removeChild(li) })
        li.appendChild(btnDelete)
        taskList.appendChild(li)

        input.value = ""
    }


} */
const input = document.querySelector(".input-task")
const btnAdd = document.querySelector(".btn-add")
const taskList = document.querySelector(".ul-task")

// Cargar tareas guardadas al inicio
document.addEventListener("DOMContentLoaded", () => {
    const tareasGuardadas = JSON.parse(localStorage.getItem("tareas")) || []
    tareasGuardadas.forEach(tarea => {
        agregarTareaDOM(tarea)
    })
})

btnAdd.addEventListener('click', AñadirTarea)

function AñadirTarea() {
    const valorTarea = input.value.trim()
    if (valorTarea === "") return

    agregarTareaDOM(valorTarea)
    guardarTarea(valorTarea)
    input.value = ""
}

function agregarTareaDOM(texto) {
    const li = document.createElement("li")
    li.setAttribute("class", "li")
    li.textContent = `📌  ${texto}`

    const btnDelete = document.createElement("button")
    btnDelete.setAttribute("class", "btn-delete")
    btnDelete.textContent = "⛔"
    btnDelete.style.marginLeft = "10px"

    btnDelete.addEventListener('click', () => {
        taskList.removeChild(li)
        eliminarTarea(texto)
    })

    li.appendChild(btnDelete)
    taskList.appendChild(li)
}

function guardarTarea(tarea) {
    const tareas = JSON.parse(localStorage.getItem("tareas")) || []
    tareas.push(tarea)
    localStorage.setItem("tareas", JSON.stringify(tareas))
}

function eliminarTarea(tarea) {
    const tareas = JSON.parse(localStorage.getItem("tareas")) || []
    const nuevasTareas = tareas.filter(t => t !== tarea)
    localStorage.setItem("tareas", JSON.stringify(nuevasTareas))
}
