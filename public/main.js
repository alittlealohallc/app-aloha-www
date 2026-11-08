/* A Little Aloha LLC - page behavior. No dependencies. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const FALLBACK_EMAIL = 'hello@alittlealoha.pro';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // Scroll reveals: only elements that start off-screen are hidden, so nothing flashes on load.
  // One observer, no layout reads: the first callback tells us which elements are off-screen.
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const el = e.target;
      if (e.isIntersecting) { el.classList.add('in'); io.unobserve(el); } else if (!el.classList.contains('seen')) el.classList.add('seen', 'rvh');
    }), { threshold: 0.12 });
    $$('.rv').forEach((el) => io.observe(el));
  }

  // Nav highlight for the section in view, and the Home button (hidden while the hero is on screen).
  if ('IntersectionObserver' in window) {
    const links = $$('.nav a');
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => (a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((a) => { const t = $(a.hash); if (t) spy.observe(t); });
    const home = $('.home');
    new IntersectionObserver(([e]) => home.classList.toggle('show', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe($('.hero'));
  }

  // Pricing tabs.
  const tabs = $$('.tab'), pans = $$('.pan');
  const show = (i) => { tabs.forEach((t, j) => t.setAttribute('aria-selected', j === i)); pans.forEach((p, j) => { p.hidden = j !== i; }); };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const k = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; show(k); tabs[k].focus(); } });
  });
  if (tabs.length) show(0);

  // Contact form helpers.
  const form = $('#contact-form');
  const status = $('#form-status');
  const prefill = (cats, lines, intro) => {
    $$('input[name="service"]', form).forEach((c) => { if (cats.includes(c.value)) c.checked = true; });
    const m = form.elements.message;
    if (lines.length) {
      const text = (intro || 'Interested in:') + '\n- ' + lines.join('\n- ') + '\n\nWhat is going on: ';
      m.value = m.value.trim() ? m.value.trim() + '\n\n' + text : text;
    }
    $('#contact').scrollIntoView();
    setTimeout(() => form.elements.name.focus({ preventScroll: true }), 450);
  };
  document.addEventListener('aloha:prefill', (e) => prefill(e.detail.cats, e.detail.lines, e.detail.intro));
  $$('[data-book]').forEach((b) => b.addEventListener('click', () => prefill([b.dataset.book], [])));

  // Option checkboxes: counts, and Book consultation (any tab) pre-fills the form with every selection.
  const picks = () => $$('.plan input:checked');
  const updateCount = () => {
    const n = picks().length;
    $$('.sel-n').forEach((el) => { el.textContent = n ? n + (n === 1 ? ' option added to your consultation' : ' options added to your consultation') : 'Select options to add to your consultation'; });
  };
  $$('.plan input').forEach((i) => i.addEventListener('change', updateCount));
  $$('[data-book-tab]').forEach((b) => b.addEventListener('click', () => {
    const p = picks();
    const cats = [...new Set([b.closest('.pan').dataset.cat, ...p.map((i) => i.dataset.cat)])];
    prefill(cats, p.map((i) => i.dataset.label + ' (' + i.dataset.range + ')'), 'Selected options:');
  }));
  document.addEventListener('aloha:picked', (e) => {
    const box = document.querySelector('.plan input[data-id="' + e.detail.id + '"]');
    if (!box) return;
    box.checked = true;
    const idx = pans.indexOf(box.closest('.pan'));
    if (idx > -1) show(idx);
    updateCount();
    $('#services').scrollIntoView();
  });

  // Notes pop-up (fine print).
  const info = $('#info');
  $$('[data-note]').forEach((b) => b.addEventListener('click', () => {
    $('#info-title').textContent = b.dataset.title || 'Details';
    $('#info-body').replaceChildren($('#note-' + b.dataset.note).content.cloneNode(true));
    info.showModal();
  }));
  $$('.dlg').forEach((d) => { $('.dlg-x', d).addEventListener('click', () => d.close()); d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); });

  // Form submit: at least one service, inline messages, no reload.
  const button = $('button[type="submit"]', form);
  const fail = (text) => {
    status.className = 'err';
    status.textContent = '';
    status.append(text ? text + ' ' : '', 'Email ');
    const a = document.createElement('a');
    a.href = 'mailto:' + FALLBACK_EMAIL;
    a.textContent = FALLBACK_EMAIL;
    status.append(a, ' instead.');
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!$$('input[name="service"]:checked', form).length) {
      status.className = 'err';
      status.textContent = 'Choose at least one service.';
      $('input[name="service"]', form).focus();
      return;
    }
    button.disabled = true;
    status.className = '';
    status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (res.ok) {
        form.reset();
        updateCount();
        $$('.plan input').forEach((i) => { i.checked = false; });
        status.className = 'ok';
        status.textContent = 'Thanks, your request was sent. A reply will arrive by email.';
      } else {
        let msg = 'The form didn’t send.';
        try { const j = await res.json(); if (j.errors && j.errors[0] && j.errors[0].message) msg = j.errors[0].message + '.'; } catch (_) { /* keep generic */ }
        fail(msg);
      }
    } catch (_) {
      fail('The form didn’t send.');
    }
    button.disabled = false;
  });
})();
