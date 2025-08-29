// Animaciones y efectos para la página de objetivos
document.addEventListener('DOMContentLoaded', function() {
    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        mainTitle.style.opacity = '1';
        mainTitle.style.transform = 'translateY(0)';
    }

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const objetivoGeneral = document.querySelector('.objetivo-general');
    if (objetivoGeneral) {
        objetivoGeneral.style.opacity = '1';
        objetivoGeneral.style.transform = 'translateX(0)';
    }

    // Animaciones deshabilitadas - mostrar elementos inmediatamente
    const objetivoCards = document.querySelectorAll('.objetivo-card');
    objetivoCards.forEach((card, index) => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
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
        currentSlideElement.textContent = '5';
    }
    
    if (totalSlidesElement) {
        totalSlidesElement.textContent = '9';
    }
    
    // Animación de la barra de progreso
    if (progressFill) {
        progressFill.style.width = '0%';
        
        setTimeout(() => {
            progressFill.style.transition = 'width 1.5s ease';
            progressFill.style.width = '55%';
        }, 2500);
    }

    // Efectos hover mejorados para las tarjetas
    objetivoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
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

    // Efecto de escritura para el objetivo general
    const objetivoTexto = document.querySelector('.objetivo-general p');
    if (objetivoTexto) {
        const textoOriginal = objetivoTexto.textContent;
        objetivoTexto.textContent = '';
        
        setTimeout(() => {
            let i = 0;
            const escribir = () => {
                if (i < textoOriginal.length) {
                    objetivoTexto.textContent += textoOriginal.charAt(i);
                    i++;
                    setTimeout(escribir, 30);
                }
            };
            escribir();
        }, 1200);
    }

    // Contador animado para los números de objetivos
    const objetivoNumbers = document.querySelectorAll('.objetivo-number');
    objetivoNumbers.forEach((number, index) => {
        setTimeout(() => {
            let count = 0;
            const target = parseInt(number.textContent);
            const increment = target / 20;
            
            const counter = setInterval(() => {
                count += increment;
                if (count >= target) {
                    number.textContent = target.toString().padStart(2, '0');
                    clearInterval(counter);
                } else {
                    number.textContent = Math.floor(count).toString().padStart(2, '0');
                }
            }, 50);
        }, 1000 + (index * 200));
    });

    // Efecto parallax suave en scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.objetivo-card');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
        });
    });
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
        navigateTo('problematica.html');
    } else if (e.key === 'ArrowRight') {
        navigateTo('justificacion.html');
    }
});