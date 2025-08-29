// Animaciones y efectos para la página de alcance
document.addEventListener('DOMContentLoaded', function() {
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        mainTitle.style.opacity = '1';
        mainTitle.style.transform = 'translateY(0) scale(1)';
    }

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const scopeIntro = document.querySelector('.scope-intro');
    if (scopeIntro) {
        scopeIntro.style.opacity = '1';
        scopeIntro.style.transform = 'translateY(0)';
    }

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) rotateX(0deg)';
    });

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const functionCategories = document.querySelectorAll('.function-category');
    functionCategories.forEach((category, index) => {
        category.style.opacity = '1';
        category.style.transform = 'translateX(0)';
    });

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const benefitItems = document.querySelectorAll('.benefit-item');
    benefitItems.forEach((item, index) => {
        item.style.opacity = '1';
        item.style.transform = 'scale(1) translateY(0)';
    });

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
        currentSlideElement.textContent = '4';
    }
    
    if (totalSlidesElement) {
        totalSlidesElement.textContent = '9';
    }
    
    // Animación de la barra de progreso
    if (progressFill) {
        progressFill.style.width = '0%';
        
        setTimeout(() => {
            progressFill.style.transition = 'width 2s ease';
            progressFill.style.width = '44%';
        }, 3500);
    }

    // Efectos hover para las tarjetas de características
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-20px) scale(1.05)';
            this.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.2)';
            
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1.3) rotate(10deg)';
            }
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.1)';
            
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Efectos hover para las categorías de funciones
    functionCategories.forEach(category => {
        category.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.02)';
            this.style.backgroundColor = 'rgba(102, 126, 234, 0.05)';
            
            const icon = this.querySelector('.category-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
            }
        });

        category.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
            
            const icon = this.querySelector('.category-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Efectos hover para los elementos de beneficios
    benefitItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.2)';
            
            const icon = this.querySelector('.benefit-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(-5deg)';
            }
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
            
            const icon = this.querySelector('.benefit-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Efectos para los botones de navegación
    navButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) translateY(-2px)';
        });

        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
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
                    setTimeout(escribir, 30);
                }
            };
            escribir();
        }, 1200);
    }

    // Animación de contador para elementos de lista
    const functionLists = document.querySelectorAll('.function-list li');
    functionLists.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 2000 + (index * 50));
    });

    // Efecto parallax suave en scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.feature-card, .benefit-item');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.2 + (index * 0.03);
            element.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
        });
    });

    // Animación de pulso para iconos importantes
    const importantIcons = document.querySelectorAll('.intro-icon, .feature-icon, .category-icon, .benefit-icon');
    importantIcons.forEach((icon, index) => {
        setInterval(() => {
            icon.style.transform = 'scale(1.1)';
            setTimeout(() => {
                icon.style.transform = 'scale(1)';
            }, 200);
        }, 4000 + (index * 500));
    });

    // Animación de ondas para el fondo
    const createWaveEffect = () => {
        const wave = document.createElement('div');
        wave.className = 'wave-effect';
        wave.style.cssText = `
            position: absolute;
            width: 100px;
            height: 100px;
            background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            animation: waveFloat 6s ease-in-out infinite;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
        `;
        
        document.querySelector('.alcance-content').appendChild(wave);
        
        setTimeout(() => {
            wave.remove();
        }, 6000);
    };

    // Crear ondas periódicamente
    setInterval(createWaveEffect, 3000);

    // Animación de entrada para secciones al hacer scroll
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

    // Observar elementos para animaciones en scroll
    const elementsToObserve = document.querySelectorAll('.main-features, .system-functions, .expected-benefits');
    elementsToObserve.forEach(el => observer.observe(el));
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
        navigateTo('justificacion.html');
    } else if (e.key === 'ArrowRight') {
        navigateTo('objetivos.html');
    }
});

// Agregar estilos CSS dinámicos para animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes waveFloat {
        0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0;
        }
        50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 0.3;
        }
    }
    
    .animate-in {
        animation: slideInFromBottom 0.8s ease forwards;
    }
    
    @keyframes slideInFromBottom {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);