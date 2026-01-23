
            check2.addEventListener('change', () => {
                if (check2.checked) {
                    nuevaTarea.classList.add('tachado');
                    //editarTarea.classList.add('re');
                    finalizadas.appendChild(cajaTarea)

                } else {
                    progresoo.appendChild(cajaTarea)
                    nuevaTarea.classList.remove('tachado');

                }
                guardalocal()
                renderizar()
            });