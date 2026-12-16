(() => {
  const cfg = window.PADEL_CONFIG || {};
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const menu = $('.menu-toggle'), nav = $('.main-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) { menu.setAttribute('aria-expanded','false'); nav.classList.remove('is-open'); document.body.classList.remove('menu-open'); }
    });
  }

  const setLink = (selector, url, fallbackText) => {
    $$(selector).forEach(a => {
      if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      else { a.href = 'contato.html'; a.addEventListener('click', e => { if (a.textContent.toLowerCase().includes('reserv')) { e.preventDefault(); alert('O link de reservas ainda não foi configurado. Atualize reservationUrl em config.js.'); } }); if (fallbackText) a.textContent = fallbackText; }
    });
  };
  setLink('.reserve-link', cfg.reservationUrl);
  setLink('.whatsapp-link', cfg.whatsappNumber ? `https://wa.me/${String(cfg.whatsappNumber).replace(/\D/g,'')}` : '');
  setLink('.instagram-link', cfg.instagramUrl || '');
  const tournamentLinks = $$('[data-tournament-link]');
  tournamentLinks.forEach(link => {
    const key = link.dataset.tournamentLink;
    const url = cfg[key];
    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.href = '#';
      link.addEventListener('click', event => {
        event.preventDefault();
        const warning = $('.tournament-links-warning');
        if (warning) {
          warning.hidden = false;
          warning.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  });
  if (cfg.address) $$('[data-address]').forEach(el => el.textContent = cfg.address);
  if (cfg.openingHours) $$('[data-hours]').forEach(el => el.textContent = cfg.openingHours);
  const mapLink = $('.map-link');
  if (mapLink && cfg.address) mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cfg.address)}`;

  // Cookie consent: no analytics/marketing scripts are loaded by this starter.
  const consentKey = 'padelLobbyCookieConsentV1';
  const banner = $('.cookie-banner'), dialog = $('.cookie-dialog');
  const saved = (() => { try { return JSON.parse(localStorage.getItem(consentKey)); } catch { return null; } })();
  if (banner && !saved) banner.hidden = false;
  const storeConsent = prefs => {
    const record = { essential: true, analytics: !!prefs.analytics, marketing: !!prefs.marketing, updatedAt: new Date().toISOString() };
    localStorage.setItem(consentKey, JSON.stringify(record));
    if (banner) banner.hidden = true;
    if (dialog?.open) dialog.close();
    document.dispatchEvent(new CustomEvent('padel:consent-updated', { detail: record }));
  };
  $$('[data-cookie]').forEach(btn => btn.addEventListener('click', () => {
    const action = btn.dataset.cookie;
    if (action === 'accept') storeConsent({analytics:true, marketing:true});
    if (action === 'reject') storeConsent({analytics:false, marketing:false});
    if (action === 'customize') {
      if (dialog) {
        if (!dialog.innerHTML.trim()) dialog.innerHTML = `<form method="dialog"><button class="dialog-close" aria-label="Fechar">×</button><p class="eyebrow red">PREFERÊNCIAS DE COOKIES</p><h2>Você escolhe.</h2><p>Cookies essenciais ficam sempre ativos. Os opcionais dependem da sua autorização.</p><label class="cookie-option"><span><b>Essenciais</b><small>Necessários para funções básicas.</small></span><input type="checkbox" checked disabled></label><label class="cookie-option"><span><b>Analíticos</b><small>Ajudam a entender o uso do site.</small></span><input id="analytics-cookies" type="checkbox"></label><label class="cookie-option"><span><b>Marketing</b><small>Podem medir campanhas.</small></span><input id="marketing-cookies" type="checkbox"></label><button class="btn btn-red save-cookies" type="button">Salvar preferências</button></form>`;
        const a = $('#analytics-cookies', dialog), m = $('#marketing-cookies', dialog);
        a.checked = !!saved?.analytics; m.checked = !!saved?.marketing;
        $('.save-cookies', dialog).onclick = () => storeConsent({analytics:a.checked, marketing:m.checked});
        dialog.showModal();
      }
    }
  }));
  // Reopen consent settings from footer link or keyboard-friendly floating control.
  const reopen = document.createElement('button');
  reopen.className = 'cookie-reopen'; reopen.type = 'button'; reopen.textContent = 'Preferências de cookies';
  reopen.addEventListener('click', () => { if (banner) banner.hidden = false; if (dialog) { const custom = $('[data-cookie="customize"]'); if(custom) custom.click(); } });
  const footer = $('.site-footer'); if (footer) footer.append(reopen);
  if (dialog) dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

  // Subtle reveal for sections; content remains visible when reduced motion is preferred.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const items = $$('.section-heading, .intro-grid, .feature-grid article, .amenity-card, .value-grid article, .contact-method');
    items.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    items.forEach(el => observer.observe(el));
  }
})();