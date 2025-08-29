// Script específico para la página de plataformas de despliegue

// Animaciones para las tarjetas de plataformas
function initPlatformAnimations() {
    const platformCards = document.querySelectorAll('.plataforma-card');
    
    // Observador de intersección para animaciones al hacer scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Aplicar animaciones iniciales y observar tarjetas
    platformCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });
}

// Efectos hover para las tarjetas de plataformas
function initPlatformHoverEffects() {
    const platformCards = document.querySelectorAll('.plataforma-card');
    
    platformCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        });
    });
}

// Animación para la tabla de comparación
function initComparisonTableAnimation() {
    const table = document.querySelector('.comparison-table');
    const rows = document.querySelectorAll('.comparison-table tbody tr');
    
    if (table) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    rows.forEach((row, index) => {
                        setTimeout(() => {
                            row.style.opacity = '1';
                            row.style.transform = 'translateX(0)';
                        }, index * 100);
                    });
                }
            });
        }, { threshold: 0.3 });
        
        // Configurar estado inicial
        rows.forEach(row => {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-20px)';
            row.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });
        
        observer.observe(table);
    }
}

// Animación para las tarjetas de recomendaciones
function initRecommendationAnimations() {
    const recommendationCards = document.querySelectorAll('.recommendation-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) rotate(0deg)';
            }
        });
    }, { threshold: 0.2 });

    recommendationCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px) rotate(-2deg)';
        card.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
        observer.observe(card);
        
        // Efecto hover
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) rotate(1deg) scale(1.05)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotate(0deg) scale(1)';
        });
    });
}

// Efecto de resaltado para ratings
function initRatingEffects() {
    const ratings = document.querySelectorAll('.rating');
    
    ratings.forEach(rating => {
        rating.addEventListener('mouseenter', () => {
            rating.style.transform = 'scale(1.1)';
            rating.style.fontWeight = 'bold';
        });
        
        rating.addEventListener('mouseleave', () => {
            rating.style.transform = 'scale(1)';
            rating.style.fontWeight = 'normal';
        });
    });
}

// Smooth scroll para navegación interna
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Efecto parallax suave para iconos
function initParallaxEffect() {
    const icons = document.querySelectorAll('.plataforma-icon i');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        icons.forEach(icon => {
            icon.style.transform = `translateY(${rate * 0.1}px) rotate(${rate * 0.02}deg)`;
        });
    });
}

// Contador animado para características
function initFeatureCounter() {
    const featureLists = document.querySelectorAll('.plataforma-features ul');
    
    featureLists.forEach(list => {
        const items = list.querySelectorAll('li');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateX(0)';
                            
                            // Efecto de check animado
                            const checkIcon = item.querySelector('.fa-check');
                            if (checkIcon) {
                                checkIcon.style.color = '#28a745';
                                checkIcon.style.transform = 'scale(1.2)';
                                setTimeout(() => {
                                    checkIcon.style.transform = 'scale(1)';
                                }, 200);
                            }
                        }, index * 100);
                    });
                }
            });
        }, { threshold: 0.3 });
        
        // Estado inicial
        items.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-15px)';
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        });
        
        observer.observe(list);
    });
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Esperar un poco para que se carguen los estilos
    setTimeout(() => {
        initPlatformAnimations();
        initPlatformHoverEffects();
        initComparisonTableAnimation();
        initRecommendationAnimations();
        initRatingEffects();
        initSmoothScroll();
        initParallaxEffect();
        initFeatureCounter();
    }, 100);
});

// Optimización de rendimiento para scroll
let ticking = false;

function updateAnimations() {
    // Aquí se pueden agregar más animaciones basadas en scroll
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateAnimations);
        ticking = true;
    }
});

// Manejo de redimensionamiento de ventana
window.addEventListener('resize', () => {
    // Reajustar animaciones si es necesario
    const platformCards = document.querySelectorAll('.plataforma-card');
    platformCards.forEach(card => {
        card.style.transform = 'none';
        setTimeout(() => {
            card.style.transform = '';
        }, 100);
    });
});