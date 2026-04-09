
// LAT v7.6 Upgrades
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    // 1) Force lazy loading where missing
    document.querySelectorAll('img:not([loading])').forEach(function(img){
      img.setAttribute('loading','lazy');
    });
    // 2) FAQ accordion (expects .faq .faq-item with .faq-q and .faq-a)
    document.querySelectorAll('.faq .faq-item .faq-q').forEach(function(q){
      q.addEventListener('click', function(){
        var item = q.closest('.faq-item');
        if(!item) return;
        item.classList.toggle('open');
      });
    });
    // 3) Contact form guard (expects #lat-contact)
    var form = document.getElementById('lat-contact');
    if(form){
      var submitting = false;
      var msgEl = document.createElement('div');
      form.appendChild(msgEl);
      form.addEventListener('submit', function(ev){
        // basic honeypot
        var hp = form.querySelector('input.hp');
        if(hp && hp.value.trim() !== ''){
          ev.preventDefault();
          return false;
        }
        // basic validation
        var name = form.querySelector('[name=name]');
        var email = form.querySelector('[name=email]');
        var ok = true;
        msgEl.className='';
        msgEl.textContent='';
        if(!name || !name.value.trim()){ ok=false; }
        if(!email || !/^\S+@\S+\.\S+$/.test(email.value)){ ok=false; }
        if(!ok){
          ev.preventDefault();
          msgEl.className='error';
          msgEl.textContent='Please fill name and a valid email.';
          return false;
        }
        if(submitting){
          ev.preventDefault();
          return false;
        }
        submitting = true;
        // Let native/CF7 handling proceed; display optimistic message
        setTimeout(function(){
          submitting = false;
        }, 2000);
      });
      document.addEventListener('wpcf7mailsent', function(){
        var msg = document.createElement('div');
        msg.className='success';
        msg.textContent='Thanks! We will get back to you shortly.';
        form.appendChild(msg);
      });
      document.addEventListener('wpcf7invalid', function(){
        var msg = document.createElement('div');
        msg.className='error';
        msg.textContent='Please check the required fields.';
        form.appendChild(msg);
      });
    }

    // 4) Hero word rotator (expects .rotator[data-words])
    (function(){
      var el = document.querySelector('.rotator[data-words]');
      if(!el) return;
      var words = (el.getAttribute('data-words')||'')
        .split(',')
        .map(function(s){ return (s||'').trim(); })
        .filter(Boolean);
      if(!words.length) return;

      var i = 0;
      window.setInterval(function(){
        i = (i + 1) % words.length;
        el.classList.remove('swap');
        // force reflow for animation restart
        void el.offsetWidth;
        el.textContent = words[i];
        el.classList.add('swap');
      }, 1600);
    })();
  });
})();


// === LATX • Analytics toggle refine (no info button) ===
document.addEventListener('DOMContentLoaded', function(){
  var sec = document.getElementById('latx-analytics-pro'); if(!sec) return;
  var seg = sec.querySelector('[data-seg]'); if(!seg) return;
  var ind = seg.querySelector('.seg-ind'); var tabs = Array.from(seg.querySelectorAll('.latx-tab'));
  function moveInd(btn){
    if(!btn||!ind) return;
    var rA = btn.getBoundingClientRect(), rS = seg.getBoundingClientRect();
    ind.style.width = rA.width + 'px';
    ind.style.transform = 'translateX(' + (rA.left - rS.left) + 'px)';
  }
  var active = seg.querySelector('.latx-tab.is-active') || tabs[0];
  setTimeout(function(){ moveInd(active); }, 40);
  tabs.forEach(function(b){ b.addEventListener('click', function(){ moveInd(b); }); });
});


// LATX v8: Header shadow & simple scrollspy
(function(){
  var header = document.querySelector('.site-header');
  function onScroll(){ if(header){ if(window.scrollY>12) header.classList.add('is-scrolled'); else header.classList.remove('is-scrolled'); } }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var links = document.querySelectorAll('a[href^="#"]');
  var ids = Array.from(links).map(function(a){ try{ return document.querySelector(a.getAttribute('href')); }catch(e){ return null; } }).filter(Boolean);
  if('IntersectionObserver' in window){
    var spy = new IntersectionObserver(function(ents){
      ents.forEach(function(ent){
        if(ent.isIntersecting){
          links.forEach(function(l){ l.classList.toggle('is-active', l.getAttribute('href') === '#'+ent.target.id); });
        }
      });
    }, {rootMargin:'-40% 0px -55% 0px', threshold:0.01});
    ids.forEach(function(el){ spy.observe(el); });
  }
})();
