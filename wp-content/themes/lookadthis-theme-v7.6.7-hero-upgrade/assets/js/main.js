
(function(w,d){
  function qs(sel,ctx){return (ctx||d).querySelector(sel);}
  function qsa(sel,ctx){return Array.prototype.slice.call((ctx||d).querySelectorAll(sel));}

  function fmtCurrency(amount, cur){
    var loc = (w.LAT && LAT.locale) ? LAT.locale : (navigator.language || 'en-US');
    try{
      var fmt = new Intl.NumberFormat(loc, { style:'currency', currency: cur, maximumFractionDigits: (cur==='PLN'?0:2) });
      return fmt.format(amount);
    }catch(e){
      // Fallback
      if(cur==='EUR'){ return amount.toFixed(2) + ' €'; }
      return Math.round(amount).toLocaleString(loc) + ' PLN';
    }
  }

  // Smooth anchors
  qsa('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href').slice(1);
      var el = d.getElementById(id);
      if(el){
        e.preventDefault();
        w.scrollTo({top: el.getBoundingClientRect().top + w.pageYOffset - 70, behavior:'smooth'});
      }
    });
  });

  // Pricing calculator
  
  // Pricing calculator
  function compute(){
    var fmt = qs('#calc-format') ? qs('#calc-format').value : 'half';
    var days = qs('#calc-days') ? parseInt(qs('#calc-days').value,10) : 3;
    var cur = qs('#calc-cur') ? qs('#calc-cur').value : 'PLN';
    var rate = (LAT && LAT.rates && LAT.rates[fmt]) ? LAT.rates[fmt] : 0;
    var discount = 1;
    if(days===7) discount = 0.8;
    if(days===15 || days===22) discount = 0.7;
    if(days===30) discount = 0.65;
    var total = rate * days * discount;
    var primary = fmtCurrency(total, cur);
    var secondary = (cur==='PLN' && LAT && LAT.eurRate) ? fmtCurrency(total / LAT.eurRate, 'EUR')
                   : (cur==='EUR' && LAT && LAT.eurRate) ? fmtCurrency(total * LAT.eurRate, 'PLN') : '';
    var out = primary + (secondary ? '  •  ' + secondary : '');
    if(qs('#calc-out')) qs('#calc-out').textContent = out;

    // Show formula meta like "1,000 PLN × 7 × 0.8"
    var parts = [ rate.toLocaleString('en-US') + ' PLN', '× ' + days ];
    if(days===7) parts.push('× 0.8');
    if(days===15 || days===22) parts.push('× 0.7');
    if(days===30) parts.push('× 0.65');
    var meta = parts.join(' ');
    var metaEl = qs('#calc-meta'); if(metaEl){ metaEl.textContent = meta; }

    // Sync CTA labels
    var dval = days || 3;
    var inlineDays = qs('#calc-days-out'); if(inlineDays){ inlineDays.textContent = dval; }
    var stickyDays = qs('#calc-days-out-sticky'); if(stickyDays){ stickyDays.textContent = dval; }
    var sticky = qs('#sticky-cta'); if(sticky){ sticky.innerHTML = 'Book <span id="calc-days-out-sticky">'+dval+'</span> Days'; }
  }

  ['calc-format','calc-days','calc-cur'].forEach(function(id){
    var el = qs('#'+id); if(el) el.addEventListener('change', compute);
  });
  compute();

    var daysSel = qs('#calc-days');
    if(daysSel){
      var updateDays = function(){
        var dval = parseInt(daysSel.value,10) || 3;
        var slot = qs('#calc-days-out'); if(slot){ slot.textContent = dval; }
        var stickySlot = qs('#calc-days-out-sticky'); if(stickySlot){ stickySlot.textContent = dval; }
        var ctaSticky = qs('#sticky-cta'); if(ctaSticky){ ctaSticky.innerHTML = 'Book <span id="calc-days-out-sticky">'+dval+'</span> Days'; }
      };
      daysSel.addEventListener('change', updateDays);
      updateDays();
    }



  // Cookie consent + Analytics/Pixel
  function injectGA(id){
    if(!id) return;
    if(qs('#lat-ga')) return;
    var s1 = d.createElement('script'); s1.async = true; s1.src = 'https://www.googletagmanager.com/gtag/js?id='+id; s1.id='lat-ga';
    d.head.appendChild(s1);
    var s2 = d.createElement('script');
    s2.innerHTML = "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config','"+id+"');";
    d.head.appendChild(s2);
  }
  function injectPixel(id){
    if(!id) return;
    if(qs('#lat-pixel')) return;
    var s = d.createElement('script'); s.id='lat-pixel';
    s.innerHTML = "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)}; if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]; t=b.createElement(e);t.async=!0;t.src=v; s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init','"+id+"'); fbq('track','PageView');";
    d.head.appendChild(s);
  }
  function showCookie(){
    if(!LAT || !LAT.cookie) return;
    var key='lat_cookie_ok';
    try{
      if(localStorage.getItem(key)==='1'){ injectGA(LAT.ga); injectPixel(LAT.pixel); return; }
    }catch(e){}
    var banner = qs('.cookie-banner'); if(!banner) return;
    banner.hidden = false;
    qs('#lat-cookie-accept').addEventListener('click', function(){
      try{ localStorage.setItem(key,'1'); }catch(e){}
      banner.remove();
      injectGA(LAT.ga); injectPixel(LAT.pixel);
    });
    qs('#lat-cookie-decline').addEventListener('click', function(){ banner.remove(); });
  }
  showCookie();

})(window, document);


// ==== Enhancements (non-destructive) ====
(function(w,d){
  // sticky header toggler
  var header = d.querySelector('.site-header');
  if(header){
    w.addEventListener('scroll', function(){
      if(w.scrollY > 60){ header.classList.add('is-scrolled'); }
      else { header.classList.remove('is-scrolled'); }
    });
  }

  // safe smooth-scroll for same-page anchors
  d.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var href = a.getAttribute('href');
      if(!href || href === '#') return;
      var target = d.querySelector(href);
      if(!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + w.pageYOffset - 80;
      w.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

})(window, document);


// === Enhancements v2 ===
(function(w,d){
  var header = d.querySelector('.site-header');
  if(header){
    w.addEventListener('scroll', function(){
      if(w.scrollY > 60){ header.classList.add('is-scrolled'); }
      else { header.classList.remove('is-scrolled'); }
    });
  }

  // Mobile menu
  var nav = d.getElementById('primary-nav') || d.querySelector('.nav');
  var btn = d.querySelector('.menu-toggle');
  if(nav && btn){
    btn.addEventListener('click', function(){
      
      var open = nav.classList.toggle('is-open');
      btn.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Reveal on scroll
  // Include .kicker (highlight sentence) in reveal set for stronger hierarchy
  var candidates = Array.prototype.slice.call(d.querySelectorAll('.section .card, .section .kpi, .section .grid > *, .section .kicker'));
  if('IntersectionObserver' in w){
    candidates.forEach(function(el){ el.classList.add('reveal'); });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    candidates.forEach(function(el){ io.observe(el); });
  }

})(window, document);


// v7.1: calculator UI rendering
(function(w,d){
  function renderCalc(){
    var outEl = d.querySelector('#calc-out');
    var fmtEl = d.querySelector('#calc-format');
    var daysEl = d.querySelector('#calc-days');
    var curEl = d.querySelector('#calc-cur');
    if(!outEl || !fmtEl || !daysEl || !curEl) return;
    var fmt = fmtEl.value;
    var days = parseInt(daysEl.value,10) || 3;
    var cur = curEl.value;
    var rate = (w.LAT && w.LAT.rates && w.LAT.rates[fmt]) ? w.LAT.rates[fmt] : 0;
    var discount = (days===7) ? 0.8 : ((days===15 || days===22) ? 0.7 : (days===30 ? 0.65 : 1));
    var total = rate * days * discount;
    var text = total.toLocaleString('en-US', {maximumFractionDigits:0}) + ' PLN';
    if(cur==='EUR' && w.LAT && w.LAT.eurRate){
      var eur = total / w.LAT.eurRate;
      text += '  •  ' + eur.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' €';
    }
    outEl.textContent = text;
    var daysOut = d.querySelector('#calc-days-out'); if(daysOut) daysOut.textContent = days;
  }
  d.addEventListener('change', function(e){
    if(e.target && (e.target.id==='calc-format' || e.target.id==='calc-days' || e.target.id==='calc-cur')) renderCalc();
  });
  if(d.readyState !== 'loading') renderCalc();
  else d.addEventListener('DOMContentLoaded', renderCalc);
  setTimeout(renderCalc, 250);
})(window, document);


// Enhance compare table: convert leading ✓ × ~ to colored chips
(function(w,d){
  var tbl = d.querySelector('.table-compare');
  if(!tbl) return;
  Array.prototype.forEach.call(tbl.querySelectorAll('tbody td'), function(td){
    var t = td.textContent.trim();
    var chipClass = null, symbol = null;
    if(/^✓/.test(t)){ chipClass='chip-ok'; symbol='✓'; }
    else if(/^×/.test(t)){ chipClass='chip-bad'; symbol='×'; }
    else if(/^[~≈]/.test(t)){ chipClass='chip-warn'; symbol='~'; }
    if(chipClass){
      var span = d.createElement('span'); span.className = 'chip ' + chipClass; span.textContent = symbol;
      td.textContent = t.replace(/^([✓×~≈])\s*/, '');
      td.insertBefore(span, td.firstChild);
    }
  });
})(window, document);


  // ===== Compare table UX =====
  (function(){
    var tables = qsa('.table-compare');
    tables.forEach(function(t){
      var ths = t.querySelectorAll('thead th');
      var n = ths.length;
      // add data-label for mobile and classify cells
      t.querySelectorAll('tbody tr').forEach(function(tr){
        qsa('td', tr).forEach(function(td, i){
          var label = (ths[i] && ths[i].textContent.trim()) || '';
          td.setAttribute('data-label', label);
          var txt = (td.textContent || '').trim();
          if(txt.startsWith('✓')) td.classList.add('ok');
          else if(txt.startsWith('×') || txt.startsWith('x')) td.classList.add('bad');
          else if(txt.startsWith('~')) td.classList.add('warn');
        });
      });
      // column hover highlight
      qsa('td,th', t).forEach(function(cell){
        cell.addEventListener('mouseenter', function(){
          var idx = Array.prototype.indexOf.call(cell.parentNode.children, cell);
          t.setAttribute('data-col-hover', idx);
        });
        cell.addEventListener('mouseleave', function(){
          t.removeAttribute('data-col-hover');
        });
      });
    });
  })();



// Open thank-you modal if present
(function(d){
  d.addEventListener('lat:contact:success', function(){
    if(window.latShowThankYou) window.latShowThankYou();
  });
})(document);
