// Script para la página de problemática
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar elementos básicos
    const currentSlideElement = document.getElementById('currentSlide');
    const totalSlidesElement = document.getElementById('totalSlides');
    const progressFill = document.getElementById('progressFill');
    
    // Configurar valores iniciales
    if (currentSlideElement) {
        currentSlideElement.textContent = '7';
    }
    
    if (totalSlidesElement) {
        totalSlidesElement.textContent = '9';
    }
    
    if (progressFill) {
        progressFill.style.width = '0%';
        setTimeout(() => {
            progressFill.style.transition = 'width 1.5s ease';
            progressFill.style.width = '77%';
        }, 500);
    }
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const mainTitle = document.querySelector('.main-title, h1');
    if (mainTitle) {
        mainTitle.style.opacity = '1';
        mainTitle.style.transform = 'translateY(0)';
    }
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const consequenceCards = document.querySelectorAll('.consequence-card, .problem-card');
    consequenceCards.forEach((card, index) => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
        
        // Efectos hover
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.08)';
        });
    });
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const contentSections = document.querySelectorAll('.problem-section, .impact-section');
    contentSections.forEach((section, index) => {
        section.style.opacity = '1';
        section.style.transform = 'translateX(0)';
    });
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const listItems = document.querySelectorAll('li');
    listItems.forEach((item, index) => {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
    });
});

// Función para regresar al contenido
function goBack() {
    window.location.href = 'herramientas.html';
}

// Función para ir a la siguiente página (placeholder)
function goNext() {
    // Aquí se puede agregar la navegación a la siguiente página
    alert('Próxima página en desarrollo');
}