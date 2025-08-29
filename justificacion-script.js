// Animaciones y efectos para la página de justificación
document.addEventListener('DOMContentLoaded', function() {
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        mainTitle.style.opacity = '1';
        mainTitle.style.transform = 'translateY(0)';
    }

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const introCard = document.querySelector('.intro-card');
    if (introCard) {
        introCard.style.opacity = '1';
        introCard.style.transform = 'scale(1) translateY(0)';
    }

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const contextSection = document.querySelector('.context-section');
    if (contextSection) {
        contextSection.style.opacity = '1';
        contextSection.style.transform = 'translateX(0)';
    }

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const impactItems = document.querySelectorAll('.impact-item');
    impactItems.forEach((item, index) => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
    });

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const establishmentCards = document.querySelectorAll('.establishment-card');
    establishmentCards.forEach((card, index) => {
        card.style.opacity = '1';
        card.style.transform = 'scale(1) rotateY(0deg)';
    });

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const solutionNeed = document.querySelector('.solution-need');
    if (solutionNeed) {
        solutionNeed.style.opacity = '1';
        solutionNeed.style.transform = 'translateY(0)';
    }

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach((btn, index) => {
        btn.style.opacity = '1';
        btn.style.transform = 'scale(1)';
    });

    // Configurar elementos de progreso
    const currentSlideElement = document.getElementById('currentSlide');
    const totalSlidesElement = document.getElementById('totalSlides');
    const progressFill = document.getElementById('progressFill');
    
    if (currentSlideElement) {
        currentSlideElement.textContent = '6';
    }
    
    if (totalSlidesElement) {
        totalSlidesElement.textContent = '9';
    }
    
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    if (progressFill) {
        progressFill.style.width = '66%';
    }

    // Efectos hover para las tarjetas de establecimientos
    establishmentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.05)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });

    // Efectos hover para los elementos de impacto
    impactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.02)';
            this.style.backgroundColor = 'rgba(102, 126, 234, 0.05)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.backgroundColor = 'transparent';
        });
    });

    // Efectos para los botones de navegación
    navButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });

        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Efecto de escritura para el texto destacado
    const highlightText = document.querySelector('.highlight-text');
    if (highlightText) {
        const textoOriginal = highlightText.textContent;
        highlightText.textContent = '';
        
        setTimeout(() => {
            let i = 0;
            const escribir = () => {
                if (i < textoOriginal.length) {
                    highlightText.textContent += textoOriginal.charAt(i);
                    i++;
                    setTimeout(escribir, 40);
                }
            };
            escribir();
        }, 1000);
    }

    // Efecto parallax suave en scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.establishment-card, .impact-item');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.3 + (index * 0.05);
            element.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
        });
    });

    // Animación de pulso para iconos importantes
    const importantIcons = document.querySelectorAll('.card-icon, .need-icon');
    importantIcons.forEach(icon => {
        setInterval(() => {
            icon.style.transform = 'scale(1.1)';
            setTimeout(() => {
                icon.style.transform = 'scale(1)';
            }, 200);
        }, 3000);
    });

    // Contador animado para elementos visuales
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.impact-item, .establishment-card');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate');
            }
        });
    };

    window.addEventListener('scroll', animateOnScroll);
});

// Función para navegación suave
function navigateTo(page) {
    document.body.style.opacity = '0';
    setTimeout(() => {
        window.location.href = page;
    }, 300);
}

// Agregar eventos de teclado para navegación
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        navigateTo('objetivos.html');
    } else if (e.key === 'ArrowRight') {
        navigateTo('problematica.html');
    }
});