// ===== CONFIGURACIÓN GLOBAL =====
const CONFIG = {
    loaderDuration: 2000,
    scrollRevealOffset: 100,
    animationDuration: 600,
    mobileBreakpoint: 768
};

// ===== LOADER INICIAL =====
class LoaderManager {
    constructor() {
        this.loader = document.querySelector('.loader');
        this.init();
    }

    init() {
        // Mostrar loader al cargar la página
        this.showLoader();
        
        // Ocultar loader después del tiempo configurado
        setTimeout(() => {
            this.hideLoader();
        }, CONFIG.loaderDuration);

        // También ocultar cuando la página esté completamente cargada
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.hideLoader();
            }, 500);
        });
    }

    showLoader() {
        if (this.loader) {
            this.loader.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    hideLoader() {
        if (this.loader) {
            this.loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
            
            // Remover el loader del DOM después de la transición
            setTimeout(() => {
                if (this.loader && this.loader.parentNode) {
                    this.loader.parentNode.removeChild(this.loader);
                }
            }, 500);
        }
    }
}

// ===== NAVEGACIÓN PRINCIPAL =====
class NavigationManager {
    constructor() {
        this.nav = document.querySelector('.main-nav');
        this.navToggle = document.querySelector('.nav-toggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupScrollEffect();
        this.setupActiveLinks();
        this.setupSmoothScroll();
    }

    setupMobileMenu() {
        if (this.navToggle && this.navMenu) {
            this.navToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });

            // Cerrar menú al hacer clic en un enlace
            this.navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    this.closeMobileMenu();
                });
            });

            // Cerrar menú al hacer clic fuera
            document.addEventListener('click', (e) => {
                if (!this.nav.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });
        }
    }

    toggleMobileMenu() {
        this.navToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : 'auto';
    }

    closeMobileMenu() {
        this.navToggle.classList.remove('active');
        this.navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    setupScrollEffect() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (this.nav) {
                if (currentScrollY > 100) {
                    this.nav.style.background = 'rgba(10, 25, 47, 0.98)';
                    this.nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
                } else {
                    this.nav.style.background = 'rgba(10, 25, 47, 0.95)';
                    this.nav.style.boxShadow = 'none';
                }
            }
            
            lastScrollY = currentScrollY;
        });
    }

    setupActiveLinks() {
        // Marcar enlace activo basado en la página actual
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        if (this.navLinks && this.navLinks.length > 0) {
            this.navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }
    }

    setupSmoothScroll() {
        // Scroll suave para enlaces internos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// ===== ANIMACIONES DE SCROLL =====
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.scroll-reveal');
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.addScrollRevealToElements();
    }

    setupIntersectionObserver() {
        // Animaciones deshabilitadas - mostrar todos los elementos inmediatamente
        this.elements.forEach(element => {
            element.classList.add('revealed');
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }

    addScrollRevealToElements() {
        // Animaciones deshabilitadas - mostrar elementos inmediatamente
        const selectors = [
            '.developer-card',
            '.quick-nav-card',
            '.tool-card',
            '.diagram-card',
            '.content-list li',
            '.section-title',
            '.main-title',
            '.intro-description',
            '.consequence-card',
            '.objective-card',
            '.info-item'
        ];
        
        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            if (elements && elements.length > 0) {
                elements.forEach((element, index) => {
                    element.classList.add('scroll-reveal', 'revealed');
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                    element.style.transitionDelay = '0ms';
                });
            }
        });
    }
}

// ===== EFECTOS INTERACTIVOS =====
class InteractiveEffects {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupRippleEffect();
        this.setupHoverGlow();
        this.setupParallaxEffect();
        this.setupCardAnimations();
    }
    
    setupRippleEffect() {
        document.addEventListener('click', (e) => {
            const rippleElements = document.querySelectorAll('.ripple');
            if (rippleElements && rippleElements.length > 0) {
                rippleElements.forEach(element => {
                    if (element.contains(e.target)) {
                        this.createRipple(e, element);
                    }
                });
            }
        });
    }
    
    createRipple(event, element) {
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(100, 255, 218, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            pointer-events: none;
        `;
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    setupHoverGlow() {
        const glowElements = document.querySelectorAll('.hover-glow');
        if (glowElements && glowElements.length > 0) {
            glowElements.forEach(element => {
                element.addEventListener('mouseenter', () => {
                    element.style.boxShadow = '0 0 20px rgba(100, 255, 218, 0.3)';
                });
                
                element.addEventListener('mouseleave', () => {
                    element.style.boxShadow = '';
                });
            });
        }
    }
    
    setupParallaxEffect() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax');
            
            if (parallaxElements && parallaxElements.length > 0) {
                parallaxElements.forEach(element => {
                    const speed = element.dataset.speed || 0.5;
                    const yPos = -(scrolled * speed);
                    element.style.transform = `translateY(${yPos}px)`;
                });
            }
        });
    }
    
    setupCardAnimations() {
        // Animaciones de hover deshabilitadas
        const cards = document.querySelectorAll('.tool-card, .diagram-card, .quick-nav-card, .developer-card');
        
        if (cards && cards.length > 0) {
            cards.forEach(card => {
                // Mantener las tarjetas en su estado normal sin animaciones
                card.style.transform = 'translateY(0) scale(1)';
            });
        }
    }
}

// ===== ANIMACIONES CSS DINÁMICAS =====
class DynamicAnimations {
    constructor() {
        this.addAnimationStyles();
    }
    
    addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            .scroll-reveal {
                opacity: 1;
                transform: translateY(0);
                transition: none;
            }
            
            .scroll-reveal.revealed {
                opacity: 1;
                transform: translateY(0);
            }
            
            .parallax {
                will-change: auto;
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== EFECTOS VISUALES =====
class VisualEffects {
    constructor() {
        this.init();
    }

    init() {
        this.setupParallaxEffect();
        this.setupHoverEffects();
        this.setupTypingEffect();
    }

    setupParallaxEffect() {
        // Efecto parallax deshabilitado
        const parallaxElements = document.querySelectorAll('.hero-particles');
        
        if (parallaxElements && parallaxElements.length > 0) {
            parallaxElements.forEach(element => {
                // Mantener elementos en su posición original
                element.style.transform = 'translateY(0px)';
            });
        }
    }

    setupHoverEffects() {
        // Efectos de hover deshabilitados
        const cards = document.querySelectorAll('.developer-card, .quick-nav-card, .tool-card, .diagram-card');
        
        if (cards && cards.length > 0) {
            cards.forEach(card => {
                // Mantener las tarjetas en su estado normal
                card.style.transform = 'translateY(0) scale(1)';
            });
        }
    }

    setupTypingEffect() {
        // Efecto de escritura deshabilitado - mostrar texto completo inmediatamente
        const typingElements = document.querySelectorAll('.typing-effect');
        
        if (typingElements && typingElements.length > 0) {
            typingElements.forEach(element => {
                // El texto ya está visible, no hacer nada
            });
        }
    }
}

// ===== UTILIDADES GLOBALES =====
class Utils {
    static debounce(func, wait, immediate) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func(...args);
        };
    }

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    static isMobile() {
        return window.innerWidth <= CONFIG.mobileBreakpoint;
    }

    static fadeIn(element, duration = 300) {
        // Animación deshabilitada - mostrar inmediatamente
        element.style.opacity = 1;
        element.style.display = 'block';
    }

    static fadeOut(element, duration = 300) {
        // Animación deshabilitada - ocultar inmediatamente
        element.style.opacity = 0;
        element.style.display = 'none';
    }
}

// ===== GESTIÓN DE ERRORES =====
class ErrorHandler {
    static init() {
        window.addEventListener('error', (e) => {
            console.error('Error capturado:', e.error);
            // Aquí podrías enviar el error a un servicio de logging
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.error('Promise rechazada:', e.reason);
            e.preventDefault();
        });
    }
}

// ===== PERFORMANCE MONITOR =====
class PerformanceMonitor {
    static init() {
        // Monitorear el tiempo de carga
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`Página cargada en ${loadTime.toFixed(2)}ms`);
            
            // Monitorear métricas de rendimiento
            if ('PerformanceObserver' in window) {
                const observer = new PerformanceObserver((list) => {
                    list.getEntries().forEach((entry) => {
                        if (entry.entryType === 'largest-contentful-paint') {
                            console.log(`LCP: ${entry.startTime.toFixed(2)}ms`);
                        }
                    });
                });
                
                observer.observe({ entryTypes: ['largest-contentful-paint'] });
            }
        });
    }
}

// ===== INICIALIZACIÓN =====
class App {
    constructor() {
        this.init();
    }

    init() {
        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initializeComponents();
            });
        } else {
            this.initializeComponents();
        }
    }

    initializeComponents() {
        try {
            // Inicializar componentes principales
            new LoaderManager();
            new NavigationManager();
            new ScrollAnimations();
            new InteractiveEffects();
            new DynamicAnimations();
            
            // Inicializar efectos visuales si existe la clase
            if (typeof VisualEffects !== 'undefined') {
                new VisualEffects();
            }
            
            // Inicializar sistemas de monitoreo si existen
            if (typeof ErrorHandler !== 'undefined') {
                ErrorHandler.init();
            }
            PerformanceMonitor.init();
            
            // Configurar eventos globales
            this.setupGlobalEvents();
            
            console.log('✅ Aplicación inicializada correctamente');
        } catch (error) {
            console.error('❌ Error al inicializar la aplicación:', error);
        }
    }

    setupGlobalEvents() {
        // Manejar cambios de tamaño de ventana
        const handleResize = Utils.debounce(() => {
            // Recalcular animaciones si es necesario
            if (Utils.isMobile()) {
                document.body.classList.add('mobile');
            } else {
                document.body.classList.remove('mobile');
            }
        }, 250);
        
        window.addEventListener('resize', handleResize);
        
        // Ejecutar una vez al cargar
        handleResize();
        
        // Manejar visibilidad de la página
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                console.log('Página oculta');
            } else {
                console.log('Página visible');
            }
        });
    }
}

// ===== EXPORTAR PARA USO GLOBAL =====
window.App = App;
window.Utils = Utils;

// ===== INICIALIZAR APLICACIÓN =====
new App();

// ===== FUNCIONES GLOBALES ADICIONALES =====

// Función para scroll suave a elemento
function scrollToElement(elementId, offset = 80) {
    const element = document.getElementById(elementId);
    if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos inline para la notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        backgroundColor: type === 'error' ? '#ff6b6b' : type === 'success' ? '#4caf50' : '#64FFDA'
    });
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animar salida y remover
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, duration);
}

// Función para copiar texto al portapapeles
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showNotification('Texto copiado al portapapeles', 'success');
    } catch (err) {
        console.error('Error al copiar:', err);
        showNotification('Error al copiar texto', 'error');
    }
}

// Función para detectar modo oscuro del sistema
function detectDarkMode() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

// Función para formatear fechas
function formatDate(date, locale = 'es-ES') {
    return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para generar ID único
function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Exportar funciones globales
window.scrollToElement = scrollToElement;
window.showNotification = showNotification;
window.copyToClipboard = copyToClipboard;
window.detectDarkMode = detectDarkMode;
window.formatDate = formatDate;
window.isValidEmail = isValidEmail;
window.generateUniqueId = generateUniqueId;

console.log('🚀 Script principal cargado correctamente');
