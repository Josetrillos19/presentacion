// Script para la página de diagramas
document.addEventListener('DOMContentLoaded', function() {
    // Configurar elementos de progreso
    setupProgressElements();
    
    // Animaciones de entrada
    animateOnLoad();
    
    // Configurar efectos hover
    setupHoverEffects();
    
    // Configurar navegación suave
    setupSmoothNavigation();
    
    // Configurar modal de pantalla completa
    setupFullscreenModal();
    
    // Configurar navegación por teclado
    setupKeyboardNavigation();
});

// Configurar elementos de progreso
function setupProgressElements() {
    const currentSlideElement = document.getElementById('currentSlide');
    const totalSlidesElement = document.getElementById('totalSlides');
    const progressFill = document.getElementById('progressFill');
    
    if (currentSlideElement) {
        currentSlideElement.textContent = '9';
    }
    
    if (totalSlidesElement) {
        totalSlidesElement.textContent = '9';
    }
    
    if (progressFill) {
        progressFill.style.width = '0%';
        setTimeout(() => {
            progressFill.style.transition = 'width 2s ease';
            progressFill.style.width = '100%';
        }, 1000);
    }
}

// Animaciones deshabilitadas - mostrar elementos inmediatamente
function animateOnLoad() {
    const elements = [
        { selector: '.main-title', delay: 100 },
        { selector: '.diagrams-intro', delay: 300 },
        { selector: '.diagram-card', delay: 500, stagger: 100 },
        { selector: '.info-item', delay: 800, stagger: 150 },
        { selector: '.navigation-buttons', delay: 1200 }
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
    // Efecto para las tarjetas de diagramas
    const diagramCards = document.querySelectorAll('.diagram-card');
    diagramCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            
            // Efecto de pulso en el icono
            const icon = this.querySelector('.diagram-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            
            const icon = this.querySelector('.diagram-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Efecto para los elementos de información
    const infoItems = document.querySelectorAll('.info-item');
    infoItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            
            const icon = this.querySelector('.info-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(10deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            
            const icon = this.querySelector('.info-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Navegación suave
function setupSmoothNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn, .back-btn, .nav-diagram-btn');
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

// Modal de pantalla completa para imágenes
function setupFullscreenModal() {
    const diagramImages = document.querySelectorAll('.diagram-image');
    const modal = document.getElementById('fullscreenModal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close-btn');
    
    if (!modal || !modalImg) return;
    
    diagramImages.forEach(img => {
        img.addEventListener('click', function() {
            modal.classList.add('active');
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            document.body.style.overflow = 'hidden';
            
            // Animación de entrada
            modalImg.style.transform = 'scale(0.8)';
            modalImg.style.opacity = '0';
            
            setTimeout(() => {
                modalImg.style.transition = 'all 0.3s ease';
                modalImg.style.transform = 'scale(1)';
                modalImg.style.opacity = '1';
            }, 50);
        });
    });
    
    // Cerrar modal
    function closeModal() {
        modalImg.style.transform = 'scale(0.8)';
        modalImg.style.opacity = '0';
        
        setTimeout(() => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }, 300);
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar con ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Navegación por teclado
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Navegación con flechas entre tarjetas
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const cards = document.querySelectorAll('.diagram-card');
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
        
        // Enter para activar tarjeta
        if (e.key === 'Enter') {
            const focused = document.activeElement;
            if (focused.classList.contains('diagram-card')) {
                const link = focused.querySelector('a');
                if (link) {
                    link.click();
                }
            }
        }
    });
    
    // Hacer las tarjetas focusables
    const cards = document.querySelectorAll('.diagram-card');
    cards.forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Ver diagrama ${card.querySelector('h3')?.textContent || index + 1}`);
    });
}

// Efecto de parallax suave en scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.diagrams-intro, .diagram-info');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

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

// Efecto de onda en el fondo
function createWaveEffect() {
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
    
    let time = 0;
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            
            for (let x = 0; x <= canvas.width; x += 10) {
                const y = canvas.height / 2 + Math.sin((x + time + i * 100) * 0.01) * 50;
                
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            
            ctx.stroke();
        }
        
        time += 2;
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Inicializar efecto de onda
if (document.querySelector('.diagramas-section')) {
    createWaveEffect();
}

// Animación de pulso para iconos importantes
function pulseAnimation() {
    const importantIcons = document.querySelectorAll('.diagram-icon, .info-icon');
    
    importantIcons.forEach((icon, index) => {
        setTimeout(() => {
            icon.style.animation = 'pulse 2s infinite';
        }, index * 200);
    });
}

// Agregar CSS para la animación de pulso
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .diagram-card:focus {
        outline: 3px solid #667eea;
        outline-offset: 2px;
    }
    
    .diagram-card:focus .diagram-icon {
        transform: scale(1.1);
    }
`;
document.head.appendChild(style);

// Inicializar animación de pulso después de la carga
setTimeout(pulseAnimation, 2000);

// Función para abrir diagramas directamente en las imágenes
function openDiagram(diagramType) {
    // Mapeo de tipos de diagrama a rutas de imágenes
    const diagramImages = {
        'diagrama-actividad.html': 'img/diagramas/diagrama de actividad.png',
        'diagrama-clase.html': 'img/diagramas/diagrama de clase.png',
        'diagrama-componente.html': 'img/diagramas/diagrama de componente.png',
        'diagrama-despliegue.html': 'img/diagramas/diagrama de despliegue .png',
        'diagrama-secuencia.html': 'img/diagramas/diagrama de secuencia.png',
        'diagrama-uso.html': 'img/diagramas/diagrama de uso.png',
        'modelo-entidad-relacion.html': 'img/diagramas/modelo entidad relacion.png'
    };
    
    // Obtener la ruta de la imagen
    const imagePath = diagramImages[diagramType];
    
    if (imagePath) {
        // Crear y mostrar modal con la imagen
        showImageModal(imagePath, diagramType);
    } else {
        console.error('Diagrama no encontrado:', diagramType);
    }
}

// Función para mostrar imagen en modal
function showImageModal(imagePath, diagramType) {
    // Crear modal si no existe
    let modal = document.getElementById('diagramModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'diagramModal';
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="close-modal" onclick="closeDiagramModal()">&times;</button>
                <img id="modalDiagramImage" class="modal-image" alt="Diagrama">
            </div>
        `;
        document.body.appendChild(modal);
        
        // Agregar estilos del modal si no existen
        if (!document.getElementById('modalStyles')) {
            const modalStyles = document.createElement('style');
            modalStyles.id = 'modalStyles';
            modalStyles.textContent = `
                .image-modal {
                    display: none;
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    z-index: 2000;
                    justify-content: center;
                    align-items: center;
                }
                .image-modal.active {
                    display: flex;
                }
                .modal-content {
                    max-width: 95%;
                    max-height: 95%;
                    position: relative;
                }
                .modal-image {
                    width: 100%;
                    height: auto;
                    border-radius: 10px;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
                }
                .close-modal {
                    position: absolute;
                    top: -40px;
                    right: 0;
                    background: none;
                    border: none;
                    color: white;
                    font-size: 2rem;
                    cursor: pointer;
                    padding: 10px;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                }
                .close-modal:hover {
                    background: rgba(255, 255, 255, 0.2);
                    transform: scale(1.1);
                }
            `;
            document.head.appendChild(modalStyles);
        }
        
        // Cerrar modal al hacer clic fuera de la imagen
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeDiagramModal();
            }
        });
        
        // Cerrar modal con ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeDiagramModal();
            }
        });
    }
    
    // Configurar imagen y mostrar modal
    const modalImage = document.getElementById('modalDiagramImage');
    modalImage.src = imagePath;
    modalImage.alt = `Diagrama - ${diagramType.replace('.html', '').replace('-', ' ')}`;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Animación de entrada
    modalImage.style.transform = 'scale(0.8)';
    modalImage.style.opacity = '0';
    
    setTimeout(() => {
        modalImage.style.transition = 'all 0.3s ease';
        modalImage.style.transform = 'scale(1)';
        modalImage.style.opacity = '1';
    }, 50);
}

// Función para cerrar el modal de diagrama
function closeDiagramModal() {
    const modal = document.getElementById('diagramModal');
    const modalImage = document.getElementById('modalDiagramImage');
    
    if (modal && modalImage) {
        modalImage.style.transform = 'scale(0.8)';
        modalImage.style.opacity = '0';
        
        setTimeout(() => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }, 300);
    }
}