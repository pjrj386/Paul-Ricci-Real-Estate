'use strict';
(() => {
  const subscribed = 'brief.subscribed';
  const dismissed = 'brief.dismissedUntil';
  const elapsed = 'brief.activeMs';
  const shown = 'brief.shown';
  const month = 30 * 24 * 60 * 60 * 1000;

  // Never store the subscriber's name or email in the browser.
  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
  }

  function bindSignup(panel) {
    const form = panel.querySelector('#brief-form');
    const button = form.querySelector('button');
    const status = panel.querySelector('.brief-status');
    button.disabled = false;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (button.disabled) return;
      const body = JSON.stringify(Object.fromEntries(new FormData(form)));
      button.disabled = true;
      button.textContent = 'Signing up…';
      status.textContent = '';
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000);
      try {
        const response = await fetch(form.action, {
          method: 'POST', headers: {'Content-Type': 'application/json'},
          body, signal: controller.signal, redirect: 'error', mode: 'same-origin'
        });
        if (response.ok && (await response.json()).ok === true) {
          remember(subscribed, '1');
          form.reset();
          form.hidden = true;
          status.textContent = 'Thank you! Your signup for The Coastal Brief was sent.';
        } else if (response.status === 400) {
          status.textContent = 'Please check your email address and remove any unusual characters from your name.';
        } else if (response.status === 429) {
          status.textContent = 'Too many attempts. Please wait a few minutes before trying again.';
        } else {
          status.textContent = 'Signup is temporarily unavailable. Please try again later.';
        }
      } catch {
        status.textContent = 'We couldn’t confirm your signup. Please check your connection and try again.';
      } finally {
        clearTimeout(timeout);
        if (!form.hidden) {
          button.disabled = false;
          button.textContent = 'Sign Me Up';
        }
        if (panel.isConnected) status.focus();
      }
    });
  }

  const landing = document.querySelector('.brief-page .brief-panel');
  if (landing) {
    bindSignup(landing);
    return;
  }

  function suppressed() {
    try {
      return sessionStorage.getItem(shown) || localStorage.getItem(subscribed) ||
        Number(localStorage.getItem(dismissed)) > Date.now() ||
        document.cookie.split('; ').includes('briefShown=1');
    } catch {
      // When preferences cannot be read, leave the permanent link available.
      return true;
    }
  }

  if (!window.HTMLDialogElement || suppressed()) return;
  let activeMs = Number(sessionStorage.getItem(elapsed)) || 0;
  let started = null;
  let timer;
  let stopped = false;
  let loading = false;
  let panel;

  function pause() {
    clearTimeout(timer);
    if (started === null) return;
    activeMs += performance.now() - started;
    started = null;
    try { sessionStorage.setItem(elapsed, String(activeMs)); } catch { stopped = true; }
  }

  function stop() {
    pause();
    stopped = true;
  }

  function busy() {
    return document.hidden || !document.hasFocus() || document.fullscreenElement ||
      document.querySelector('dialog[open], [aria-modal="true"], nav.open, #mic.on') ||
      document.activeElement?.closest('form,input,select,textarea,[contenteditable],iframe,video');
  }

  // Reuse the public, static landing markup. Recheck focus after the network round trip.
  async function tick() {
    pause();
    if (stopped || loading || suppressed() || document.hidden || !document.hasFocus()) return;
    if (busy()) {
      timer = setTimeout(tick, 500);
      return;
    }
    if (activeMs < 8000) {
      started = performance.now();
      timer = setTimeout(tick, 8000 - activeMs);
      return;
    }
    if (!panel) {
      loading = true;
      try {
        const response = await fetch('/coastal-brief.html', {mode: 'same-origin'});
        if (!response.ok) return;
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        panel = page.querySelector('.brief-page .brief-panel');
        if (!panel) return;
      } catch { return; }
      finally { loading = false; }
      return tick();
    }
    stop();
    const dialog = document.createElement('dialog');
    dialog.className = 'brief-modal';
    dialog.setAttribute('aria-labelledby', 'brief-title');
    dialog.setAttribute('aria-describedby', 'brief-description');
    dialog.innerHTML = '<button type="button" class="round brief-close" autofocus aria-label="Close newsletter signup"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg></button>';
    const title = panel.querySelector('h1');
    const heading = document.createElement('h2');
    heading.id = title.id;
    heading.append(...title.childNodes);
    title.replaceWith(heading);
    bindSignup(panel);
    dialog.append(panel);
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
    dialog.addEventListener('close', () => {
      if (!panel.querySelector('form').hidden) remember(dismissed, String(Date.now() + month));
      dialog.remove();
    });
    document.body.append(dialog);
    dialog.showModal();
    try {
      sessionStorage.setItem(shown, '1');
      document.cookie = 'briefShown=1; Path=/; SameSite=Lax';
    } catch { /* This document is already marked as stopped. */ }
  }

  // Give an existing interaction priority, even between two fields.
  document.addEventListener('input', event => {
    if (event.target.closest('form, input, select, textarea, [contenteditable]')) stop();
  });
  document.addEventListener('focusin', tick);
  document.addEventListener('focusout', () => setTimeout(tick, 0));
  document.addEventListener('visibilitychange', tick);
  window.addEventListener('blur', pause);
  window.addEventListener('focus', tick);
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', tick);
  tick();
})();
