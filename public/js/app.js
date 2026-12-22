(() => {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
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

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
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

  function setupTerminalTabs() {
    const tabs = document.querySelectorAll('.terminal-tab');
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
    document.getElementById('brandName').textContent = data.brand.toLowerCase();
    document.getElementById('footerName').textContent = data.brand.toLowerCase();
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
        (h, i) => `
          <div class="principle-cell">
            <span class="principle-idx">${pad(i + 1)}</span>
            <strong>${esc(h.title)}</strong>
            <span>${esc(h.text)}</span>
          </div>`
      )
      .join('');

    document.getElementById('stackGroups').innerHTML = data.techStack
      .map(
        (group) => `
          <div class="stack-table__row">
            <div class="stack-table__label">${esc(group.group)}</div>
            <div class="chip-list">
              ${group.items.map((item) => `<span class="chip">${esc(item)}</span>`).join('')}
            </div>
          </div>`
      )
      .join('');
  }

  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    counters.forEach((el) => {
      const target = Number(el.getAttribute('data-count')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      if (reduced) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 900;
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
        (srv, idx) => `
          <article class="service-card ${srv.featured ? 'is-featured' : ''}">
            <div class="service-head">
              <span class="service-num">${pad(idx + 1)} / ${esc(srv.id)}</span>
              ${srv.featured ? '<span class="service-tag">Talab yuqori</span>' : ''}
            </div>
            <h3>${esc(srv.title)}</h3>
            <p class="service-sub">${esc(srv.subtitle)}</p>
            <p class="service-desc">${esc(srv.description)}</p>
            <ul class="service-features">
              ${srv.features.map((f) => `<li>${ICONS.check}<span>${esc(f)}</span></li>`).join('')}
            </ul>
            <div class="service-footer">
              <div class="service-price">
                <strong>${esc(srv.price)}</strong>
                <span>${esc(srv.timeline)}</span>
              </div>
              <button type="button" class="btn ${srv.featured ? 'btn--primary' : 'btn--secondary'} btn--full" data-order-service="${esc(srv.id)}">
                <span>Buyurtma berish</span>
                ${ICONS.arrow}
              </button>
            </div>
          </article>`
      )
      .join('');

    grid.querySelectorAll('[data-order-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectServiceAndScroll(btn.getAttribute('data-order-service'));
      });
    });
  }

  const SCHEMATICS = {
    miniapp: `<svg viewBox="0 0 280 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="92" y="10" width="96" height="72" rx="10" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <rect x="102" y="20" width="76" height="22" rx="4" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.35" stroke-width="1"/>
      <rect x="102" y="48" width="35" height="24" rx="4" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/>
      <rect x="143" y="48" width="35" height="24" rx="4" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/>
      <line x1="20" y1="46" x2="86" y2="46" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="3 3"/>
      <line x1="194" y1="46" x2="260" y2="46" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="3 3"/>
      <circle cx="86" cy="46" r="2.5" fill="currentColor"/>
      <circle cx="194" cy="46" r="2.5" fill="currentColor"/>
    </svg>`,
    bot: `<svg viewBox="0 0 280 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="24" y="30" width="58" height="32" rx="6" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <rect x="111" y="24" width="58" height="44" rx="7" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.2"/>
      <rect x="198" y="30" width="58" height="32" rx="6" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <line x1="82" y1="46" x2="111" y2="46" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.2"/>
      <line x1="169" y1="46" x2="198" y2="46" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.2"/>
      <circle cx="140" cy="46" r="6" stroke="currentColor" stroke-width="1.2"/>
      <circle cx="140" cy="46" r="2" fill="currentColor"/>
    </svg>`,
    loyiha: `<svg viewBox="0 0 280 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="44" y="14" width="192" height="64" rx="7" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <line x1="44" y1="28" x2="236" y2="28" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/>
      <circle cx="56" cy="21" r="2" fill="currentColor" fill-opacity="0.5"/>
      <circle cx="64" cy="21" r="2" fill="currentColor" fill-opacity="0.5"/>
      <rect x="56" y="37" width="44" height="32" rx="4" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/>
      <rect x="108" y="37" width="116" height="13" rx="3" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity="0.35" stroke-width="1"/>
      <rect x="108" y="56" width="76" height="13" rx="3" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/>
      <rect x="190" y="56" width="34" height="13" rx="3" fill="currentColor" fill-opacity="0.22"/>
    </svg>`,
  };

  function renderProjects(filter = 'all') {
    const grid = document.getElementById('projectsGrid');
    const items =
      filter === 'all' ? data.projects : data.projects.filter((p) => p.category === filter);

    grid.innerHTML = items
      .map(
        (p, idx) => `
          <button type="button" class="project-card" data-project-id="${esc(p.id)}">
            <div class="project-schematic">${SCHEMATICS[p.category] || SCHEMATICS.loyiha}</div>
            <div class="project-meta">
              <span class="project-case">CASE ${pad(idx + 1)} · ${esc(p.year)}</span>
              <span class="project-cat">${esc(p.categoryLabel)}</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <span class="project-result">${esc(p.result)}</span>
            <div class="project-tech">
              ${p.tech.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join('')}
            </div>
            <span class="project-more">case study ${ICONS.arrow}</span>
          </button>`
      )
      .join('');

    grid.querySelectorAll('[data-project-id]').forEach((card) => {
      card.addEventListener('click', () => openProjectModal(card.getAttribute('data-project-id')));
    });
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

    content.innerHTML = `
      <span class="mono" style="font-size:0.72rem;color:var(--accent);letter-spacing:0.08em;text-transform:uppercase;">${esc(project.categoryLabel)} · ${esc(project.year)}</span>
      <h3 class="modal-title" id="modalTitle">${esc(project.title)}</h3>
      <p class="muted" style="font-size:0.93rem;">${esc(project.summary)}</p>

      <div class="modal-block">
        <h4>Muammo / Vazifa</h4>
        <p>${esc(project.challenge)}</p>
      </div>

      <div class="modal-block">
        <h4>Arxitektura va yechim</h4>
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
          <div class="step-card">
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

    const footerLinks = [];
    if (tgUser) {
      footerLinks.push(`<a href="${esc(tgLink)}" target="_blank" rel="noopener noreferrer">telegram</a>`);
    }
    if (data.contacts.github) {
      footerLinks.push(`<a href="${esc(data.contacts.github)}" target="_blank" rel="noopener noreferrer">github</a>`);
    }
    footerLinks.push('<a href="#top">top ↑</a>');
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

  function setupNavigation() {
    const header = document.querySelector('.site-header');
    const toggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const progress = document.getElementById('scrollProgress');
    const fab = document.getElementById('fabTelegram');

    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 10);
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
        { rootMargin: '-38% 0px -52% 0px' }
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
      { threshold: 0.08 }
    );
    elements.forEach((el) => observer.observe(el));
    animateCounters();
  }

  // Hero blueprint spotlight + Terminal 3D tilt + Live ping simulator
  function setupHeroMotion() {
    const hero = document.getElementById('heroSection');
    const terminal = document.getElementById('heroTerminal');
    const simBtn = document.getElementById('simulatePingBtn');
    const logEl = document.getElementById('terminalLog');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (hero && finePointer && !reduced) {
      hero.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty('--hx', `${e.clientX - rect.left}px`);
        hero.style.setProperty('--hy', `${e.clientY - rect.top}px`);
      });
    }

    if (terminal && finePointer && !reduced) {
      terminal.addEventListener('pointermove', (e) => {
        const r = terminal.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
        terminal.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      terminal.addEventListener('pointerleave', () => {
        terminal.style.transform = '';
      });
    }

    if (simBtn && logEl) {
      simBtn.addEventListener('click', async () => {
        simBtn.disabled = true;
        logEl.textContent = 'GET /api/health → yuborilmoqda...';
        const t0 = performance.now();
        try {
          const base = (data.apiBaseUrl || '').replace(/\/+$/, '');
          const res = await fetch(`${base}/api/health`);
          const ms = Math.round(performance.now() - t0);
          logEl.textContent = res.ok
            ? `GET /api/health → 200 OK (${ms} ms)`
            : `GET /api/health → ${res.status} (${ms} ms)`;
          showToast(`Server javob berdi: ${ms} ms`);
        } catch {
          logEl.textContent = 'Offline demo (lokal server yoqilmagan)';
        } finally {
          simBtn.disabled = false;
        }
      });
    }
  }

  // Command Palette (Ctrl+K)
  function setupCommandPalette() {
    const trigger = document.getElementById('cmdTrigger');
    const modal = document.getElementById('cmdModal');
    const input = document.getElementById('cmdInput');
    const list = document.getElementById('cmdList');
    if (!modal || !input || !list) return;

    const tgUser = (data.contacts.telegramUsername || '').replace(/^@/, '');
    const actions = [
      { label: 'Men haqimda', hint: '01', run: () => document.getElementById('haqimda').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Xizmatlar', hint: '02', run: () => document.getElementById('xizmatlar').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Portfolio / Loyihalar', hint: '03', run: () => document.getElementById('loyihalar').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Ish jarayoni', hint: '04', run: () => document.getElementById('jarayon').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'FAQ — Savol-javob', hint: '05', run: () => document.getElementById('savollar').scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Buyurtma: Veb-loyiha yasash', hint: 'order', run: () => selectServiceAndScroll('loyiha') },
      { label: 'Buyurtma: Telegram bot yasash', hint: 'order', run: () => selectServiceAndScroll('bot') },
      { label: 'Buyurtma: Mini App yasash', hint: 'order', run: () => selectServiceAndScroll('miniapp') },
      { label: 'Dark / Light mavzuni almashtirish', hint: 'theme', run: () => document.getElementById('themeToggle').click() },
      ...(tgUser
        ? [{ label: `Telegram’da ochish (@${tgUser})`, hint: 'link', run: () => window.open(`https://t.me/${encodeURIComponent(tgUser)}`, '_blank', 'noopener') }]
        : []),
    ];

    function render(query = '') {
      const q = query.trim().toLowerCase();
      const filtered = actions.filter((a) => !q || a.label.toLowerCase().includes(q) || a.hint.includes(q));
      list.innerHTML = filtered
        .map((a, idx) => `<button type="button" class="cmd-item ${idx === 0 ? 'is-selected' : ''}" data-cmd-idx="${idx}"><span>${esc(a.label)}</span><small>${esc(a.hint)}</small></button>`)
        .join('') || '<div class="cmd-item" style="opacity:0.6;">Hech narsa topilmadi</div>';

      list.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = filtered[Number(btn.getAttribute('data-cmd-idx'))];
          close();
          if (item) item.run();
        });
      });
    }

    function open() {
      modal.hidden = false;
      input.value = '';
      render('');
      setTimeout(() => input.focus(), 10);
    }

    function close() {
      modal.hidden = true;
    }

    if (trigger) trigger.addEventListener('click', open);
    input.addEventListener('input', () => render(input.value));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        modal.hidden ? open() : close();
      } else if (e.key === 'Escape' && !modal.hidden) {
        close();
      }
    });
  }

  // Typewriter cycling hero headline
  function setupTypewriter() {
    const el = document.getElementById('typedText');
    if (!el) return;
    const phrases = [
      'Telegram botlar',
      'Mini App ilovalar',
      'veb-loyihalar',
      'backend & API',
    ];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = phrases[0];
      return;
    }

    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;

    function tick() {
      const current = phrases[phraseIdx];
      if (!deleting) {
        charIdx += 1;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 75);
      } else {
        charIdx -= 1;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 42);
      }
    }

    setTimeout(tick, 1600);
  }

  // Interactive Hero Particle Constellation Canvas
  function setupParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: -9999, y: -9999 };
    const COUNT = window.innerWidth < 768 ? 28 : 54;
    const LINK_DIST = 128;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      resize();
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.9,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(5, 150, 105, 0.45)' : 'rgba(52, 211, 153, 0.55)';
      const lineRgb = isLight ? '5, 150, 105' : '45, 212, 191';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 130 && mDist > 0) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - mDist / 130) * 0.28})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < LINK_DIST) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / LINK_DIST) * 0.16})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    canvas.parentElement.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });
    window.addEventListener('resize', resize, { passive: true });

    init();
    draw();
  }

  setupThemeToggle();
  setupTerminalTabs();
  setupHeroMotion();
  setupCommandPalette();
  setupTypewriter();
  setupParticles();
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
  setupNavigation();
  setupReveal();
})();
