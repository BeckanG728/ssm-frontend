

async function loadHTML(id, path) {
    try {
        const response = await fetch(path);
        
        if (!response.ok) {
            throw new Error(`Error al cargar ${path}: ${response.status}`);
        }
        
        const html = await response.text();
        const element = document.getElementById(id);
        
        if (!element) {
            throw new Error(`Elemento con id "${id}" no encontrado en el DOM`);
        }
        
        element.innerHTML = html;
    } catch (error) {
        console.error('Error en loadHTML:', error);
    }
}

async function loadPage(page) {
    await loadHTML("content", `/pages/${page}.html`);
}

function initNavigation() {
    // Delegación de eventos en el sidebar
    document.addEventListener('click', async (e) => {
        // Buscar si el click fue en un enlace con data-page
        const link = e.target.closest('[data-page]');
        
        if (link) {
            e.preventDefault();
            
            const page = link.getAttribute('data-page');
            
            // Remover clase active de todos los enlaces
            document.querySelectorAll('[data-page]').forEach(el => {
                el.classList.remove('active');
            });
            
            // Añadir clase active al enlace clickeado
            link.classList.add('active');
            
            // Cargar la página
            await loadPage(page);
        }
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadHTML("header", "/components/header.html");
    await loadHTML("sidebar", "/components/sidebar.html");
    
    // Inicializar navegación después de cargar el sidebar
    initNavigation();
    
    // Cargar página inicial
    await loadPage("home");
});