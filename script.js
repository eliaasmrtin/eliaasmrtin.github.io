/* ==========================================================================
   Elías Martín Kabbabe — Portfolio Técnico (JavaScript mínimo)
   Cero dependencias externas, compatible con file:// y GitHub Pages.
   ========================================================================== */

(function () {
  'use strict';

  const TRANSLATIONS = {
    es: {
      'page.title': 'Elías Martín Kabbabe — Portfolio Técnico',
      'skip': 'Saltar al contenido',
      'nav.projects': 'Proyectos',
      'nav.stack': 'Stack',
      'nav.contact': 'Contacto',
      'hero.badge': 'Soria, España · BIE / PIIECYL',
      'hero.subtitle':
        'Estudiante de 2º de Bachillerato de Investigación y Excelencia (BIE) en Soria, enfocado en Ingeniería Informática y Matemáticas. Criptografía aplicada, IoT, Linux, IA y desarrollo web.',
      'hero.cta.projects': 'Ver proyectos',
      'hero.cta.contact': 'Contacto',
      'projects.title': 'Proyectos Destacados',
      'projects.subtitle':
        'Investigación aplicada, sistemas distribuidos, automatización con IA y prototipado físico.',
      'p1.badge': 'Destacado',
      'p1.title': 'Criptografía RSA en nodos IoT agroforestales (BIE / PIIECYL)',
      'p1.desc':
        'Investigación aplicada junto a la EIFAB (Universidad de Valladolid) evaluando escalabilidad (1024/2048/4096 bits), rendimiento y defensa frente a ataques (Sniffing, MitM, inyección y DoS) sobre Raspberry Pi 5, Heltec WiFi LoRa 32 V4 (ESP32-S3) y sensor BME280.',
      'media.slot': 'assets/images/rsa-iot.png',
      'p2.title': 'Tu Aliado Digital',
      'p2.link': 'Ver sitio ↗',
      'p2.desc':
        'Proyecto propio de diseño y desarrollo web para negocios locales de Soria (demos reales de hostelería, barberías y automatización con IA).',
      'p2.tag.design': 'Diseño Web',
      'p2.tag.ai': 'IA',
      'p3.title': 'Bot Cazachollos con IA (flipping_bot)',
      'p3.desc':
        'Sistema en Python en Ubuntu que monitoriza ofertas mediante IMAP, RSS y APIs, analiza chollos y estafas con Google Gemini API y envía alertas a Telegram.',
      'p4.title': 'Diseño CAD e Impresión 3D Funcional',
      'p4.desc':
        'Diseño y fabricación en PETG y PLA de carcasas estancas para electrónica en exterior y piezas técnicas a medida.',
      'p4.tag.3d': 'Impresión 3D',
      'p4.tag.proto': 'Prototipado',
      'stack.title': 'Stack Técnico',
      'stack.subtitle':
        'Herramientas, sistemas y competencias técnicas con las que construyo y experimento a diario.',
      'stack.python': 'Criptografía · IA · Bots',
      'stack.linux': 'CLI · Servicios · Automatización',
      'stack.web': 'Frontend · SEO Local',
      'stack.git': 'Control de versiones · Pages',
      'stack.flask.name': 'Flask/Redes',
      'stack.flask': 'APIs · Wireshark · Seguridad',
      'stack.iot': 'LoRa · Sensores · Edge IoT',
      'stack.3d.name': 'Impresión 3D',
      'stack.3d': 'CAD · PETG / PLA · Carcasas',
      'stack.lang.name': 'Inglés C1 (Cambridge)',
      'stack.lang': 'Documentación · Técnico',
      'contact.title': 'Contacto',
      'contact.subtitle':
        'Abierto a colaboraciones técnicas, proyectos de investigación, desarrollo web y retos de ingeniería.',
      'contact.label': 'Directo',
      'contact.lead':
        '¿Hablamos sobre criptografía, IoT, automatización o desarrollo web?',
      'contact.copy': 'Copiar',
      'contact.copied': '¡Copiado!',
      'footer.top': '↑ Arriba',
      'aria.lang': 'Cambiar idioma a inglés',
      'aria.theme': 'Cambiar tema claro/oscuro',
      'aria.menu': 'Abrir menú'
    },
    en: {
      'page.title': 'Elías Martín Kabbabe — Technical Portfolio',
      'skip': 'Skip to content',
      'nav.projects': 'Projects',
      'nav.stack': 'Stack',
      'nav.contact': 'Contact',
      'hero.badge': 'Soria, Spain · BIE / PIIECYL',
      'hero.subtitle':
        '2nd-year Research and Excellence Baccalaureate (BIE) student in Soria, focused on Computer Engineering and Mathematics. Applied cryptography, IoT, Linux, AI, and web development.',
      'hero.cta.projects': 'View projects',
      'hero.cta.contact': 'Contact',
      'projects.title': 'Featured Projects',
      'projects.subtitle':
        'Applied research, distributed systems, AI automation, and physical prototyping.',
      'p1.badge': 'Featured',
      'p1.title': 'RSA Cryptography on Agroforestry IoT Nodes (BIE / PIIECYL)',
      'p1.desc':
        'Applied research with EIFAB (University of Valladolid) evaluating scalability (1024/2048/4096-bit), performance, and defense against attacks (Sniffing, MitM, injection, and DoS) on Raspberry Pi 5, Heltec WiFi LoRa 32 V4 (ESP32-S3), and BME280 sensor.',
      'media.slot': 'assets/images/rsa-iot.png',
      'p2.title': 'Tu Aliado Digital',
      'p2.link': 'Live site ↗',
      'p2.desc':
        'Independent web design and development initiative for local businesses in Soria (real demos for hospitality, barbershops, and AI automation).',
      'p2.tag.design': 'Web Design',
      'p2.tag.ai': 'AI',
      'p3.title': 'AI Deal Hunter Bot (flipping_bot)',
      'p3.desc':
        'Python system on Ubuntu that monitors deals via IMAP, RSS, and APIs, evaluates bargains and scams with the Google Gemini API, and sends alerts to Telegram.',
      'p4.title': 'CAD Design & Functional 3D Printing',
      'p4.desc':
        'Design and fabrication in PETG and PLA of weatherproof enclosures for outdoor electronics and custom technical parts.',
      'p4.tag.3d': '3D Printing',
      'p4.tag.proto': 'Prototyping',
      'stack.title': 'Tech Stack',
      'stack.subtitle':
        'Tools, systems, and technical skills I build and experiment with every day.',
      'stack.python': 'Cryptography · AI · Bots',
      'stack.linux': 'CLI · Services · Automation',
      'stack.web': 'Frontend · Local SEO',
      'stack.git': 'Version control · Pages',
      'stack.flask.name': 'Flask/Networking',
      'stack.flask': 'APIs · Wireshark · Security',
      'stack.iot': 'LoRa · Sensors · Edge IoT',
      'stack.3d.name': '3D Printing',
      'stack.3d': 'CAD · PETG / PLA · Enclosures',
      'stack.lang.name': 'English C1 (Cambridge)',
      'stack.lang': 'Documentation · Technical',
      'contact.title': 'Contact',
      'contact.subtitle':
        'Open to technical collaborations, research projects, web development, and engineering challenges.',
      'contact.label': 'Direct',
      'contact.lead':
        'Want to talk about cryptography, IoT, automation, or web development?',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied!',
      'footer.top': '↑ Top',
      'aria.lang': 'Switch language to Spanish',
      'aria.theme': 'Toggle light/dark theme',
      'aria.menu': 'Open menu'
    }
  };

  let currentLang = 'es';

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     Language Toggle (ES / EN)
     ------------------------------------------------------------------------ */
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const menuToggle = document.getElementById('menu-toggle');

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    currentLang = lang === 'en' ? 'en' : 'es';

    document.documentElement.lang = currentLang;
    document.title = dict['page.title'];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    if (langLabel) {
      langLabel.textContent = currentLang === 'es' ? 'EN' : 'ES';
    }
    if (langToggle) {
      langToggle.setAttribute('aria-label', dict['aria.lang']);
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', dict['aria.theme']);
    }
    if (menuToggle) {
      menuToggle.setAttribute('aria-label', dict['aria.menu']);
    }

    try {
      localStorage.setItem('lang', currentLang);
    } catch (e) {}
  }

  try {
    const savedLang = localStorage.getItem('lang');
    if (savedLang === 'en' || savedLang === 'es') {
      applyLanguage(savedLang);
    }
  } catch (e) {}

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileNav.hidden = !isOpen;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Micro-Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min((index % 4) * 55, 180)}ms`;
      observer.observe(el);
    });
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Subtle Card Pointer Spotlight (desktop/fine pointer only)
     ------------------------------------------------------------------------ */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email Button
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email');
  let copyTimeout;

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {
        const fallback = document.createElement('textarea');
        fallback.value = email;
        fallback.setAttribute('readonly', '');
        fallback.style.position = 'absolute';
        fallback.style.left = '-9999px';
        document.body.appendChild(fallback);
        fallback.select();
        document.execCommand('copy');
        document.body.removeChild(fallback);
      }

      const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
      copyEmailBtn.textContent = dict['contact.copied'];
      clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        const latestDict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
        copyEmailBtn.textContent = latestDict['contact.copy'];
      }, 1800);
    });
  }
})();
