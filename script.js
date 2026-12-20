/* ==========================================================================
   Elías Martín Kabbabe — Portfolio Técnico (JavaScript mínimo)
   Cero dependencias externas, compatible con file:// y GitHub Pages.
   ========================================================================== */

(function () {
  'use strict';

  const TRANSLATIONS = {
    es: {
      'page.title': 'Elías Martín Kabbabe — Portfolio Técnico | IoT, IA y Web',
      'page.description':
        'Portfolio técnico de Elías Martín Kabbabe (Elías Martín) en Soria. Proyectos de criptografía RSA en IoT, Python, IA, Linux, Next.js y desarrollo web.',
      'skip': 'Saltar al contenido',
      'nav.projects': 'Proyectos',
      'nav.about': 'Trayectoria',
      'nav.stack': 'Stack',
      'nav.contact': 'Contacto',
      'hero.badge': 'Soria, España · BIE / PIIECYL',
      'hero.subtitle':
        'Estudiante de 2º de Bachillerato de Investigación y Excelencia (BIE) en Soria, rumbo a Ingeniería Informática y Matemáticas. Criptografía aplicada, IoT, Linux, IA y desarrollo web.',
      'hero.cta.projects': 'Ver proyectos',
      'hero.cta.cv': 'CV',
      'hero.cta.contact': 'Contacto',
      'projects.title': 'Proyectos Destacados',
      'projects.subtitle':
        'Investigación aplicada, sistemas distribuidos, automatización con IA y prototipado físico.',
      'p1.badge': 'Destacado',
      'p1.title': 'Criptografía RSA en nodos IoT agroforestales',
      'p1.disclaimer': '* diagrama conceptual · resultados experimentales en curso',
      'p1.attacks': 'Sniffing · MitM · Inyección · DoS',
      'p1.summary.btn': 'Resumen técnico',
      'p1.desc':
        'Investigación aplicada junto a la EIFAB (Universidad de Valladolid) y candidatura PIIECYL sobre escalabilidad (1024/2048/4096 bits), rendimiento y auditoría de ataques (Sniffing, MitM, inyección y DoS) en Raspberry Pi 5, Heltec WiFi LoRa 32 V4 (ESP32-S3) y BME280.',
      'repo.link': 'Ver repo ↗',
      'pos.title': 'Personal OS',
      'pos.desc':
        'Workspace PWA full-stack de productividad y estudio con editor de apuntes (LaTeX/KaTeX), visor PDF integrado, flashcards con repetición espaciada FSRS-5, agente IA y sincronización mediante Google OAuth sobre Supabase.',
      'p2.title': 'Kabbabe Studio',
      'p2.link': 'Ver sitio ↗',
      'p2.desc':
        'Proyecto propio de desarrollo web y SEO local para pequeños negocios de Soria (con demos reales como Café Bar Rivoli y NEO-CUT).',
      'p2.tag.ai': 'IA',
      'p3.title': 'Bot Cazachollos con IA (flipping_bot)',
      'p3.desc':
        'Sistema modular en Python sobre Ubuntu que recopila ofertas vía IMAP, RSS y APIs, deduplica con SQLite, filtra oportunidades con Google Gemini API (JSON estructurado) y se automatiza con GitHub Actions (2 ejecuciones diarias) enviando alertas a Telegram.',
      'p4.title': 'Diseño CAD e Impresión 3D Funcional',
      'p4.desc':
        'Diseño y fabricación aditiva en PETG y PLA de carcasas estancas para electrónica en exterior y prototipado técnico.',
      'p4.tag.3d': 'Impresión 3D',
      'about.title': 'Sobre mí y Trayectoria',
      'about.subtitle': 'Contexto académico, objetivo universitario y enfoque técnico.',
      'about.edu.label': '2025 – 2027 · Formación',
      'about.edu.value':
        'Bachillerato de Investigación y Excelencia (BIE), IES Politécnico de Soria · Colaboración con la EIFAB (Universidad de Valladolid) y candidatura PIIECYL.',
      'about.goal.label': '2027 · Objetivo',
      'about.goal.value': 'Rumbo al Grado / Doble Grado en Ingeniería Informática y Matemáticas (Unizar).',
      'about.lang.label': 'Idiomas',
      'about.lang.value': 'Español (nativo) · Inglés: B2 certificado, preparando Cambridge C1 Advanced.',
      'about.human':
        '«Fuera de la pantalla juego al balonmano en Soria y disfruto entendiendo cómo funcionan las cosas desde el hardware hasta el código.»',
      'about.cv.view': 'Ver CV ↗',
      'about.cv.download': 'Descargar CV (PDF)',
      'stack.title': 'Stack Técnico',
      'stack.subtitle':
        'Herramientas, sistemas y competencias técnicas con las que construyo y experimento a diario.',
      'stack.python': 'Criptografía · IA · Bots',
      'stack.linux': 'Ubuntu · CLI · Automatización',
      'stack.frontend.name': 'Frontend / Web',
      'stack.frontend': 'HTML5 · CSS3 · JavaScript',
      'stack.next': 'Tailwind CSS · PWA · OAuth',
      'stack.data': 'REST · Gemini · Telegram Bot',
      'stack.git': 'Actions · Pages · Versionado',
      'stack.flask.name': 'Flask / Redes',
      'stack.flask': 'Wireshark · ApacheBench · RSA',
      'stack.iot': 'LoRa · Sensores · BME280',
      'stack.3d.name': 'Impresión 3D',
      'stack.3d': 'CAD · PETG / PLA · Carcasas',
      'modal.eyebrow': 'BIE · Fase 1 · Red local aislada',
      'modal.title': 'Resumen técnico — Auditoría experimental',
      'modal.intro':
        'Resultados iniciales obtenidos sobre el banco de pruebas aislado (Raspberry Pi 5, Heltec WiFi LoRa 32 V4 ESP32-S3, sensor BME280 y servidor Flask) antes de aplicar cifrado extremo a extremo.',
      'modal.m1.label': 'Sniffing pasivo · Wireshark',
      'modal.m1.val': '27,7 °C / 38 %',
      'modal.m1.desc': 'Lectura en texto plano interceptada directamente en la captura PCAP.',
      'modal.m2.label': 'Inyección · Flask',
      'modal.m2.val': '99,9 °C',
      'modal.m2.desc': 'Dato falso aceptado por el endpoint sin firma ni verificación criptográfica.',
      'modal.m3.label': 'Estrés DoS · ApacheBench',
      'modal.m3.val': '552,92 req/s',
      'modal.m3.desc': 'Tasa de peticiones sostenida sobre la pasarela en red local aislada.',
      'modal.note':
        'Fase 2 en curso: benchmarks de latencia y CPU con RSA-OAEP (1024 / 2048 / 4096 bits).',
      'modal.close': 'Cerrar',
      'aria.modal.close': 'Cerrar resumen técnico',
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
      'page.title': 'Elías Martín Kabbabe — Technical Portfolio | IoT, AI & Web',
      'page.description':
        'Technical portfolio of Elías Martín Kabbabe (Elías Martín) in Soria, Spain. Projects in RSA cryptography on IoT, Python, AI, Linux, Next.js, and web development.',
      'skip': 'Skip to content',
      'nav.projects': 'Projects',
      'nav.about': 'About',
      'nav.stack': 'Stack',
      'nav.contact': 'Contact',
      'hero.badge': 'Soria, Spain · BIE / PIIECYL',
      'hero.subtitle':
        '2nd-year Research and Excellence Baccalaureate (BIE) student in Soria, heading toward Computer Engineering and Mathematics. Applied cryptography, IoT, Linux, AI, and web development.',
      'hero.cta.projects': 'View projects',
      'hero.cta.cv': 'CV',
      'hero.cta.contact': 'Contact',
      'projects.title': 'Featured Projects',
      'projects.subtitle':
        'Applied research, distributed systems, AI automation, and physical prototyping.',
      'p1.badge': 'Featured',
      'p1.title': 'RSA Cryptography on Agroforestry IoT Nodes',
      'p1.disclaimer': '* conceptual diagram · experimental results in progress',
      'p1.attacks': 'Sniffing · MitM · Injection · DoS',
      'p1.summary.btn': 'Technical summary',
      'p1.desc':
        'Applied research with EIFAB (University of Valladolid) and PIIECYL candidacy evaluating scalability (1024/2048/4096-bit), performance, and attack auditing (Sniffing, MitM, injection, and DoS) on Raspberry Pi 5, Heltec WiFi LoRa 32 V4 (ESP32-S3), and BME280.',
      'repo.link': 'View repo ↗',
      'pos.title': 'Personal OS',
      'pos.desc':
        'Full-stack PWA workspace for productivity and studying featuring a LaTeX/KaTeX note editor, built-in PDF viewer, FSRS-5 spaced-repetition flashcards, an AI agent, and Google OAuth sync powered by Supabase.',
      'p2.title': 'Kabbabe Studio',
      'p2.link': 'Live site ↗',
      'p2.desc':
        'Independent web development and local SEO project for small businesses in Soria (with live demos such as Café Bar Rivoli and NEO-CUT).',
      'p2.tag.ai': 'AI',
      'p3.title': 'AI Deal Hunter Bot (flipping_bot)',
      'p3.desc':
        'Modular Python system on Ubuntu that gathers deals via IMAP, RSS, and APIs, deduplicates with SQLite, filters opportunities with Google Gemini API (structured JSON), and runs automatically via GitHub Actions (2 daily runs) with Telegram alerts.',
      'p4.title': 'CAD Design & Functional 3D Printing',
      'p4.desc':
        'Design and additive manufacturing in PETG and PLA of weatherproof enclosures for outdoor electronics and technical prototyping.',
      'p4.tag.3d': '3D Printing',
      'about.title': 'About & Background',
      'about.subtitle': 'Academic background, university path, and engineering mindset.',
      'about.edu.label': '2025 – 2027 · Education',
      'about.edu.value':
        'Research & Excellence Baccalaureate (BIE), IES Politécnico de Soria · Research collaboration with EIFAB (University of Valladolid) and PIIECYL candidacy.',
      'about.goal.label': '2027 · Goal',
      'about.goal.value': 'Heading toward Computer Engineering / Mathematics (Unizar).',
      'about.lang.label': 'Languages',
      'about.lang.value': 'Spanish (native) · English: certified B2, preparing for Cambridge C1 Advanced.',
      'about.human':
        '“Away from the screen I play handball in Soria and enjoy understanding how things work from hardware all the way up to code.”',
      'about.cv.view': 'View CV ↗',
      'about.cv.download': 'Download CV (PDF)',
      'stack.title': 'Tech Stack',
      'stack.subtitle':
        'Tools, systems, and technical skills I build and experiment with every day.',
      'stack.python': 'Cryptography · AI · Bots',
      'stack.linux': 'Ubuntu · CLI · Automation',
      'stack.frontend.name': 'Frontend / Web',
      'stack.frontend': 'HTML5 · CSS3 · JavaScript',
      'stack.next': 'Tailwind CSS · PWA · OAuth',
      'stack.data': 'REST · Gemini · Telegram Bot',
      'stack.git': 'Actions · Pages · Versioning',
      'stack.flask.name': 'Flask / Networking',
      'stack.flask': 'Wireshark · ApacheBench · RSA',
      'stack.iot': 'LoRa · Sensors · BME280',
      'stack.3d.name': '3D Printing',
      'stack.3d': 'CAD · PETG / PLA · Enclosures',
      'modal.eyebrow': 'BIE · Phase 1 · Isolated local network',
      'modal.title': 'Technical summary — Experimental audit',
      'modal.intro':
        'Initial results recorded on the isolated testbench (Raspberry Pi 5, Heltec WiFi LoRa 32 V4 ESP32-S3, BME280 sensor, and Flask server) prior to adding end-to-end encryption.',
      'modal.m1.label': 'Passive sniffing · Wireshark',
      'modal.m1.val': '27.7 °C / 38%',
      'modal.m1.desc': 'Plaintext sensor reading intercepted directly in the PCAP capture.',
      'modal.m2.label': 'Injection · Flask',
      'modal.m2.val': '99.9 °C',
      'modal.m2.desc': 'Spoofed payload accepted by the endpoint without cryptographic signature.',
      'modal.m3.label': 'DoS stress · ApacheBench',
      'modal.m3.val': '552.92 req/s',
      'modal.m3.desc': 'Sustained request rate against the gateway on the isolated LAN.',
      'modal.note':
        'Phase 2 in progress: latency and CPU benchmarks with RSA-OAEP (1024 / 2048 / 4096-bit).',
      'modal.close': 'Close',
      'aria.modal.close': 'Close technical summary',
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
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['page.description']) {
      metaDesc.setAttribute('content', dict['page.description']);
    }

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
    const closeBieModalEl = document.getElementById('close-bie-modal');
    if (closeBieModalEl) {
      closeBieModalEl.setAttribute('aria-label', dict['aria.modal.close']);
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

  /* ------------------------------------------------------------------------
     Technical Summary Modal (BIE Phase 1)
     ------------------------------------------------------------------------ */
  const bieModal = document.getElementById('bie-modal');
  const openBieBtn = document.getElementById('open-bie-modal');
  const closeBieBtn = document.getElementById('close-bie-modal');
  const closeBieFooterBtn = document.getElementById('close-bie-modal-btn');

  if (bieModal && openBieBtn) {
    openBieBtn.addEventListener('click', () => {
      if (typeof bieModal.showModal === 'function') {
        bieModal.showModal();
      } else {
        bieModal.setAttribute('open', '');
      }
    });

    const closeModal = () => {
      if (typeof bieModal.close === 'function') {
        bieModal.close();
      } else {
        bieModal.removeAttribute('open');
      }
    };

    if (closeBieBtn) closeBieBtn.addEventListener('click', closeModal);
    if (closeBieFooterBtn) closeBieFooterBtn.addEventListener('click', closeModal);

    bieModal.addEventListener('click', (event) => {
      if (event.target === bieModal) {
        closeModal();
      }
    });
  }
})();
