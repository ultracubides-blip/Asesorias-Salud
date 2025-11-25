/**
 * main.js
 * Script principal para añadir interactividad a la página web
 * 1. Manejo del menú de navegación (Sticky Header y Menú Hamburguesa)
 * 2. Desplazamiento suave (Smooth Scroll)
 */

document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos del DOM
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    const navList = document.querySelector('nav ul');
    
    // 1. Manejo del Menú Hamburguesa para responsividad
    
    // Creamos y añadimos el botón de hamburguesa al DOM
    const menuToggle = document.createElement('button');
    menuToggle.innerHTML = '&#9776;'; // Icono de hamburguesa
    menuToggle.classList.add('menu-toggle');
    nav.appendChild(menuToggle);

    // Añadimos la lógica de toggle al botón
    menuToggle.addEventListener('click', () => {
        navList.classList.toggle('active');
        // Opcional: Cambiar el icono
        if (navList.classList.contains('active')) {
             menuToggle.innerHTML = '&#10005;'; // X (cerrar)
        } else {
             menuToggle.innerHTML = '&#9776;'; // Hamburguesa
        }
    });

    // 2. Sticky Header y Efecto al hacer Scroll
    
    const initialHeaderHeight = header.offsetHeight;

    window.addEventListener('scroll', () => {
        // Si el usuario se ha desplazado más allá de la altura inicial del header,
        // añade una clase para aplicar estilos de "sticky" (definidos en CSS)
        if (window.scrollY > initialHeaderHeight) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Smooth Scroll (Desplazamiento suave) a todas las secciones

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Previene el comportamiento de anclaje predeterminado (salto brusco)
            e.preventDefault();

            // Cierra el menú móvil si está abierto
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
                menuToggle.innerHTML = '&#9776;'; // Restaura el icono
            }

            // Obtiene el destino del enlace
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            // Realiza el desplazamiento suave
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Manejo del formulario de contacto (Simulación de envío a WhatsApp)
    const contactForm = document.querySelector('.contact-grid');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Evita el envío tradicional del formulario

            const email = document.getElementById('email').value.trim();
            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();

            // Simple validación de campos obligatorios
            if (!email || !nombre || !mensaje) {
                // Usamos un modal o un mensaje en pantalla en lugar de alert()
                showTemporaryMessage('Por favor, rellena los campos obligatorios (Email, Nombre, Mensaje).', 'error');
                return;
            }

            // Construye el mensaje para WhatsApp
            let waMessage = `¡Hola! Me gustaría contactarles desde la web.\n\n`;
            waMessage += `*Nombre:* ${nombre}\n`;
            waMessage += `*Email:* ${email}\n`;
            if (telefono) {
                waMessage += `*Teléfono:* ${telefono}\n`;
            }
            waMessage += `*Mensaje:* ${mensaje}`;
            
            // Codifica el mensaje para URL
            const encodedMessage = encodeURIComponent(waMessage);

            // Extraemos el enlace de WhatsApp del botón de envío (ejemplo: https://wa.me/573108648797)
            const waLinkElement = contactForm.querySelector('.btn-send a');
            const whatsappBaseUrl = waLinkElement ? waLinkElement.href : 'https://wa.me/573108648797'; // Fallback

            // Redirige a WhatsApp con el mensaje prellenado
            const fullWhatsappUrl = `${whatsappBaseUrl}?text=${encodedMessage}`;
            window.open(fullWhatsappUrl, '_blank');

            // Muestra mensaje de éxito
            showTemporaryMessage('Mensaje listo para enviar en WhatsApp.', 'success');

            // Opcional: Limpiar el formulario después de la acción
            contactForm.reset();
        });
    }

    // Función auxiliar para mostrar mensajes temporales (en lugar de alert())
    function showTemporaryMessage(message, type = 'info') {
        let msgBox = document.getElementById('temp-message-box');
        if (!msgBox) {
            msgBox = document.createElement('div');
            msgBox.id = 'temp-message-box';
            document.body.appendChild(msgBox);

            // Añadir estilos básicos para el mensaje
            const style = document.createElement('style');
            style.innerHTML = `
                #temp-message-box {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 15px 30px;
                    border-radius: 8px;
                    color: white;
                    font-weight: 600;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
                    z-index: 10000;
                    opacity: 0;
                    transition: opacity 0.5s, transform 0.5s;
                    transform: translateY(-20px);
                }
                .msg-success { background-color: #25d366; }
                .msg-error { background-color: #c71919; }
                .msg-info { background-color: #2e5eff; }
            `;
            document.head.appendChild(style);
        }

        msgBox.textContent = message;
        msgBox.className = type === 'success' ? 'msg-success' : (type === 'error' ? 'msg-error' : 'msg-info');
        
        // Muestra el mensaje
        msgBox.style.opacity = '1';
        msgBox.style.transform = 'translateY(0)';

        // Oculta el mensaje después de 4 segundos
        setTimeout(() => {
            msgBox.style.opacity = '0';
            msgBox.style.transform = 'translateY(-20px)';
        }, 4000);
    }
});