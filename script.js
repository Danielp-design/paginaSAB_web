// script.js

// 1. Lógica para resaltar el menú activo
document.addEventListener('DOMContentLoaded', () => {
    // Obtenemos la ruta actual (ej: /proyectos.html)
    const currentPath = window.location.pathname;
    
    // Seleccionamos todos los enlaces del menú
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        // Obtenemos el atributo href de cada enlace
        const linkPath = link.getAttribute('href');

        // Si la ruta actual contiene el href del enlace, le añadimos la clase 'active'
        // (También manejamos el caso donde la ruta es solo '/' para el index)
        if (currentPath.includes(linkPath) || (currentPath.endsWith('/') && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            // Nos aseguramos de limpiar la clase en los demás
            link.classList.remove('active');
        }
    });

    // 2. Lógica para el formulario de contacto
    const contactForm = document.getElementById('form-contacto');
    
    // Verificamos si el formulario existe en la página actual antes de agregar el evento
    if (contactForm) {
        contactForm.addEventListener('submit', function(evento) {
            // Evitamos que la página se recargue (comportamiento por defecto del formulario)
            evento.preventDefault();
            
            // Obtenemos el nombre ingresado para personalizar el mensaje
            const nombre = document.getElementById('nombre').value;
            
            // Mostramos la alerta de éxito
            alert(`¡Gracias, ${nombre}! Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto contigo pronto.`);
            
            // Limpiamos los campos del formulario
            contactForm.reset();
        });
    }
});