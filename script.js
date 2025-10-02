// Ajusta altura do iframe baseado no tamanho da tela
function adjustIframeSize() {
    const iframe = document.getElementById('google-form');
    if (!iframe) return;
    
    const width = window.innerWidth;
    
    if (width <= 480) {
        // Mobile
        iframe.style.height = '400px';
    } else if (width <= 768) {
        // Tablet
        iframe.style.height = '500px';
    } else {
        // Desktop
        iframe.style.height = '600px';
    }
}

// Executa quando a página carrega
document.addEventListener('DOMContentLoaded', adjustIframeSize);

// Executa quando a janela é redimensionada
window.addEventListener('resize', adjustIframeSize);