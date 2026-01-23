
let estadotareas = JSON.parse(localStorage.getItem('tareas')) || []

function guardalocal() {
    localStorage.setItem("tareas", JSON.stringify(estadotareas))
}


/** Selecionar los elementos del DOM **/
const tareas = document.querySelectorAll('.tareas');
const botonP = document.querySelector('.btnP');
const botonPr = document.querySelector('.btnPr');
const botonF = document.querySelector('.btnF');
const btnnn = document.querySelectorAll('.btnnn');
const pendientes = document.querySelector('#pendientes');
const progresoo = document.querySelector('#progreso');
const finalizadas = document.querySelector('#finalizadas');

const text = document.querySelector('.texto');
const agregar = document.querySelector('.btn');

const iconlapiz = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iconl icon-tabler icons-tabler-outline icon-tabler-pencil"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" /><path d="M13.5 6.5l4 4" /></svg>`
const icontrash = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iconb icon-tabler icons-tabler-outline icon-tabler-trash"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 7l16 0" /><path d="M10 11l0 6" /><path d="M14 11l0 6" /><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" /></svg>`
agregar.addEventListener('click', () => {
    const tex = text.value.trim();
    if (tex === "") {
        alert('agregar tarea');
        return;
    }
    estadotareas.push({
        texto: tex,
        estado: 'pendientes'
    })
    guardalocal()
    renderizar()

})


function renderizar() {

    pendientes.textContent = ''
    progresoo.textContent = ''
    finalizadas.textContent = ''

    estadotareas.forEach((tarea, index) => {

        const cajaTarea = document.createElement('div');
        cajaTarea.classList.add('cajaTarea');

        const check = document.createElement('input');
        check.type = 'checkbox'
        check.classList.add('checkTarea');

        const check2 = document.createElement('input');
        check2.type = 'checkbox'
        check2.classList.add('checkTarea2');

        const nuevaTarea = document.createElement('p');
        nuevaTarea.classList.add('nuevaTarea');
        nuevaTarea.textContent = tarea.texto;

        const editarTarea = document.createElement('div');
        editarTarea.classList.add('editarTarea');

        cajaTarea.appendChild(check);
        //cajaTarea.appendChild(check2);
        cajaTarea.appendChild(nuevaTarea);
        cajaTarea.appendChild(editarTarea);

        if (tarea.estado === 'pendientes') {
            pendientes.appendChild(cajaTarea);

        }

        if (tarea.estado === 'progreso') {
            progresoo.appendChild(cajaTarea);
            check.checked = true;

        }

        if (tarea.estado === 'finalizadas') {
            finalizadas.appendChild(cajaTarea);
            check.checked = true;
            check2.checked = true;
            nuevaTarea.classList.add('tachado')
        }


        if (tarea.estado !== 'pendientes') {
            cajaTarea.insertBefore(check2, nuevaTarea);
        }

        editarTarea.innerHTML = iconlapiz + icontrash;

        text.value = '';

        check.addEventListener('change', () => {
            tarea.estado = check.checked ? 'progreso' : 'pendientes';
            guardalocal();
            renderizar();
        });
        check2.addEventListener('change', () => {
            tarea.estado = check2.checked ? 'finalizadas' : 'progreso';
            guardalocal();
            renderizar();
        });

        editarTarea.addEventListener('click', (e) => {
            if (e.target.closest('.iconb')) {
                estadotareas.splice(index, 1)
                guardalocal()
                renderizar()
            }
            if (e.target.closest('.iconl')) {
                const tareamodificada = prompt('Escribe la tarea a modificar', tarea.texto)

                if (tareamodificada !== null && tareamodificada.trim() !== '') {
                    tarea.texto = tareamodificada
                }
                guardalocal()
                renderizar()

            }
        })






    })

}


/** Agregar eventos de clic a los botones **/
botonP.addEventListener('click', () => {
    filtrar('pendientes')

})
botonPr.addEventListener('click', () => {
    filtrar('progreso')

})
botonF.addEventListener('click', () => {
    filtrar('finalizadas')

})
/** Función para filtrar las tareas **/
function filtrar(id) {

    tareas.forEach(tarea => {
        if (tarea.id === id) {
            tarea.classList.add('mostrar');

        } else {
            tarea.classList.remove('mostrar');

        }
    })
}

/** Agregar funcionalidad de botón activo **/
btnnn.forEach(boton => {

    boton.addEventListener('click', () => {

        btnnn.forEach(bbtnn => {
            bbtnn.classList.remove('active');
        });

        boton.classList.add('active');
    });
})

document.addEventListener('DOMContentLoaded', () => {
    renderizar()
})