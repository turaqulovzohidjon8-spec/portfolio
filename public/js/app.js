(() => {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline><line x1="14" y1="4" x2="10" y2="20"></line></svg>',
    bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8.01" y2="16"></line><line x1="16" y1="16" x2="16.01" y2="16"></line></svg>',
    app: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2.5"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line><path d="M9 7h6"></path><path d="M9 11h4"></path></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function selectServiceAndScroll(serviceId, prefillText) {
    const radio = document.querySelector(`input[name="service"][value="${serviceId}"]`);
    if (radio) radio.checked = true;

    if (prefillText) {
      const textarea = document.getElementById('messageInput');
      if (textarea && !textarea.value.trim()) {
        textarea.value = prefillText;
      }
    }

    const section = document.getElementById('aloqa');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      const nameInput = document.getElementById('nameInput');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 450);
  }

  function setupThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch {}
    });
  }

  function setupShowcaseTabs() {
    const tabs = document.querySelectorAll('.showcase-tab');
    const panes = document.querySelectorAll('.preview-pane');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-preview');
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panes.forEach((p) => {
          const active = p.getAttribute('data-pane') === target;
          p.hidden = !active;
          p.classList.toggle('is-active', active);
        });
      });
    });
  }

  function renderMarquee() {
    const track = document.getElementById('marqueeTrack');
    if (!track || !Array.isArray(data.marqueeTech)) return;
    const html = data.marqueeTech
      .map((item) => `<span class="marquee-item">${esc(item)}</span>`)
      .join('');
    track.innerHTML = html + html;
  }

  function renderProfile() {
    document.getElementById('brandName').textContent = data.brand;
    document.getElementById('footerName').textContent = data.brand;
    document.getElementById('heroAvailability').textContent = data.owner.availability;
    document.getElementById('heroSubtitle').textContent = data.owner.subtitle;
    document.getElementById('profileMonogram').textContent = data.owner.monogram;
    document.getElementById('profileName').textContent = data.owner.name;
    document.getElementById('profileRole').textContent = data.owner.role;
    document.getElementById('profileLocation').textContent = data.owner.location;
    document.getElementById('profileResponse').textContent = data.owner.responseTime;
    document.getElementById('currentYear').textContent = String(new Date().getFullYear());

    document.getElementById('heroStats').innerHTML = data.owner.stats
      .map((s) => {
        const isNum = typeof s.value === 'number';
        return `
          <div class="stat-item">
            <strong ${isNum ? `data-count="${s.value}" data-suffix="${esc(s.suffix || '')}"` : ''}>${isNum ? `0${esc(s.suffix || '')}` : esc(s.value)}</strong>
            <span>${esc(s.label)}</span>
          </div>`;
      })
      .join('');

    document.getElementById('aboutParagraphs').innerHTML = data.owner.aboutParagraphs
      .map((p) => `<p>${esc(p)}</p>`)
      .join('');

    document.getElementById('aboutHighlights').innerHTML = data.owner.highlights
      .map(
        (h) => `
          <div class="principle-item spotlight-card">
            <div class="principle-icon">${ICONS[h.icon] || ICONS.zap}</div>
            <strong>${esc(h.title)}</strong>
            <span>${esc(h.text)}</span>
          </div>`
      )
      .join('');

    document.getElementById('stackGroups').innerHTML = data.techStack
      .map(
        (group) => `
          <div>
            <div class="stack-group__label">${esc(group.group)}</div>
            <div class="chip-list">
              ${group.items.map((item) => `<span class="chip">${esc(item)}</span>`).join('')}
            </div>
          </div>`
      )
      .join('');
  }

  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    counters.forEach((el) => {
      const target = Number(el.getAttribute('data-count')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      if (prefersReduced) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 1100;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function renderServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = data.services
      .map(
        (srv) => `
          <article class="service-card spotlight-card reveal ${srv.featured ? 'is-featured' : ''}">
            ${srv.featured ? '<span class="service-badge">Mashhur</span>' : ''}
            <div class="service-icon">${ICONS[srv.icon] || ICONS.code}</div>
            <h3>${esc(srv.title)}</h3>
            <p class="service-sub">${esc(srv.subtitle)}</p>
            <p class="service-desc">${esc(srv.description)}</p>
            <ul class="service-features">
              ${srv.features.map((f) => `<li>${ICONS.check}<span>${esc(f)}</span></li>`).join('')}
            </ul>
            <div class="service-meta">
              <strong>${esc(srv.price)}</strong>
              <span>${esc(srv.timeline)}</span>
            </div>
            <button type="button" class="btn ${srv.featured ? 'btn--primary' : 'btn--ghost'} btn--full" data-order-service="${esc(srv.id)}">
              <span>Buyurtma berish</span>
              ${ICONS.arrow}
            </button>
          </article>`
      )
      .join('');

    grid.querySelectorAll('[data-order-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectServiceAndScroll(btn.getAttribute('data-order-service'));
      });
    });
  }

  function renderProjects(filter = 'all') {
    const grid = document.getElementById('projectsGrid');
    const items =
      filter === 'all' ? data.projects : data.projects.filter((p) => p.category === filter);

    grid.innerHTML = items
      .map((p) => {
        const catClass =
          p.category === 'bot'
            ? 'project-cat project-cat--bot'
            : p.category === 'miniapp'
              ? 'project-cat project-cat--miniapp'
              : 'project-cat';
        const visualClass = `project-visual project-visual--${esc(p.accent || 'sky')}`;
        return `
          <button type="button" class="project-card spotlight-card" data-project-id="${esc(p.id)}">
            <div class="${visualClass}" aria-hidden="true">
              <div class="project-card__top">
                <span class="${catClass}">${esc(p.categoryLabel)}</span>
                <span class="project-year">${esc(p.year)}</span>
              </div>
              <div class="project-visual__mock">
                <span class="mock-bar" style="width:36%"></span>
                <span class="mock-bar" style="width:22%"></span>
                <span class="mock-bar" style="width:14%"></span>
              </div>
            </div>
            <div class="project-body">
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.summary)}</p>
              <div class="project-tech">
                ${p.tech.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join('')}
              </div>
              <span class="project-more">Batafsil ko‘rish ${ICONS.arrow}</span>
            </div>
          </button>`;
      })
      .join('');

    grid.querySelectorAll('[data-project-id]').forEach((card) => {
      card.addEventListener('click', () => openProjectModal(card.getAttribute('data-project-id')));
    });
    attachSpotlight();
  }

  function setupProjectFilters() {
    const container = document.getElementById('projectFilters');
    const tabs = container.querySelectorAll('.filter-tab');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        renderProjects(tab.getAttribute('data-filter'));
      });
    });
  }

  function openProjectModal(id) {
    const project = data.projects.find((p) => p.id === id);
    if (!project) return;
    const modal = document.getElementById('projectModal');
    const content = document.getElementById('modalContent');
    const catClass =
      project.category === 'bot'
        ? 'project-cat project-cat--bot'
        : project.category === 'miniapp'
          ? 'project-cat project-cat--miniapp'
          : 'project-cat';

    content.innerHTML = `
      <span class="${catClass}">${esc(project.categoryLabel)} • ${esc(project.year)}</span>
      <h3 class="modal-title" id="modalTitle">${esc(project.title)}</h3>
      <p class="muted">${esc(project.summary)}</p>

      <div class="modal-block">
        <h4>Muammo / Vazifa</h4>
        <p>${esc(project.challenge)}</p>
      </div>

      <div class="modal-block">
        <h4>Yechim</h4>
        <p>${esc(project.solution)}</p>
      </div>

      <div class="modal-block">
        <h4>Natija</h4>
        <p>${esc(project.result)}</p>
      </div>

      <div class="chip-list">
        ${project.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn--primary" id="modalOrderBtn">
          <span>Shunga o‘xshash buyurtma berish</span>
          ${ICONS.arrow}
        </button>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    document.getElementById('modalOrderBtn').addEventListener('click', () => {
      closeProjectModal();
      selectServiceAndScroll(
        project.category,
        `Salom! Menga "${project.title}" loyihasiga o‘xshash yechim kerak. `
      );
    });
  }

  function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function setupModal() {
    const modal = document.getElementById('projectModal');
    document.getElementById('modalClose').addEventListener('click', closeProjectModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeProjectModal();
    });
  }

  function renderSteps() {
    document.getElementById('stepsGrid').innerHTML = data.processSteps
      .map(
        (item) => `
          <div class="step-card spotlight-card reveal">
            <span class="step-num">${esc(item.step)}</span>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.text)}</p>
          </div>`
      )
      .join('');
  }

  function renderFaqs() {
    const list = document.getElementById('faqList');
    if (!list || !Array.isArray(data.faqs)) return;
    list.innerHTML = data.faqs
      .map(
        (item, idx) => `
          <details class="faq-item" ${idx === 0 ? 'open' : ''}>
            <summary>
              <span>${esc(item.q)}</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </summary>
            <p class="faq-answer">${esc(item.a)}</p>
          </details>`
      )
      .join('');
  }

  function renderContacts() {
    const tgUser = (data.contacts.telegramUsername || '').replace(/^@/, '');
    const tgLink = tgUser ? `https://t.me/${encodeURIComponent(tgUser)}` : '#aloqa';

    const fab = document.getElementById('fabTelegram');
    if (fab && tgUser) fab.href = tgLink;

    const items = [
      {
        label: 'Telegram',
        value: tgUser ? `@${tgUser}` : 'Kiritilmagan',
        copy: tgUser ? `@${tgUser}` : '',
        href: tgLink,
        icon: 'telegram',
      },
      {
        label: 'Telefon',
        value: data.contacts.phone,
        copy: data.contacts.phone,
        href: `tel:${data.contacts.phone.replace(/\s+/g, '')}`,
        icon: 'phone',
      },
      {
        label: 'Email',
        value: data.contacts.email,
        copy: data.contacts.email,
        href: `mailto:${data.contacts.email}`,
        icon: 'mail',
      },
      {
        label: 'Ish vaqti',
        value: data.contacts.workHours,
        copy: '',
        href: '',
        icon: 'clock',
      },
    ];

    const container = document.getElementById('contactCards');
    container.innerHTML = items
      .map((item) => {
        const valueHtml = item.href
          ? `<a href="${esc(item.href)}" target="${item.href.startsWith('http') ? '_blank' : '_self'}" rel="noopener noreferrer"><strong>${esc(item.value)}</strong></a>`
          : `<strong>${esc(item.value)}</strong>`;

        return `
          <div class="contact-item">
            <div class="contact-item__left">
              <div class="contact-icon">${ICONS[item.icon]}</div>
              <div>
                <small>${esc(item.label)}</small>
                ${valueHtml}
              </div>
            </div>
            ${
              item.copy
                ? `<button type="button" class="copy-btn" data-copy="${esc(item.copy)}">Nusxa</button>`
                : ''
            }
          </div>`;
      })
      .join('');

    container.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.getAttribute('data-copy');
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Nusxa olindi: ${text}`);
        } catch {
          showToast(text);
        }
      });
    });

    const footerLinks = [];
    if (tgUser) {
      footerLinks.push(`<a href="${esc(tgLink)}" target="_blank" rel="noopener noreferrer">Telegram</a>`);
    }
    if (data.contacts.github) {
      footerLinks.push(`<a href="${esc(data.contacts.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
    }
    footerLinks.push('<a href="#top">Tepaga</a>');
    document.getElementById('footerLinks').innerHTML = footerLinks.join('');
  }

  function setupContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const feedback = document.getElementById('formFeedback');
    const tgUser = (data.contacts.telegramUsername || '').replace(/^@/, '');
    const tgFallbackUrl = tgUser ? `https://t.me/${encodeURIComponent(tgUser)}` : '';

    function showFeedback(type, htmlContent) {
      feedback.className = `form-feedback is-${type}`;
      feedback.innerHTML = htmlContent;
      feedback.hidden = false;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      feedback.hidden = true;

      const formData = new FormData(form);
      const payload = {
        name: String(formData.get('name') || '').trim(),
        contact: String(formData.get('contact') || '').trim(),
        service: String(formData.get('service') || 'loyiha').trim(),
        budget: String(formData.get('budget') || 'kelishamiz').trim(),
        message: String(formData.get('message') || '').trim(),
        website: String(formData.get('website') || '').trim(),
        source: window.location.hostname || 'portfolio',
      };

      if (payload.name.length < 2) {
        showFeedback('error', 'Iltimos, ismingizni kiriting (kamida 2 ta harf).');
        document.getElementById('nameInput').focus();
        return;
      }
      if (payload.contact.length < 3) {
        showFeedback('error', 'Telefon raqami yoki Telegram @username kiriting.');
        document.getElementById('contactInput').focus();
        return;
      }
      if (payload.message.length < 8) {
        showFeedback('error', 'Loyiha haqida kamida 8 ta belgidan iborat qisqa izoh yozing.');
        document.getElementById('messageInput').focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');

      const baseUrl = (data.apiBaseUrl || '').replace(/\/+$/, '');
      const endpoint = `${baseUrl}/api/contact`;

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const result = await res.json().catch(() => ({}));

        if (res.ok && result.ok) {
          if (result.telegramSent) {
            showFeedback(
              'success',
              `<strong>Rahmat! So‘rovingiz Telegram’ga yuborildi.</strong><br>Buyurtma raqami: <code>#${esc(result.id)}</code>. Tez orada bog‘lanaman.`
            );
          } else {
            showFeedback(
              'warning',
              `<strong>So‘rov saqlandi (#${esc(result.id)}).</strong><br>${esc(result.message || 'Telegram sozlamalari kiritilmagan.')}`
            );
          }
          form.reset();
        } else {
          const fallbackHtml = tgFallbackUrl
            ? ` <a href="${esc(tgFallbackUrl)}" target="_blank" rel="noopener noreferrer">Telegram’da yozish →</a>`
            : '';
          showFeedback(
            'error',
            `${esc(result.error || 'So‘rovni yuborishda xatolik yuz berdi.')}${fallbackHtml}`
          );
        }
      } catch {
        const fallbackHtml = tgFallbackUrl
          ? ` To‘g‘ridan-to‘g‘ri <a href="${esc(tgFallbackUrl)}" target="_blank" rel="noopener noreferrer">@${esc(tgUser)}</a> ga yozishingiz mumkin.`
          : '';
        showFeedback('error', `Server bilan aloqa o‘rnatib bo‘lmadi.${fallbackHtml}`);
      } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-loading');
      }
    });
  }

  function attachSpotlight() {
    if (window.matchMedia('(hover: none)').matches) return;
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = '1';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  function setupNavigation() {
    const header = document.querySelector('.site-header');
    const toggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const progress = document.getElementById('scrollProgress');
    const fab = document.getElementById('fabTelegram');

    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 18);
      if (fab) fab.classList.toggle('is-visible', y > 360);
      if (progress) {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = total > 0 ? `${Math.min((y / total) * 100, 100)}%` : '0%';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });

    const navLinks = document.querySelectorAll('#mainNav a[data-section]');
    const sections = Array.from(navLinks)
      .map((a) => document.getElementById(a.getAttribute('data-section')))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('data-section') === id);
            });
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  function setupReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      animateCounters();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    animateCounters();
  }

  setupThemeToggle();
  setupShowcaseTabs();
  renderMarquee();
  renderProfile();
  renderServices();
  renderProjects('all');
  setupProjectFilters();
  setupModal();
  renderSteps();
  renderFaqs();
  renderContacts();
  setupContactForm();
  attachSpotlight();
  setupNavigation();
  setupReveal();
})();
