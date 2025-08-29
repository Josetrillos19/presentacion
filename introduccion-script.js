// Script para la página de introducción
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar elementos básicos
    const currentSlideElement = document.getElementById('currentSlide');
    const totalSlidesElement = document.getElementById('totalSlides');
    const progressFill = document.getElementById('progressFill');
    
    // Configurar valores iniciales
    if (currentSlideElement) {
        currentSlideElement.textContent = '2';
    }
    
    if (totalSlidesElement) {
        totalSlidesElement.textContent = '9';
    }
    
    if (progressFill) {
        progressFill.style.width = '22%';
    }
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const pointCards = document.querySelectorAll('.point-card');
    pointCards.forEach((card, index) => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    });
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const benefitItems = document.querySelectorAll('.benefit-item');
    benefitItems.forEach((item, index) => {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
    });
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach((btn, index) => {
        btn.style.opacity = '1';
        btn.style.transform = 'scale(1)';
    });
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const mainContent = document.querySelector('.introduccion-content');
    if (mainContent) {
        mainContent.style.opacity = '1';
        mainContent.style.transform = 'translateY(0)';
    }
    
    // Efectos hover para las tarjetas
    pointCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        });
    });
    
    // Animación de scroll reveal
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animaciones de scroll
    const animateElements = document.querySelectorAll('.point-card, .intro-text, .intro-description');
    animateElements.forEach(el => observer.observe(el));
});

// Función para regresar al contenido
function goBack() {
    window.location.href = 'alcance.html';
}

// Función para ir a la siguiente página (problemática)
function goNext() {
    window.location.href = 'problematica.html';
}