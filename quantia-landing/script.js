/* ==========================================
   QUANTIA — Landing Page Scripts
   Nav, counters, FAQ, form → Google Sheets
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCounters();
    initFAQ();
    initForm();
    initScrollReveal();
});

// ──────────────────────────────────
// Navigation
// ──────────────────────────────────
function initNavigation() {
    const nav = document.getElementById('nav');
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('active');
        });
        links.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => links.classList.remove('active'));
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ──────────────────────────────────
// Animated Counters
// ──────────────────────────────────
function initCounters() {
    const els = document.querySelectorAll('[data-target]');
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateValue(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    els.forEach(el => observer.observe(el));
}

function animateValue(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
    }
    requestAnimationFrame(tick);
}

// ──────────────────────────────────
// FAQ Accordion
// ──────────────────────────────────
function initFAQ() {
    document.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-q').addEventListener('click', () => {
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });
}

// ──────────────────────────────────
// Form → Google Apps Script → Google Sheets
// ──────────────────────────────────

// ⬇️ PEGÁ ACÁ TU URL DE APPS SCRIPT (ver instrucciones)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxXyTY0xtmbITGGK5G8A4fJCbpMN1Ahlo_PFs0TY4epM7zvTJx_4pzu-OjEHz1_7u_t/exec';

function initForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        // Prevenimos el envío nativo para hacerlo por JS sin cookies (evita el bug multi-cuenta de Google)
        e.preventDefault();

        const btn = document.getElementById('submitBtn');
        const originalHTML = btn.innerHTML;

        btn.innerHTML = '<span>Enviando...</span>';
        btn.disabled = true;
        btn.style.opacity = '0.6';

        const params = new URLSearchParams({
            nombre:   form.nombre.value.trim(),
            email:    form.email.value.trim(),
            telefono: form.telefono.value.trim(),
            empresa:  form.empresa.value.trim(),
            servicio: form.servicio.value,
            consulta: form.consulta.value.trim()
        });

        try {
            const url = form.action + '?' + params.toString();
            
            // fetch sin 'credentials: include' no envía cookies de Google, evitando el error de Google Drive
            // Lo ejecutamos en segundo plano (fire-and-forget) para que la UI no se trabe
            fetch(url, { 
                method: 'GET',
                mode: 'no-cors' 
            });

            // Mostramos el éxito siempre después de 1 segundo
            setTimeout(() => {
                form.innerHTML = `
                    <div class="form-success">
                        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="8 12 11 15 16 9"/>
                        </svg>
                        <h3>¡Consulta enviada!</h3>
                        <p>Gracias por tu interés. Nos ponemos en contacto en menos de 24 horas.</p>
                    </div>
                `;
                form.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1000);

        } catch (err) {
            console.error('Error detallado:', err);
            btn.innerHTML = originalHTML;
            btn.disabled = false;
            btn.style.opacity = '1';
            alert('Error técnico: ' + err.message + '\n' + err.stack);
        }
    });
}

// Deleted old duplicate function
// ──────────────────────────────────
// Scroll Reveal
// ──────────────────────────────────
function initScrollReveal() {
    const targets = document.querySelectorAll(
        '.problem-card, .service-card, .process-step, .result-card, .sidebar-card, .faq-item'
    );

    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Stagger siblings
                const parent = entry.target.parentElement;
                const siblings = Array.from(parent.children).filter(c => c.classList.contains('reveal'));
                const index = siblings.indexOf(entry.target);

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => observer.observe(el));
}
