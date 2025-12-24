// VARIABLES
const formulario = document.getElementById('formulario-cita');
const listaCitas = document.getElementById('citas');
let citas = [];

// CLASES
class Cita {
    constructor(paciente, propietario, email, fecha, sintomas) {
        this.paciente = paciente;
        this.propietario = propietario;
        this.email = email;
        this.fecha = fecha;
        this.sintomas = sintomas;
        this.id = Date.now();
    }
}

class UI {
    insertar(citas) {
        listaCitas.innerHTML = '';

        citas.forEach(cita => {
            const li = document.createElement('li');
            li.className = 'bg-white shadow-md rounded-lg p-4 mb-4 flex justify-between items-center';
            li.innerHTML = `
                <div class="w-full">
                    <p><strong>Mascota:</strong> ${cita.paciente}</p>
                    <p><strong>Propietario:</strong> ${cita.propietario}</p>
                    <p><strong>Correo:</strong> ${cita.email}</p>
                    <p><strong>Fecha:</strong> ${cita.fecha}</p>
                    <p><strong>Síntomas:</strong> ${cita.sintomas}</p>
                    
                    <div class="mt-2">
                        <button class='bg-red-500 text-white px-4 py-2 rounded mr-2' data-id='${cita.id}'>Eliminar</button>
                        <button class='bg-green-500 text-white px-4 py-2 rounded' data-id='${cita.id}'>Editar</button>
                    </div>
                </div>
            `;
            listaCitas.appendChild(li);
        });

        this.addEventListeners();
    }

    addEventListeners() {
        const deleteButtons = document.querySelectorAll('.bg-red-500');
        const editButtons = document.querySelectorAll('.bg-green-500');

        deleteButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                eliminarCita(id);
            });
        });

        editButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                editarCita(id);
            });
        });
    }

    imprimirAlerta(mensaje, tipo) {
        const divMensaje = document.createElement('div');
        divMensaje.classList.add('text-center', 'p-4', 'rounded', 'mb-4');
    
        if (tipo === 'error') {
            divMensaje.classList.add('bg-red-500', 'text-white');
        } else {
            divMensaje.classList.add('bg-green-500', 'text-white');
        }
    
        divMensaje.textContent = mensaje;
        
        const container = document.querySelector('.bg-white') || document.body;
        container.insertBefore(divMensaje, container.firstChild);
    
        setTimeout(() => {
            divMensaje.remove();
        }, 2000);
    }
}

// OBJETO UI
const ui = new UI();

// FUNCIONES
function agregarCita(event) {
    event.preventDefault();

    const paciente = document.querySelector('#paciente').value.trim();
    const propietario = document.querySelector('#propietario').value.trim();
    const email = document.querySelector('#email').value.trim();
    const fecha = document.querySelector('#fecha').value.trim();
    const sintomas = document.querySelector('#sintomas').value.trim();

    if (paciente === '' || propietario === '' || email === '' || fecha === '' || sintomas === '') {
        ui.imprimirAlerta('Todos los campos son obligatorios', 'error');
        return;
    }

    if (Date.now() > Date.parse(`${fecha}`)) {
        ui.imprimirAlerta('Fecha no válida', 'error');
    }

    if (email) {
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!emailRegex.test(email)) {
            ui.imprimirAlerta('Email no válido', 'error');
            return;
        }
    }

    const cita = new Cita(paciente, propietario, email, fecha, sintomas);
    citas = [...citas, cita];
    ui.insertar(citas);
    ui.imprimirAlerta('Cita agregada correctamente', 'success');
    formulario.reset();
}

function eliminarCita(id) {
    citas = citas.filter(cita => cita.id !== id);
    ui.insertar(citas);
    ui.imprimirAlerta('Cita eliminada correctamente', 'error');
}

function editarCita(id) {
    const cita = citas.find(cita => cita.id === id);
    
    document.querySelector('#paciente').value = cita.paciente;
    document.querySelector('#propietario').value = cita.propietario;
    document.querySelector('#email').value = cita.email;
    document.querySelector('#fecha').value = cita.fecha;
    document.querySelector('#sintomas').value = cita.sintomas;

    ui.insertar(citas);

    citas = citas.filter(cita => cita.id !== id);
}

// EVENTOS
formulario.addEventListener('submit', agregarCita);