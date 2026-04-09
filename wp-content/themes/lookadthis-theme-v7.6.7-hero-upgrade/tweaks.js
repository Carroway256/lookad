
// v1.0.2 — robust targeting for Contact page and forms
(function(){
  function isContactPage(){
    const body = document.body;
    const cls = body.className.toLowerCase();
    // Common WordPress body classes will include page-contact or page-id-xx
    // Also fallback to title text
    if (/\bpage-contact\b/.test(cls) || /\bkontakt\b/.test(cls)) return true;
    const h1 = document.querySelector('h1, .page-title, .entry-title');
    const t = h1 ? (h1.textContent||'').trim().toLowerCase() : '';
    return t.includes('contact') || t.includes('kontakt') || t.includes('iletişim');
  }

  function closest(el, sel){
    while (el && el.nodeType===1){
      if (el.matches(sel)) return el;
      el = el.parentElement;
    }
    return null;
  }

  function findMainFormCard(){
    // Strategy: find the form with the most inputs/textarea on the page,
    // then climb to its nearest .card or section container
    const forms = Array.from(document.querySelectorAll('form'));
    let best = null, bestScore = -1;
    forms.forEach(f=>{
      const inputs = f.querySelectorAll('input, textarea, select');
      if (inputs.length > bestScore){
        best = f; bestScore = inputs.length;
      }
    });
    if (!best) return null;
    return closest(best, '.card, section, .section, .wp-block-group, .container, .box, .panel') || best.parentElement;
  }

  function removeDownloadCard(){
    // Look for headings likely indicating the QR/app block OR images that look like QR (square, 1:1)
    const heads = Array.from(document.querySelectorAll('h2,h3,h4'));
    heads.forEach(h=>{
      const txt = (h.textContent||'').toLowerCase();
      if (txt.includes('download our app') || txt.includes('pobierz') || txt.includes('qr')){
        const card = closest(h, '.card, section, .section, .wp-block-group, .container, .box, .panel');
        if (card) card.classList.add('latx-remove');
      }
    });

    // Extra: if there is a sibling card after the main form card and it contains a <img> with width≈height, hide it.
    const main = document.querySelector('.latx-form-card');
    if (main && main.parentElement){
      const siblings = Array.from(main.parentElement.children);
      siblings.forEach(el=>{
        if (el===main || el.classList.contains('latx-form-card')) return;
        const img = el.querySelector('img');
        if (img && img.naturalWidth && img.naturalHeight){
          const ratio = img.naturalWidth / img.naturalHeight;
          if (ratio > 0.9 && ratio < 1.1) el.classList.add('latx-remove');
        } else {
          // If text contains 'QR' anywhere
          const txt = (el.textContent||'').toLowerCase();
          if (txt.includes(' qr')) el.classList.add('latx-remove');
        }
      });
    }
  }

  function fixConsent(){
    // Wrap lone checkbox+text into a flex row
    const forms = document.querySelectorAll('form');
    forms.forEach(f=>{
      const checks = f.querySelectorAll('input[type="checkbox"]');
      checks.forEach(ch=>{
        const parent = ch.parentElement;
        if (parent && !parent.classList.contains('latx-consent-row')){
          parent.classList.add('latx-consent-row');
        }
      });
    });
  }

  function run(){
    if (!isContactPage()) return;

    const card = findMainFormCard();
    if (card){ card.classList.add('latx-form-card'); }

    removeDownloadCard();
    fixConsent();
  }

  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }

  // Also attempt after fonts/images settle (for QR size detection)
  window.addEventListener('load', run);
})();
