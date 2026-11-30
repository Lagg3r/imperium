/**
 * Negotium Imperium — Landing Page Interactions & GSAP Animations
 */

const MENU_DATA = {
  carnes: {
    tag: 'Selección Clásica',
    title: 'Carnes',
    image: 'assets/img/menu-carnes.jpg',
    alt: 'Lomo en cocción lenta al vino tinto con hierbas',
    dishes: [
      'Lomo en cocción lenta al vino tinto.',
      'Tira de asado braseada.',
      'Roast beef al horno con especias.',
      'Osobuco a la milanesa.',
      'Bondiola de cerdo con miel y mostaza.',
      'Estofado de ternera con vegetales.'
    ]
  },
  'carnes-blancas': {
    tag: 'Cocina de Autor',
    title: 'Carnes Blancas',
    image: 'assets/img/menu-carnes-blancas.jpg',
    alt: 'Suprema rellena con espinaca, ricotta y hierbas frescas',
    dishes: [
      'Pollo al limón y romero.',
      'Suprema rellena de espinaca y ricotta.',
      'Pechuga grillada con chimichurri cítrico.',
      'Salmón sellado con manteca de hierbas.',
      'Lenguado al vapor con crema ligera de limón.',
      'Brótola gratinada con papas a la española.'
    ]
  },
  mariscos: {
    tag: 'Sabores del Mar',
    title: 'Mariscos',
    image: 'assets/img/menu-mariscos.jpg',
    alt: 'Plato gourmet de mariscos frescos y vieiras selladas',
    dishes: [
      'Ceviche de pulpo.',
      'Centolla al ajillo.',
      'Aguachile de callos de hacha.',
      'Ensalada de mariscos con pulpo y almejas.',
      'Mejillones al vino blanco.',
      'Vieiras selladas con crema de maíz ahumado.'
    ]
  },
  pescados: {
    tag: 'Frescura y Técnica',
    title: 'Pescados',
    image: 'assets/img/menu-pescados.jpg',
    alt: 'Salmón grillado con miel, mostaza y hierbas frescas',
    dishes: [
      'Salmón grillado con miel y mostaza.',
      'Trucha patagónica con limón y hierbas.',
      'Corvina al horno con tomates asados y olivas.',
      'Lenguado a la plancha con manteca de limón.',
      'Róbalo grillado con manteca de hierbas.',
      'Brótola al horno con vino blanco y hierbas.'
    ]
  },
  pastas: {
    tag: 'Elaboración Artesanal',
    title: 'Pastas',
    image: 'assets/img/menu-pastas.jpg',
    alt: 'Tagliatelle artesanal al pesto genovese con parmesano',
    dishes: [
      'Tagliatelle al pesto Genovese.',
      'Raviolones de ricotta y espinaca con manteca de hierbas.',
      'Sorrentinos de jamón y muzzarella en salsa rosa.',
      'Fettuccine Alfredo con parmesano Reggiano.',
      'Tortelloni de calabaza con salsa bacon.',
      'Ñoquis con bolognesa.'
    ]
  },
  'sin-tacc': {
    tag: 'Apto Celíacos',
    title: 'Sin TACC',
    image: 'assets/img/menu-sin-tacc.jpg',
    alt: 'Ñoquis artesanales sin TACC de batata morada y maíz con salvia',
    dishes: [
      'Fettuccine de maíz y arroz.',
      'Ravioles de ricotta y espinaca.',
      'Sorrentinos de jamón y muzzarella.',
      'Lasagna de vegetales grillados.',
      'Tortelloni de ricotta suave.',
      'Canelones de pollo y verduras.'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  const tabs = document.querySelectorAll('.menu-tab');
  const menuShowcase = document.getElementById('menu-showcase');
  const menuTag = document.getElementById('menu-tag');
  const menuTitle = document.getElementById('menu-title');
  const dishList = document.getElementById('dish-list');
  const menuImage = document.getElementById('menu-image');

  const quoteForm = document.getElementById('quote-form');
  const formFeedback = document.getElementById('form-feedback');
  const yearSpan = document.getElementById('current-year');

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Dark / Light Theme Toggle
  function syncThemeButton(theme) {
    if (!themeToggle) return;
    const isDark = theme === 'dark';
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.className = isDark ? 'ph ph-sun' : 'ph ph-moon';
    }
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }

  syncThemeButton(document.documentElement.dataset.theme || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nextTheme;
      syncThemeButton(nextTheme);
      try {
        localStorage.setItem('ni-theme', nextTheme);
      } catch (e) {}
    });
  }

  // Sticky header border on scroll
  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 16);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation drawer
  if (menuToggle && mainNav) {
    const closeNav = () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menú');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        closeNav();
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (mainNav.classList.contains('open') && !header.contains(e.target)) {
        closeNav();
      }
    });
  }

  // Render menu category
  function renderMenuCategory(categoryKey) {
    const data = MENU_DATA[categoryKey];
    if (!data) return;

    menuTag.textContent = data.tag;
    menuTitle.textContent = data.title;

    dishList.innerHTML = '';
    data.dishes.forEach((dish) => {
      const li = document.createElement('li');
      li.className = 'dish-item';

      const icon = document.createElement('i');
      icon.className = 'ph ph-caret-right';
      icon.setAttribute('aria-hidden', 'true');

      const text = document.createElement('span');
      text.textContent = dish;

      li.appendChild(icon);
      li.appendChild(text);
      dishList.appendChild(li);
    });

    menuImage.style.opacity = '0.4';
    setTimeout(() => {
      menuImage.src = data.image;
      menuImage.alt = data.alt;
      menuImage.style.opacity = '1';
    }, 120);
  }

  function activateTab(tab, shouldFocus = false) {
    tabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    tab.setAttribute('tabindex', '0');
    if (menuShowcase && tab.id) {
      menuShowcase.setAttribute('aria-labelledby', tab.id);
    }
    if (shouldFocus) {
      tab.focus();
    }
    renderMenuCategory(tab.dataset.category);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));

    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  renderMenuCategory('carnes');

  // Gallery Lightbox (<dialog>)
  const galleryItems = Array.from(document.querySelectorAll('.bento-item'));
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxAlt = document.getElementById('lightbox-alt');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (lightbox && galleryItems.length) {
    let activeIndex = 0;

    function showLightboxImage(index) {
      activeIndex = (index + galleryItems.length) % galleryItems.length;
      const img = galleryItems[activeIndex].querySelector('img');
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxAlt.textContent = img.alt;
      lightboxCounter.textContent = `${activeIndex + 1} / ${galleryItems.length}`;
    }

    function openLightbox(index) {
      showLightboxImage(index);
      if (typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      } else {
        lightbox.setAttribute('open', '');
      }
    }

    function closeLightbox() {
      if (typeof lightbox.close === 'function') {
        lightbox.close();
      } else {
        lightbox.removeAttribute('open');
      }
    }

    galleryItems.forEach((item, idx) => {
      item.addEventListener('click', () => openLightbox(idx));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    lightboxClose?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', () => showLightboxImage(activeIndex - 1));
    lightboxNext?.addEventListener('click', () => showLightboxImage(activeIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showLightboxImage(activeIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showLightboxImage(activeIndex + 1);
      }
    });
  }

  // Quote form handling (safe DOM construction + aria-invalid)
  if (quoteForm) {
    const requiredFields = [quoteForm.name, quoteForm.email, quoteForm.phone, quoteForm.message];

    requiredFields.forEach((field) => {
      field.addEventListener('input', () => {
        if (field.value.trim()) {
          field.removeAttribute('aria-invalid');
        }
      });
    });

    quoteForm.addEventListener('submit', (event) => {
      event.preventDefault();
      formFeedback.className = 'form-feedback';
      formFeedback.textContent = '';

      const name = quoteForm.name.value.trim();
      const email = quoteForm.email.value.trim();
      const phone = quoteForm.phone.value.trim();
      const eventType = quoteForm.eventType.value;
      const guests = quoteForm.guests.value.trim();
      const date = quoteForm.date.value;
      const message = quoteForm.message.value.trim();

      let firstInvalid = null;
      requiredFields.forEach((field) => {
        if (!field.value.trim() || (field.type === 'email' && !field.validity.valid)) {
          field.setAttribute('aria-invalid', 'true');
          if (!firstInvalid) firstInvalid = field;
        } else {
          field.removeAttribute('aria-invalid');
        }
      });

      if (firstInvalid) {
        formFeedback.textContent = 'Por favor completá correctamente los campos obligatorios (*).';
        formFeedback.classList.add('error');
        firstInvalid.focus();
        return;
      }

      const whatsappLines = [
        `Hola Negotium Imperium, soy ${name}.`,
        `Email: ${email}`,
        `Tipo de evento: ${eventType}`,
        guests ? `Invitados estimados: ${guests}` : null,
        date ? `Fecha estimada: ${date}` : null,
        `Teléfono de contacto: ${phone}`,
        `Consulta: ${message}`
      ].filter(Boolean);

      const whatsappUrl = `https://wa.me/5493412542103?text=${encodeURIComponent(whatsappLines.join('\n'))}`;

      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.textDecoration = 'underline';
      link.style.fontWeight = '600';
      link.textContent = 'Enviar ahora por WhatsApp';

      formFeedback.appendChild(document.createTextNode(`¡Gracias, ${name}! Tu consulta está lista. `));
      formFeedback.appendChild(link);
      formFeedback.appendChild(document.createTextNode(' o podés escribirnos a info@negotiumimperium.com.'));
      formFeedback.classList.add('success');
      quoteForm.reset();
    });
  }

  // Smooth FAQ <details> open/close transition
  const faqItems = document.querySelectorAll('.faq-item');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  faqItems.forEach((details) => {
    const summary = details.querySelector('.faq-question');
    const answer = details.querySelector('.faq-answer');
    if (!summary || !answer) return;

    let animation = null;
    let isClosing = false;
    let isExpanding = false;

    summary.addEventListener('click', (e) => {
      if (prefersReducedMotion) return;
      e.preventDefault();

      if (isClosing || !details.open) {
        openFaq();
      } else if (isExpanding || details.open) {
        closeFaq();
      }
    });

    function openFaq() {
      details.style.height = `${details.offsetHeight}px`;
      details.open = true;

      window.requestAnimationFrame(() => {
        isExpanding = true;
        const startHeight = `${details.offsetHeight}px`;
        const endHeight = `${summary.offsetHeight + answer.offsetHeight}px`;

        if (animation) animation.cancel();

        animation = details.animate(
          { height: [startHeight, endHeight] },
          { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );

        answer.animate(
          [
            { opacity: 0, transform: 'translateY(-4px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );

        animation.onfinish = () => {
          details.style.height = '';
          isExpanding = false;
          animation = null;
        };
        animation.oncancel = () => {
          isExpanding = false;
        };
      });
    }

    function closeFaq() {
      isClosing = true;
      const startHeight = `${details.offsetHeight}px`;
      const endHeight = `${summary.offsetHeight}px`;

      if (animation) animation.cancel();

      animation = details.animate(
        { height: [startHeight, endHeight] },
        { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );

      answer.animate(
        [
          { opacity: 1, transform: 'translateY(0)' },
          { opacity: 0, transform: 'translateY(-4px)' }
        ],
        { duration: 220, easing: 'ease-out' }
      );

      animation.onfinish = () => {
        details.open = false;
        details.style.height = '';
        isClosing = false;
        animation = null;
      };
      animation.oncancel = () => {
        isClosing = false;
      };
    }
  });

  // GSAP Editorial Reveal Animations (restrained & subtle)
  if (!prefersReducedMotion && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle hero background settle + staggered text entrance
    gsap.from('.hero-bg img', {
      scale: 1.05,
      duration: 1.6,
      ease: 'power2.out',
      clearProps: 'transform'
    });

    gsap.from('.hero-anim', {
      y: 16,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    // General section headers & blocks
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 16,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Staggered drinks cards
    gsap.from('.drink-card', {
      y: 14,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.drinks-grid',
        start: 'top 86%',
        once: true
      }
    });

    // Staggered bento gallery photos
    gsap.from('.bento-item', {
      y: 12,
      opacity: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.bento-gallery',
        start: 'top 85%',
        once: true
      }
    });

    // Staggered FAQ items
    gsap.from('.faq-item', {
      y: 12,
      opacity: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.faq-list',
        start: 'top 86%',
        once: true
      }
    });
  }
});
