/* ============================================
   AGRINHO 2026 — JAVASCRIPT
   Animações, contador, scroll, menu mobile
   ============================================ */

// === MENU MOBILE ===
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
});

// Fechar menu ao clicar em um link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// === NAVBAR COM SCROLL ===
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// === BARRA DE VELOCIDADE (progresso do scroll) ===
const speedFill = document.getElementById('speedFill');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    speedFill.style.width = scrollPercent + '%';
});

// === ANIMAÇÃO DE REVELAÇÃO AO SCROLL ===
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// === CONTADOR ANIMADO ===
function animateCounter(element, target) {
    const duration = 2000; // 2 segundos
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Efeito de "aceleração" (ease-out)
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        // Formatar número grande com ponto
        element.textContent = current.toLocaleString('pt-BR');

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Observar elementos com data-target
const counterElements = document.querySelectorAll('[data-target]');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'));
            animateCounter(el, target);
            counterObserver.unobserve(el); // Animar apenas uma vez
        }
    });
}, {
    threshold: 0.5
});

counterElements.forEach(el => counterObserver.observe(el));

// === LINK ATIVO NO MENU CONFORME SCROLL ===
const sections = document.querySelectorAll('section[id]');
const menuLinks = navLinks.querySelectorAll('a');

function updateActiveLink() {
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            menuLinks.forEach(link => {
                link.style.color = '';
                if (link.getAttribute('href') === '#' + id) {
                    link.style.color = '#00ff41';
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

// === EFEITO PARALLAX SUTIL NO BADGE NOS ===
const nosBadge = document.querySelector('.hero-nos-badge');

if (nosBadge) {
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        nosBadge.style.transform = `translate(${x}px, ${y}px)`;
    });
}

// === TIMELINE — ANIMAR ITENS AO APARECER ===
const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Adicionar delay progressivo
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 150);
        }
    });
}, { threshold: 0.2 });

timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    timelineObserver.observe(item);
});

// === CONSOLE MESSAGE ( Easter Egg ) ===
console.log(
    '%c⚡ AGRINHO 2026 %c Futuro Sustentável | Agricultura Familiar | MST ',
    'background: #00ff41; color: #0a0a0a; font-weight: bold; padding: 8px 12px; border-radius: 4px 0 0 4px;',
    'background: #ff6a00; color: #0a0a0a; font-weight: bold; padding: 8px 12px; border-radius: 0 4px 4px 0;'
);