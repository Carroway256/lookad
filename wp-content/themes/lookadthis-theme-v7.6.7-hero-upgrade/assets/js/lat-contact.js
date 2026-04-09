
(function(w,d){
  function qs(sel, ctx){ return (ctx||d).querySelector(sel); }
  function qsa(sel, ctx){ return Array.prototype.slice.call((ctx||d).querySelectorAll(sel)); }

  function getLang(){
    try {
      var ls = (w.localStorage && w.localStorage.getItem('lat_lang'));
      if(ls && typeof ls === 'string'){
        ls = ls.toLowerCase();
        if(ls.indexOf('pl') === 0) return 'pl';
      }
    } catch(e){}
    var htmlLang = (d.documentElement && (d.documentElement.getAttribute('lang') || d.documentElement.lang) || 'en').toLowerCase();
    return htmlLang.indexOf('pl') === 0 ? 'pl' : 'en';
  }

  function setModalCopy(lang){
    var modal = qs('#lat-thanks-modal');
    if(!modal) return;
    var title = qs('#lat-thanks-title', modal) || qs('.lat-modal__title', modal);
    var text = qs('.lat-modal__text', modal);
    var btn = qs('[data-lat-modal-close].lat-btn', modal) || qs('.lat-modal__actions button', modal);

    if(lang === 'pl'){
      if(title) title.textContent = 'DZIĘKUJEMY!';
      if(text)  text.textContent  = 'Otrzymaliśmy Twoje zgłoszenie. Odezwiemy się najszybciej jak to możliwe — zwykle tego samego dnia.';
      if(btn)   btn.textContent   = 'Kontynuuj';
    } else {
      if(title) title.textContent = 'THANK YOU!';
      if(text)  text.textContent  = "We received your request. We'll reply as soon as possible — typically the same day.";
      if(btn)   btn.textContent   = 'Continue';
    }
  }

  function openModal(){
    var m = qs('#lat-thanks-modal');
    if(!m) return;
    setModalCopy(getLang());
    m.removeAttribute('hidden');
    m.style.display = 'flex';
    d.body.classList.add('lat-modal-open');
  }
  function closeModal(){
    var m = qs('#lat-thanks-modal');
    if(!m) return;
    m.setAttribute('hidden','hidden');
    m.style.display = 'none';
    d.body.classList.remove('lat-modal-open');
  }

  function bindModal(){
    // close on X, Continue, backdrop click
    d.addEventListener('click', function(e){
      var t = e.target;
      if(!t) return;
      if(t.closest && t.closest('[data-lat-modal-close]')){ e.preventDefault(); closeModal(); return; }
      var modal = qs('#lat-thanks-modal');
      if(modal && t === modal){ closeModal(); }
    }, true);
    d.addEventListener('keydown', function(e){
      if(e.key === 'Escape') closeModal();
    });
    // ensure hidden on load
    closeModal();
  }

  function bindForm(){
    var form = qs('#lat-contact');
    if(!form) return;

    form.addEventListener('submit', function(e){
      e.preventDefault();

      var note = qs('#lat-contact-note');
      if(note){ note.textContent=''; note.style.color=''; }

      var fd = new FormData(form);
      fd.append('action','lat_contact');

      var ajaxUrl = (w.LAT && w.LAT.ajax) ? String(w.LAT.ajax).trim() : '';
      if(!ajaxUrl && w.LAT_UX && w.LAT_UX.ajaxurl) ajaxUrl = String(w.LAT_UX.ajaxurl).trim();
      var nonce = (w.LAT && w.LAT.nonce) ? w.LAT.nonce : '';
      if(nonce) fd.append('nonce', nonce);

      // basic required checks (UX only)
      var name = (fd.get('name')||'').toString().trim();
      var email = (fd.get('email')||'').toString().trim();
      var msg = (fd.get('message')||'').toString().trim();
      if(!name || !email || !msg){
        if(note){ note.textContent='Please fill in all required fields.'; note.style.color='#ff6b6b'; }
        return;
      }

      var btn = qs('button[type="submit"]', form);
      var old = btn ? btn.textContent : '';
      if(btn){ btn.disabled = true; btn.textContent = 'Sending...'; }

      function staticMailtoSubmit(){
        var to = 'hello@lookadthis.com';
        var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + msg;
        var href = 'mailto:' + to +
          '?subject=' + encodeURIComponent('Website inquiry') +
          '&body=' + encodeURIComponent(body);
        if(btn){ btn.disabled = false; btn.textContent = old; }
        if(note){ note.textContent = 'Opening your email app… If nothing opens, write to ' + to; note.style.color = '#39ffb6'; }
        form.reset();
        try{ w.location.href = href; }catch(e){}
        openModal();
      }

      if(!ajaxUrl || ajaxUrl.indexOf('admin-ajax') !== -1){
        staticMailtoSubmit();
        return;
      }

      fetch(ajaxUrl, { method:'POST', body: fd, credentials:'same-origin' })
        .then(function(r){ return r.json().catch(function(){ return null; }); })
        .then(function(res){
          if(btn){ btn.disabled=false; btn.textContent=old; }
          if(res && res.success){
            form.reset();
            openModal();
          } else {
            var msg = (res && res.data && res.data.message) ? res.data.message : 'Error';
            if(note){ note.textContent = msg; note.style.color='#ff6b6b'; }
          }
        })
        .catch(function(){
          if(btn){ btn.disabled=false; btn.textContent=old; }
          if(note){ note.textContent='Error'; note.style.color='#ff6b6b'; }
        });
    });
  }

  d.addEventListener('DOMContentLoaded', function(){
    bindModal();
    bindForm();
  });
})(window, document);
