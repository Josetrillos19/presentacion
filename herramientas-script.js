// Script para la página de herramientas
document.addEventListener('DOMContentLoaded', function() {
    // Animaciones de entrada
    animateOnLoad();
    
    // Configurar efectos hover
    setupHoverEffects();
    
    // Configurar navegación suave
    setupSmoothNavigation();
    
    // Configurar animación de la barra de progreso
    setupProgressBar();
    
    // Configurar navegación por teclado
    setupKeyboardNavigation();
    
    // Configurar efectos de parallax
    setupParallaxEffect();
});

// Animaciones deshabilitadas - mostrar elementos inmediatamente
function animateOnLoad() {
    const elements = [
        { selector: '.main-title', delay: 100 },
        { selector: '.tools-intro', delay: 300 },
        { selector: '.tools-category', delay: 500, stagger: 200 },
        { selector: '.tool-card', delay: 700, stagger: 100 },
        { selector: '.tools-info', delay: 1000 },
        { selector: '.info-item', delay: 1200, stagger: 150 },
        { selector: '.progress-container', delay: 1400 },
        { selector: '.navigation-buttons', delay: 1600 }
    ];

    elements.forEach(({ selector, delay, stagger }) => {
        const items = document.querySelectorAll(selector);
        items.forEach((item, index) => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        });
    });
}

// Efectos hover mejorados
function setupHoverEffects() {
    // Efecto para las tarjetas de herramientas
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.03)';
            
            // Efecto de rotación y escala en el icono
            const icon = this.querySelector('.tool-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
            
            // Efecto en las etiquetas de características
            const tags = this.querySelectorAll('.feature-tag');
            tags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.05)';
                    tag.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.3)';
                }, index * 50);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            
            const icon = this.querySelector('.tool-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
            
            const tags = this.querySelectorAll('.feature-tag');
            tags.forEach(tag => {
                tag.style.transform = 'scale(1)';
                tag.style.boxShadow = 'none';
            });
        });
    });
    
    // Efecto para los elementos de información
    const infoItems = document.querySelectorAll('.info-item');
    infoItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            
            const icon = this.querySelector('.info-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            
            const icon = this.querySelector('.info-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Navegación suave
function setupSmoothNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Efecto de clic
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Animación de la barra de progreso
function setupProgressBar() {
    // Configurar elementos de progreso
    const currentSlideElement = document.getElementById('currentSlide');
    const totalSlidesElement = document.getElementById('totalSlides');
    const progressFill = document.getElementById('progressFill');
    
    if (currentSlideElement) {
        currentSlideElement.textContent = '8';
    }
    
    if (totalSlidesElement) {
        totalSlidesElement.textContent = '9';
    }
    
    if (!progressFill) return;
    
    const targetProgress = 88; // 8/9 * 100
    
    // Observador para activar la animación cuando sea visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgress(progressFill, targetProgress);
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(progressFill);
}

function animateProgress(element, targetProgress) {
    let currentProgress = 0;
    const increment = targetProgress / 100;
    const duration = 2000; // 2 segundos
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        currentProgress += increment;
        element.style.width = Math.min(currentProgress, targetProgress) + '%';
        
        if (currentProgress >= targetProgress) {
            clearInterval(timer);
            // Efecto de pulso al completar
            element.style.animation = 'pulse 0.5s ease-in-out';
        }
    }, stepTime);
}

// Navegación por teclado
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Navegación con flechas entre tarjetas
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const cards = document.querySelectorAll('.tool-card');
            const focused = document.activeElement;
            const currentIndex = Array.from(cards).indexOf(focused);
            
            if (currentIndex !== -1) {
                e.preventDefault();
                let nextIndex;
                
                if (e.key === 'ArrowRight') {
                    nextIndex = (currentIndex + 1) % cards.length;
                } else {
                    nextIndex = (currentIndex - 1 + cards.length) % cards.length;
                }
                
                cards[nextIndex].focus();
            }
        }
    });
    
    // Hacer las tarjetas focusables
    const cards = document.querySelectorAll('.tool-card');
    cards.forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'article');
        card.setAttribute('aria-label', `Herramienta ${card.querySelector('h3')?.textContent || index + 1}`);
    });
}

// Efecto de parallax suave en scroll
function setupParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.tools-intro, .tools-info');
        
        parallaxElements.forEach(element => {
            const speed = 0.3;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        // Efecto de rotación en los iconos durante el scroll
        const toolIcons = document.querySelectorAll('.tool-icon');
        toolIcons.forEach((icon, index) => {
            const rotation = (scrolled * 0.1 + index * 10) % 360;
            if (!icon.closest('.tool-card:hover')) {
                icon.style.transform = `rotate(${rotation}deg)`;
            }
        });
    });
}

// Animación de typing para texto destacado
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Aplicar efecto typing a elementos específicos
const highlightTexts = document.querySelectorAll('.highlight-text');
highlightTexts.forEach(element => {
    const originalText = element.textContent;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                typeWriter(element, originalText, 30);
                observer.unobserve(element);
            }
        });
    });
    
    observer.observe(element);
});

// Efecto de partículas flotantes
function createFloatingParticles() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    canvas.style.opacity = '0.1';
    
    document.body.appendChild(canvas);
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const particles = [];
    const particleCount = 50;
    
    // Crear partículas
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            color: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`
        });
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            // Actualizar posición
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Rebotar en los bordes
            if (particle.x < 0 || particle.x > canvas.width) {
                particle.speedX *= -1;
            }
            if (particle.y < 0 || particle.y > canvas.height) {
                particle.speedY *= -1;
            }
            
            // Dibujar partícula
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
}

// Inicializar efecto de partículas
if (document.querySelector('.herramientas-section')) {
    createFloatingParticles();
}

// Animación de pulso para iconos importantes
function pulseAnimation() {
    const importantIcons = document.querySelectorAll('.tool-icon, .info-icon');
    
    importantIcons.forEach((icon, index) => {
        setTimeout(() => {
            icon.style.animation = 'pulse 2s infinite';
        }, index * 200);
    });
}

// Agregar CSS para animaciones adicionales
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    .tool-card:focus {
        outline: 3px solid #667eea;
        outline-offset: 2px;
    }
    
    .tool-card:focus .tool-icon {
        transform: scale(1.1);
    }
    
    .feature-tag {
        animation: float 3s ease-in-out infinite;
    }
    
    .feature-tag:nth-child(2) {
        animation-delay: 0.5s;
    }
    
    .feature-tag:nth-child(3) {
        animation-delay: 1s;
    }
    
    .info-item {
        animation: float 4s ease-in-out infinite;
    }
    
    .info-item:nth-child(2) {
        animation-delay: 1s;
    }
    
    .info-item:nth-child(3) {
        animation-delay: 2s;
    }
    
    .info-item:nth-child(4) {
        animation-delay: 3s;
    }
`;
document.head.appendChild(style);

// Inicializar animación de pulso después de la carga
setTimeout(pulseAnimation, 3000);

// Efecto de brillo en las tarjetas al hacer scroll
window.addEventListener('scroll', function() {
    const cards = document.querySelectorAll('.tool-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            const scrollProgress = (window.innerHeight - rect.top) / window.innerHeight;
            const brightness = Math.min(scrollProgress * 1.2, 1);
            card.style.filter = `brightness(${brightness})`;
        }
    });
});