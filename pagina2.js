// Array para almacenar hobbies
let hobbies = [];

// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionar elementos del DOM
    const nombresInput = document.getElementById('nombres');
    const apellidosInput = document.getElementById('apellidos');
    const hobbyInput = document.getElementById('hobby-input');
    const btnAgregarHobby = document.getElementById('agregar-hobby');
    const listaHobbies = document.getElementById('lista-hobbies');
    const btnGuardarPerfil = document.getElementById('guardar-perfil');
    const perfilGuardado = document.getElementById('perfil-guardado');
    const displayNombre = document.getElementById('display-nombre');
    const displayHobbies = document.getElementById('display-hobbies');

    // Función para agregar hobby
    const agregarHobby = () => {
        const hobby = hobbyInput.value.trim();
        
        if (hobby === '') {
            alert('Ingresa tu hobby');
            return;
        }

        // Agregar hobby al array
        hobbies.push(hobby);
        
        // Limpiar input
        hobbyInput.value = '';
        
        // Actualizar la vista
        renderizarHobbies();
    };

    // Función para eliminar hobby
    const eliminarHobby = (index) => {
        hobbies = hobbies.filter((_, i) => i !== index);
        renderizarHobbies();
    };

    // Función para renderizar la lista de hobbies
    const renderizarHobbies = () => {
        listaHobbies.innerHTML = '';
        
        hobbies.forEach((hobby, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${hobby}</span>
                <button class="btn-eliminar" data-index="${index}">Eliminar</button>
            `;
            listaHobbies.appendChild(li);
        });

        // Agregar event listeners a los botones de eliminar
        document.querySelectorAll('.btn-eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                eliminarHobby(index);
            });
        });
    };

    // Función para guardar perfil
    const guardarPerfil = () => {
        const nombres = nombresInput.value.trim();
        const apellidos = apellidosInput.value.trim();

        if (nombres === '' || apellidos === '') {
            alert('Por favor completa nombres y apellidos');
            return;
        }

        if (hobbies.length === 0) {
            alert('Por favor agrega tuhobby');
            return;
        }

        // Mostrar perfil guardado
        const nombreCompleto = `${nombres} ${apellidos}`;
        displayNombre.textContent = nombreCompleto;
        
        displayHobbies.innerHTML = '';
        hobbies.forEach(hobby => {
            const li = document.createElement('li');
            li.textContent = hobby;
            displayHobbies.appendChild(li);
        });

        perfilGuardado.classList.remove('hidden');
        
        console.log('Perfil guardado:', { nombres, apellidos, hobbies });
    };

    // Event Listeners
    btnAgregarHobby.addEventListener('click', agregarHobby);
    
    // Permitir agregar hobby con Enter
    hobbyInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            agregarHobby();
        }
    });

    btnGuardarPerfil.addEventListener('click', guardarPerfil);
});