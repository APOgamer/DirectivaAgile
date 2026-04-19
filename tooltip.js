/**
 * Rich tooltip system — SPP Slides
 * Replaces CSS ::after tooltips with a JS-driven floating widget
 * that supports HTML content, titles, and smart positioning.
 */
(function () {
  const tip = document.createElement('div');
  tip.id = 'rich-tip';
  tip.style.cssText = `
    position: fixed;
    z-index: 9999;
    pointer-events: none;
    opacity: 0;
    transition: opacity .18s ease, transform .18s ease;
    transform: translateY(6px);
    max-width: 300px;
    background: #1a1a1a;
    border-left: 3px solid #A51C30;
    padding: 0;
    box-shadow: 0 8px 32px rgba(0,0,0,.45);
    font-family: 'EB Garamond', Georgia, serif;
  `;
  document.body.appendChild(tip);

  let hideTimer;

  function show(el, e) {
    clearTimeout(hideTimer);
    const title = el.dataset.tipTitle || '';
    const body  = el.dataset.tipBody  || el.dataset.tooltip || '';
    const tag   = el.dataset.tipTag   || '';
    if (!body && !title) return;

    let html = '';
    if (tag)   html += `<div style="font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#c8a96e;font-family:'Libre Baskerville',serif;padding:10px 14px 0;">${tag}</div>`;
    if (title) html += `<div style="font-family:'Libre Baskerville',serif;font-size:14px;font-weight:700;color:#fff;padding:${tag?'6px':'10px'} 14px ${body?'4px':'10px'};">${title}</div>`;
    if (body)  html += `<div style="font-size:13px;color:#ccc;line-height:1.6;padding:${title?'0':'10px'} 14px 12px;">${body}</div>`;

    tip.innerHTML = html;
    tip.style.opacity = '0';
    tip.style.display = 'block';
    position(e);
    requestAnimationFrame(() => {
      tip.style.opacity = '1';
      tip.style.transform = 'translateY(0)';
    });
  }

  function position(e) {
    const pad = 14;
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    let x = e.clientX + 16;
    let y = e.clientY - th / 2;
    if (x + tw > window.innerWidth - pad)  x = e.clientX - tw - 16;
    if (y < pad)                            y = pad;
    if (y + th > window.innerHeight - pad) y = window.innerHeight - th - pad;
    tip.style.left = x + 'px';
    tip.style.top  = y + 'px';
  }

  function hide() {
    hideTimer = setTimeout(() => {
      tip.style.opacity = '0';
      tip.style.transform = 'translateY(6px)';
    }, 80);
  }

  document.addEventListener('mouseover', e => {
    const el = e.target.closest('[data-tip-body],[data-tooltip],[data-tip-title]');
    if (el) show(el, e);
  });
  document.addEventListener('mousemove', e => {
    const el = e.target.closest('[data-tip-body],[data-tooltip],[data-tip-title]');
    if (el && tip.style.opacity === '1') position(e);
  });
  document.addEventListener('mouseout', e => {
    const el = e.target.closest('[data-tip-body],[data-tooltip],[data-tip-title]');
    if (el) hide();
  });

  // Close modal on overlay click
  document.addEventListener('click', e => {
    if (e.target.classList.contains('modal-overlay')) {
      e.target.classList.remove('open');
    }
  });

  // Close modal on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    }
  });
})();
