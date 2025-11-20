document.addEventListener('DOMContentLoaded', function() {
    // 1. Seleccionar elementos del DOM
    const listaItems = document.querySelectorAll('.item-modal');
    const modalContenedor = document.getElementById('modal-contenedor');
    const modalCerrarBtn = document.querySelector('.modal-cerrar');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalCuerpo = document.getElementById('modal-cuerpo');

    // Mapeo de información por ID (Contenido basado en tu nueva lista)
    const contenidoModales = {
        '1': {
            titulo: 'Detalle: Desarrollar una lista',
            cuerpo: 'Esta lista fue diseñada inicialmente para mostrar un efecto hover simple, pero la hemos evolucionado a un componente interactivo de tipo modal para mostrar información relevante al usuario con un clic.',
        },
        '2': {
            titulo: 'Carrera: Tecnologías de la Información',
            cuerpo: 'La Carrera de Tecnologías de la Información se centra en la aplicación de sistemas informáticos para gestionar datos, optimizar procesos y resolver problemas empresariales y sociales. ¡Es un campo con gran demanda!',
        },
        '3': {
            titulo: 'Institución: Universidad Técnica de Manabí',
            cuerpo: 'La Universidad Técnica de Manabí (UTM) es una institución de educación superior ecuatoriana comprometida con la formación profesional, la investigación y la vinculación con la sociedad en la provincia de Manabí.',
        },
        '4': {
            titulo: 'Área: Facultad de Ciencias Informáticas',
            cuerpo: 'La Facultad de Ciencias Informáticas (FCI) de la UTM tiene como misión formar profesionales competentes en las áreas de la computación, ingeniería de software y tecnologías de la información, fomentando la innovación.',
        },
    };

    // 2. Función para abrir el modal
    function abrirModal(id) {
        const data = contenidoModales[id];
        if (data) {
            modalTitulo.textContent = data.titulo;
            modalCuerpo.textContent = data.cuerpo;
            modalContenedor.classList.add('mostrar-modal');
        }
    }
    
    // 3. Función para cerrar el modal
    function cerrarModal() {
        modalContenedor.classList.remove('mostrar-modal');
    }

    // 4. Asignar eventos a los elementos de la lista
    listaItems.forEach(item => {
        item.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            abrirModal(itemId);
        });
    });

    // 5. Asignar eventos de cierre
    
    // Cierre con el botón X
    modalCerrarBtn.addEventListener('click', cerrarModal);

    // Cierre al hacer clic fuera del modal (en el overlay)
    modalContenedor.addEventListener('click', function(e) {
        if (e.target === modalContenedor) {
            cerrarModal();
        }
    });

    // Cierre al pulsar la tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            cerrarModal();
        }
    });
});