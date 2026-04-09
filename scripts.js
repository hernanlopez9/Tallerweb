// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionar elementos del DOM
    const btn1 = document.getElementById('btn1');
    const btn2 = document.getElementById('btn2');
    const iframe = document.getElementById('contenido');

    // Función para cargar página en el iframe
    const cargarPagina = (url) => {
        iframe.src = url;
    };

    // Event listener para el botón 1
    btn1.addEventListener('click', () => {
        cargarPagina('pagina2.html');
        console.log('Cargando Página 2');
    });

    // Event listener para el botón 2
    btn2.addEventListener('click', () => {
        cargarPagina('pagina3.html');
        console.log('Cargando Página 3');
    });
});