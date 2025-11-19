document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling para enlaces internos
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

    // Animación de fade-in al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar todos los elementos con clase fade-in
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Animación del contador de métricas
    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = formatNumber(target);
                clearInterval(timer);
            } else {
                element.textContent = formatNumber(Math.floor(current));
            }
        }, 20);
    };

    const formatNumber = (num) => {
        if (num >= 1000) {
            return (num / 1000) + 'K';
        }
        return num.toString();
    };

    // Activar contadores cuando estén visibles
    const metricsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.dataset.target);
                const numberElement = entry.target.querySelector('.metric-number');
                if (numberElement) {
                    animateCounter(numberElement, target);
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.metric').forEach(metric => {
        metricsObserver.observe(metric);
    });

    // Manejo del formulario
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Aquí normalmente enviarías los datos a un servidor
            console.log('Datos del formulario:', data);
            
            // Mostrar mensaje de éxito
            alert('¡Gracias por tu mensaje! Te contactaré a la brevedad para coordinar nuestra llamada estratégica.');
            
            // Resetear formulario
            form.reset();
        });
    }

    // Efecto parallax sutil en hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
        }
    });
});
