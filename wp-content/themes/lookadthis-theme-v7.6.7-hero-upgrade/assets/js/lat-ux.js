
/*! Look AD This — UX/UI Fix Pack v1.6.1 */
(function(w,d,$){
  var qs = function(s,ctx){ return (ctx||d).querySelector(s); };
  var qsa = function(s,ctx){ return Array.prototype.slice.call((ctx||d).querySelectorAll(s)); };

  function replaceMojibake(){
    var map = {
      'â€‘':'‑','â€”':'—','â€“':'–','â€ž':'„','â€ś':'“','â€ť':'”','â€˜':'‘','â€™':'’','â€¦':'…',
      'Å‚':'ł','Å„':'ń','Å›':'ś','Å¼':'ż','Åº':'ź','Ä…':'ą','Ä‡':'ć','Ä™':'ę','Ã³':'ó','Ã„':'Ä','Ã—':'×','Ã±':'ñ'
    };
    function fixTextNode(node){
      var t = node.nodeValue, changed = false;
      for(var k in map){ if(t.indexOf(k)!==-1){ t=t.split(k).join(map[k]); changed=true; } }
      if(changed) node.nodeValue = t;
    }
    function walk(node){
      if(node.nodeType===3){ fixTextNode(node); return; }
      var c=node.firstChild; while(c){ var n=c.nextSibling; walk(c); c=n; }
    }
    walk(d.body);
  }

  // Language
var I18N = {
  en: {
    '#hero h1': 'Unskippable Ads. Unmissable Results.',
    '#hero .lead': 'Mobile out-of-home that performs like a growth channel — custom 3D creative, conversion-grade marketing, and daily, transparent reporting.',
    'a[href="#pricing"]': 'Start a Campaign',
    'a[href="#how-it-works"]': 'See How It Works',
    '#hero .proof-badges li:nth-child(1)': 'Daily PoP',
    '#hero .proof-badges li:nth-child(2)': 'Tracked QR/Calls',
    '#hero .proof-badges li:nth-child(3)': '3-Day Pilot Available',

    'nav a[href*="#who-we-are"]': 'Who We Are',
    'nav a[href*="#portfolio"]': 'Portfolio',
    'nav a[href*="#pricing"]': 'Pricing',
    'nav a[href*="#services"], nav a[href*="#what-we-can-do"], nav a[href*="#marketing"]': 'Services',
    'nav a[href*="#faq"]': 'FAQ',
    'nav a[href*="#cta"], nav a[href*="#contact"]': 'Contact',

    '#who-we-are h2': 'Who We Are',
    '#who-we-are .lad-card:nth-of-type(1) .lad-title': 'What makes us different',
    '#who-we-are .lad-card:nth-of-type(2) .lad-title': 'Formats we run',

    '#portfolio h2.center': 'Our Portfolio',
    '#portfolio .lead.center': 'A glimpse of campaigns we’ve run — food & beverage, automotive and sport.',

    '#why-partner h2': 'Why Brands Use Us to Drive Real‑World Demand',
    '#why-partner p.lead.center': 'Because attention alone doesn’t sell. Activation does.',
    '#lat-vs-others h2': 'The Look AD This Advantage',
    '#lat-vs-others h3.center.margin-top': 'How We Compare',
    '#lat-vs-others caption': 'How We Compare',
    '#lat-vs-others .small.muted': 'Best results come from pairing our mobile presence with smart retargeting — we set that up for you.',

    '#latx-analytics .latx-title': 'Basic Campaign Estimated Analytics',
    '#latx-analytics .latx-tab:nth-child(1)': 'Daily',
    '#latx-analytics .latx-tab:nth-child(2)': '3 Days',
    '#latx-analytics .latx-tab:nth-child(3)': '7 Days',
    '#latx-analytics .latx-tab:nth-child(4)': '30 Days',
    '#latx-analytics .latx-sub': 'Typical results for one trailer on a Wrocław route. Use the toggles to preview totals by campaign length.',
    '#latx-analytics .latx-legend': 'PoP Tracked • Route Optimized • City Center Eligible',
    '#latx-analytics .latx-foot': 'Estimates are daily for one trailer. Multiply by selected duration. Results vary by brand, season and route. We set up PoP (Proof of Play) & tracking.',

    '#how-it-works h2': 'Your Campaign in 4 Powerful Steps',
    '#howit-desc@html': 'We treat every campaign as a sales project — not a media placement. We start with a clear goal and offer, build a simple conversion funnel, and activate the campaign where people actually are. Mobility allows us to test locations, timing, and messaging during the campaign — not after it ends.<br><br>With tracked QR codes, calls, and daily reporting, you see exactly what works, where, and why. We optimize in real time and scale what delivers real leads and sales.',
    '#howit-inshort': 'In short: we don’t sell ad space — we build a mobile customer-acquisition channel that performs like an on-street sales team.',
    '#marketing h2': 'What’s Included in Marketing',
    '#marketing .lead': 'Every booking goes beyond visibility. We set up a mini sales engine for your brand.',

    '#pricing h2, #pricing .section-title': 'Pricing & Packages',
    '#addons h2': 'Activation Add-Ons',
    '#faq h2': 'FAQ',
    '#cta h2': 'Contact us',
    '#cta h3': 'Send us a message',

    '#lat-contact .lead': 'Tell us the offer. We’ll bring the audience — and the sales engine.',
    '#lat-contact button[type="submit"]': 'Send Request',
    '#lat-contact input[name="name"]@placeholder': 'Your name',
    '#lat-contact input[name="email"]@placeholder': 'Email',
    '#lat-contact textarea[name="message"]@placeholder': 'Tell us about your campaign',
    '.consent label[for="consent"]@html': 'I consent to be contacted about this request. See our <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>.',

    '.lat-calc .title': 'Instant Calculator',
    '.lat-calc label[for="lat-base"]': 'Base Day Rate (PLN)',
    '.lat-calc label[for="lat-days"]': 'Campaign Length',
    '#lat-disc-label': 'Estimated Discount',
    '#lat-total-label': 'Total:',
    '#lat-quote': 'Get Quote',
    '.lat-calc label[for="lat-format"]': 'Format',
    '.lat-calc label[for="lat-curr"]': 'Currency',
    '.lat-calc label[for="lat-days"]': 'Days'
  },
  pl: {
    '#hero h1': 'Nieskipowalne reklamy. Wyniki, których nie da się zignorować.',
    '#hero .lead': 'Mobilne kampanie outdoorowe, które działają jak sprzedawca na ulicy — customowe kreacje 3D, realne dane, codzienny raport i mierzalne konwersje.',
    'a[href="#pricing"]': 'Uruchom kampanię',
    'a[href="#how-it-works"]': 'Zobacz, jak to działa',
    '#hero .proof-badges li:nth-child(1)': 'Daily Proof of Presence (PoP)',
    '#hero .proof-badges li:nth-child(2)': 'Śledzone QR / połączenia',
    '#hero .proof-badges li:nth-child(3)': 'Dostępny 3‑dniowy pilot',

    'nav a[href*="#who-we-are"]': 'Kim jesteśmy',
    'nav a[href*="#portfolio"]': 'Portfolio',
    'nav a[href*="#pricing"]': 'Cennik',
    'nav a[href*="#services"], nav a[href*="#what-we-can-do"], nav a[href*="#marketing"]': 'Usługi',
    'nav a[href*="#faq"]': 'FAQ',
    'nav a[href*="#cta"], nav a[href*="#contact"]': 'Kontakt',

    '#who-we-are h2': 'Kim jesteśmy',
    /* Keep the first sentence highlighted (green) with the .kicker span. */
    '#who-we-are p.lead@html': '<span class="kicker reveal">Jesteśmy czymś więcej niż dostawcą mediów — jesteśmy Twoim zespołem sprzedaży na ulicy.</span> Łączymy kreatywne OOH z performance marketingiem, żebyś miał skany, zapisy i sprzedaż — nie tylko zasięg. Ty ustalasz cel; my ogarniamy ulicę: setup, bezpieczeństwo, aktywację i codzienną optymalizację. Leady wpadają przez QR i śledzone połączenia, z automatycznymi follow‑upami. To pop‑up store z silnikiem performance.',
    '#who-we-are .lad-card:nth-of-type(1) .lad-title': 'Co nas wyróżnia',
    '#who-we-are .lad-card:nth-of-type(2) .lad-title': 'Formaty kampanii',

    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(1) strong': 'Kreatywa nastawiona na sprzedaż:',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(1) span': 'mocne CTA, unikalny kod, QR + krótki link do czystej atrybucji.',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(2) strong': 'Wbudowany lejek:',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(2) span': 'one‑page landing (PL/EN) z UTM i Pixelem; WhatsApp/Telefon dla natychmiastowych zamówień.',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(3) strong': 'Hiperlokalne trasy:',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(3) span': 'harmonogramy oparte o realny ruch — galerie, mecze, koncerty, godziny szczytu.',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(4) strong': 'Aktywacja w terenie:',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(4) span': 'sampling, rezerwacje lub lead capture, gdy parkujemy w hotspotach.',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(5) strong': 'Raport dzienny:',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(5) span': 'skany QR, leady, połączenia + zdjęcia/wideo z trasy i PoP z timestampem.',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(6) strong': 'Mindset przychodowy:',
    '#who-we-are .lad-card:nth-of-type(1) .lad-item:nth-child(6) span': 'cotygodniowy call, żeby dopracować ofertę, timing i lokalizacje pod konwersję.',

    '#who-we-are .lad-card:nth-of-type(2) .lad-item:nth-child(1) strong': '0.5 Static:',
    '#who-we-are .lad-card:nth-of-type(2) .lad-item:nth-child(1) span': 'podział dnia, dwie marki, budżetowy zasięg.',
    '#who-we-are .lad-card:nth-of-type(2) .lad-item:nth-child(2) strong': 'Full Static:',
    '#who-we-are .lad-card:nth-of-type(2) .lad-item:nth-child(2) span': 'jedna marka cały dzień — maksymalny share of voice.',
    '#who-we-are .lad-card:nth-of-type(2) .lad-item:nth-child(3) strong': 'Event Anchor:',
    '#who-we-are .lad-card:nth-of-type(2) .lad-item:nth-child(3) span': 'stacjonarna obecność przy stadionach, targach, kampusach.',
    '#who-we-are .lad-card:nth-of-type(2) .lad-item:nth-child(4) strong': 'Custom 3D:',
    '#who-we-are .lad-card:nth-of-type(2) .lad-item:nth-child(4) span': 'konstrukcje 3D, które zatrzymują uwagę (bezpiecznie) i szybko się montują.',

    '#portfolio h2.center': 'Portfolio',
    '#portfolio .lead.center': 'Wybrane realizacje — gastronomia, automotive i sport.',
    '#portfolio .portfolio-grid .portfolio-card:nth-child(1) .caption': 'Well Fitness — Promocja wejściówki próbnej',
    '#portfolio .portfolio-grid .portfolio-card:nth-child(2) .caption': 'Papa Bar — Neonowy pop‑up nocny',
    '#portfolio .portfolio-grid .portfolio-card:nth-child(3) .caption': 'Audi — Salon na kołach',
    '#portfolio .portfolio-grid .portfolio-card:nth-child(4) .caption': 'Specialized — Premium showcase rowerowy',

    '#why-partner h2': 'Dlaczego marki wybierają nas, by generować realny popyt',
    '#why-partner p.lead.center': 'Bo sama uwaga nie sprzedaje. Aktywacja sprzedaje.',
    '#why-partner .grid .card:nth-child(1) h3': 'Uwaga, której nie przewiniesz',
    '#why-partner .grid .card:nth-child(1) p@html': '<strong>Na wysokości wzroku, w ruchu, niemożliwa do zignorowania.</strong> Twoja marka spotyka ludzi tam, gdzie podejmują decyzje.',
    '#why-partner .grid .card:nth-child(2) h3': 'Performance w standardzie',
    '#why-partner .grid .card:nth-child(2) p@html': '<strong>Bez zgadywania. Bez czarnej skrzynki.</strong> Oferty, landing page, tracking i raport dzienny są w pakiecie.',
    '#why-partner .grid .card:nth-child(3) h3': 'Hiperlokalne targetowanie',
    '#why-partner .grid .card:nth-child(3) p@html': '<strong>Nie kupujemy „obszarów”.</strong> Trasy oparte o realny ruch, eventy i momenty szczytu — każda godzina ma znaczenie.',
    '#why-partner .grid .card:nth-child(4) h3': 'Efektywność budżetu',
    '#why-partner .grid .card:nth-child(4) p@html': '<strong>Płacisz za realną uwagę.</strong> Nie za puste wyświetlenia — i wzmacniasz to, co już działa w digitalu.',
    '#why-partner .grid .card:nth-child(5) h3': 'Elastyczne formaty',
    '#why-partner .grid .card:nth-child(5) p@html': '<strong>Testuj mało, skaluj szybko.</strong> Miksuj formaty i trasy, gdy spływają dane.',
    '#why-partner .grid .card:nth-child(6) h3': 'Szybkie uruchomienie',
    '#why-partner .grid .card:nth-child(6) p@html': '<strong>Od briefu do startu w kilka dni.</strong> Pozwolenia, produkcja i aktywacja end‑to‑end.',
    '#why-partner .grid .card:nth-child(7) h3': 'Moc kreacji 3D',
    '#why-partner .grid .card:nth-child(7) p@html': '<strong>Zaprojektowane pod bezpieczeństwo i tempo.</strong> Kreacje, które zatrzymują ruch, telefony i rozmowy.',
    '#why-partner .grid .card:nth-child(8) h3': 'Lokalne know‑how',
    '#why-partner .grid .card:nth-child(8) p@html': '<strong>Wrocław‑first.</strong> Obsługa PL/EN i partnerstwa w terenie, które odblokowują lepsze trasy.',

    '#lat-vs-others h2': 'Przewaga Look AD This',
    '#lat-vs-others .grid.cols-3 .card:nth-child(1) h3': 'Nieskipowalna uwaga',
    '#lat-vs-others .grid.cols-3 .card:nth-child(1) p': 'Działamy tam, gdzie oczy już są — ulice, kolejki, eventy — z kreacją, której nie da się „przewinąć”.',
    '#lat-vs-others .grid.cols-3 .card:nth-child(2) h3': 'OOH + performance',
    '#lat-vs-others .grid.cols-3 .card:nth-child(2) p': 'Obecność w mieście + lejek digital. Dziennie mierzymy skany, leady i połączenia — nie tylko „impressions”.',
    '#lat-vs-others .grid.cols-3 .card:nth-child(3) h3': 'Kreatywa w ruchu',
    '#lat-vs-others .grid.cols-3 .card:nth-child(3) p': 'Custom 3D, pop‑upy i sampling zamieniają uwagę w realne działanie.',

    '#lat-vs-others h3.center.margin-top': 'Porównanie',
    '#lat-vs-others caption': 'Porównanie kanałów',
    '#lat-vs-others thead th:nth-child(3)': 'Billboardy statyczne',
    '#lat-vs-others thead th:nth-child(4)': 'Reklamy digital (Meta/Google/YT)',
    '#lat-vs-others thead th:nth-child(5)': 'TV/Radio',

    '#lat-vs-others tbody tr:nth-child(1) th': 'Jakość uwagi',
    '#lat-vs-others tbody tr:nth-child(2) th': 'Targetowanie',
    '#lat-vs-others tbody tr:nth-child(3) th': 'Pomiar',
    '#lat-vs-others tbody tr:nth-child(4) th': 'Szybkość i elastyczność',
    '#lat-vs-others tbody tr:nth-child(5) th': 'Impact kreatywny',
    '#lat-vs-others tbody tr:nth-child(6) th': 'Efektywność kosztowa',

    '#lat-vs-others .small.muted': 'Najlepsze wyniki daje połączenie naszej obecności z retargetingiem — ustawimy to dla Ciebie.',

    '#latx-analytics .latx-title': 'Szacowane wyniki kampanii (basic)',
    '#latx-analytics .latx-tab:nth-child(1)': 'Dziennie',
    '#latx-analytics .latx-tab:nth-child(2)': '3 dni',
    '#latx-analytics .latx-tab:nth-child(3)': '7 dni',
    '#latx-analytics .latx-tab:nth-child(4)': '30 dni',
    '#latx-analytics .latx-sub': 'Typowe wyniki dla jednej przyczepy na trasie we Wrocławiu. Przełącz zakładki, aby zobaczyć sumy dla długości kampanii.',
    '#latx-analytics .latx-legend': 'Śledzony PoP • Optymalizowana trasa • Centrum miasta',
    '#latx-analytics .latx-card:nth-child(1) h3': '🍔 Gastro i rozrywka',
    '#latx-analytics .latx-card:nth-child(2) h3': '🛒 FMCG i spożywka',
    '#latx-analytics .latx-card:nth-child(3) h3': '🚗 Automotive i retail',
    '#latx-analytics .latx-card:nth-child(4) h3': '🏋️ Fitness i lifestyle',
    '#latx-analytics .latx-card:nth-child(5) h3': '💈 Beauty i personal care',
    '#latx-analytics .latx-card:nth-child(6) h3': '🏠 Nieruchomości i usługi domowe',
    '#latx-analytics .latx-card li:nth-child(3) strong': 'Leady',
    '#latx-analytics .latx-card li:nth-child(4) strong': 'Konwersje',
    '#latx-analytics .latx-foot': 'Szacunki są dzienne dla jednej przyczepy. Pomnóż przez wybraną długość. Wyniki zależą od marki, sezonu i trasy. Konfigurujemy PoP (Proof of Play) i tracking.',

    '#how-it-works h2': 'Twoja kampania w 4 krokach',
    '#how-it-works .card:nth-child(1) h3': '1) Oferta i CTA',
    '#how-it-works .card:nth-child(1) p': 'Ustalamy „haczyk” sprzedażowy, kod i mikrocopy, które szybko wywołują działanie.',
    '#how-it-works .card:nth-child(2) h3': '2) Szybki lejek',
    '#how-it-works .card:nth-child(2) p': 'Landing mobilny (PL/EN), konfiguracja UTM i Pixela, WhatsApp/Telefon.',
    '#how-it-works .card:nth-child(3) h3': '3) Trasa i aktywacja',
    '#how-it-works .card:nth-child(3) p': 'Trasy oparte o ruch + opcjonalny pop‑up, sampling lub zbieranie leadów.',
    '#how-it-works .card:nth-child(4) h3': '4) Pomiar i optymalizacja',
    '#how-it-works .card:nth-child(4) p': 'Dziennie metryki + zdjęcia/wideo i końcowy deck PoP. Skalujemy to, co działa.',

    '#howit-desc@html': 'Każdą kampanię traktujemy jak projekt sprzedażowy — nie jak samo „wyświetlenie”. Zaczynamy od celu i oferty, budujemy prosty lejek konwersji i aktywujemy kampanię tam, gdzie realnie są ludzie. Mobilność pozwala testować lokalizacje, godziny i przekaz w trakcie kampanii — nie po jej zakończeniu.<br><br>Dzięki śledzonym QR kodom, połączeniom i codziennym raportom widzisz dokładnie, co działa, gdzie i dlaczego. Optymalizujemy na bieżąco i skalujemy to, co daje realne leady i sprzedaż.',
    '#howit-inshort': 'W skrócie: nie sprzedajemy „powierzchni” — budujemy mobilny kanał pozyskiwania klientów, który działa jak zespół sprzedaży na ulicy.',

    '#marketing h2': 'Co zawiera marketing',
    '#marketing .lead': 'Każde zamówienie to coś więcej niż widoczność. Budujemy mini silnik sprzedaży dla Twojej marki.',
    '#marketing .card:nth-child(1) h3': 'Kreacja z CTA',
    '#marketing .card:nth-child(1) p': 'Mocne CTA, unikalny kod, QR + krótki link. Opcjonalnie zniżka lub mechanika „scan‑to‑win”.',
    '#marketing .card:nth-child(2) h3': 'Landing 1‑stronicowy',
    '#marketing .card:nth-child(2) p': 'Strona mobilna (PL/EN) pod Twoją domeną z UTM i Pixelem. WhatsApp/Telefon do natychmiastowych zamówień.',
    '#marketing .card:nth-child(3) h3': 'Raport dzienny',
    '#marketing .card:nth-child(3) p': 'Skany QR, leady, połączenia + zdjęcia/wideo z trasy, które możesz wykorzystać ponownie.',
    '#marketing .card:nth-child(4) h3': 'Dane i retargeting',
    '#marketing .card:nth-child(4) p': 'Eksport leadów (CSV/Sheets) i ciepłe grupy odbiorców, które zostają u Ciebie po kampanii.',
    '#marketing .card:nth-child(5) h3': 'Setup jednorazowy',
    '#marketing .card:nth-child(5) p': '600 PLN jednorazowo: call, CTA, projekt landing page i automatyzacja trackingu.',
    '#marketing .card:nth-child(6) h3': 'Stała optymalizacja',
    '#marketing .card:nth-child(6) p': 'Cotygodniowy stand‑up z Twoim zespołem: oferta, timing i lokalizacje.',

    '#pricing h2, #pricing .section-title': 'Cennik i pakiety',
    '#pricing .rates-grid .card:nth-child(1) h3': 'Stawki dzienne',
    '#pricing .rates-grid .card:nth-child(2) h3': 'Zniżki',
    '#pricing .subscription h3': 'Plany abonamentowe (miesięczne)',
    '#pricing .subscription p.small.muted': 'Rezerwujesz dni co miesiąc z większymi zniżkami. Trasy i oferty możesz zmieniać w dowolnym momencie.',
    '#pricing .subscription p.small.muted:last-of-type': 'Wszystkie abonamenty zawierają nasz stack marketingowy (landing, tracking, raport dzienny). Niewykorzystane dni przechodzą na kolejne 30 dni.',
    '#sticky-cta': 'Zarezerwuj 3 dni',

    '#addons h2': 'Dodatki aktywacyjne',
    '#addons .card:nth-child(1) h3': 'Pakiet lead‑gen / sampling',
    '#addons .card:nth-child(1) p': '+1 200 PLN/dzień: dwóch promotorów do samplingu lub zapisów. Dodatkowy promotor +350/dzień. Stand/namiot +250/dzień. Generator +200/dzień.',
    '#addons .card:nth-child(2) h3': 'Linia szybkich zamówień',
    '#addons .card:nth-child(2) p': '+400 PLN jednorazowo: WhatsApp Business lub infolinia z landingu do natychmiastowych zamówień/rezerwacji.',
    '#addons .card:nth-child(3) h3': 'Boost paid media',
    '#addons .card:nth-child(3) p': 'Budżet mediowy według Ciebie (nasze prowadzenie +300 PLN). Geo‑targetowany retargeting, żeby szybko skalować zwycięzców.',

    '#faq h2': 'FAQ',
    '#faq .card:nth-child(1) h3': 'Jaki jest minimalny booking?',
    '#faq .card:nth-child(1) p': '3 dni. Działamy jako partner kampanii, nie jednorazowy „vendor od plakatów”.',
    '#faq .card:nth-child(2) h3': 'Co oznacza pełny dzień?',
    '#faq .card:nth-child(2) p': '8–10 godzin łącznie (jazda + postoje). Nadgodziny: 200 PLN/godz.',
    '#faq .card:nth-child(4) h3': 'Kto ogarnia druk, pozwolenia i lokalizacje?',
    '#faq .card:nth-child(4) p': 'My. Druk i logistyka po kosztach +15% obsługi. Opłaty za pozwolenia/venue są przenoszone.',
    '#faq .card:nth-child(5) h3': 'Jak mierzymy wyniki?',
    '#faq .card:nth-child(5) p': 'Dziennie skany/leady/połączenia + logi tras, zdjęcia/wideo i końcowy deck podsumowujący.',

    '#cta h2': 'Kontakt',
    '#cta .card h3': 'Napisz do nas',
    '#lat-contact .lead': 'Opisz ofertę. My dowieziemy odbiorców — i silnik sprzedaży.',
    '#lat-contact button[type="submit"]': 'Wyślij zapytanie',
    '#lat-contact input[name="name"]@placeholder': 'Imię i nazwisko',
    '#lat-contact input[name="email"]@placeholder': 'E‑mail',
    '#lat-contact textarea[name="message"]@placeholder': 'Opisz swoją kampanię',
    '.consent label[for="consent"]@html': 'Wyrażam zgodę na kontakt w sprawie tego zapytania. Zobacz naszą <a href="/privacy" target="_blank" rel="noopener">Politykę prywatności</a>.',

    '.lat-calc .title': 'Kalkulator natychmiastowy',
    '.lat-calc label[for="lat-base"]': 'Stawka dzienna (PLN)',
    '.lat-calc label[for="lat-days"]': 'Długość kampanii',
    '#lat-disc-label': 'Szacowana zniżka',
    '#lat-total-label': 'Suma:',
    '#lat-quote': 'Wycena',
    '.lat-calc label[for="lat-format"]': 'Format',
    '.lat-calc label[for="lat-curr"]': 'Waluta',
    '.lat-calc label[for="lat-days"]': 'Dni'
  }
};


  function applyLangDict(lang){
    var dict = I18N[lang] || I18N['en'];
    Object.keys(dict).forEach(function(sel){
      if(sel.indexOf(':contains(') > -1){
        var m = sel.match(/^(.*):contains\("(.+)"\)$/);
        if(!m) return;
        qsa(m[1]).forEach(function(el){
          if(el.textContent.indexOf(m[2]) !== -1){ el.textContent = dict[sel]; }
        });
      } else {
        var parts = sel.split('@');
        var baseSel = parts[0];
        var attr = parts[1];
        var el = qs(baseSel);
        if(!el) return;
        if(attr){
          if(attr === 'html') el.innerHTML = dict[sel];
          else el.setAttribute(attr, dict[sel]);
        } else {
          el.textContent = dict[sel];
        }
      }
    });
    d.documentElement.setAttribute('lang', lang === 'pl' ? 'pl' : 'en');
    w.localStorage.setItem('lat_lang', lang);
    qsa('.lang-switch button').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-lang')===lang); });

    // Re-bind reveal animation for dynamically replaced kicker span (PL/EN switch)
    try { ensureKickerReveal(); } catch(e){}
  }

  function ensureKickerReveal(){
    var els = qsa('.kicker');
    if(!els.length) return;
    // If user prefers reduced motion, just make sure it is visible
    var reduce = false;
    try { reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e){}
    if(reduce){ els.forEach(function(el){ el.classList.add('in'); }); return; }
    if(!('IntersectionObserver' in w)) { els.forEach(function(el){ el.classList.add('in'); }); return; }
    els.forEach(function(el){ el.classList.add('reveal'); });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.2 });
    els.forEach(function(el){
      if(!el.classList.contains('in')) io.observe(el);
    });
  }

  function mountLangSwitch(){
    var host = qs('.header-inner') || qs('.site-header .container') || qs('.site-header');
    if(!host || qs('.lang-switch')) return;
    var wrap = d.createElement('div');
    wrap.className = 'lang-switch';
    wrap.innerHTML = '<button type="button" data-lang="pl" aria-pressed="false">PL</button><button type="button" data-lang="en" aria-pressed="true">EN</button>';
    host.appendChild(wrap);
    wrap.addEventListener('click', function(e){
      var btn = e.target.closest('button'); if(!btn) return;
      var lang = btn.getAttribute('data-lang');
      applyLangDict(lang);
    });
    var init = (w.localStorage.getItem('lat_lang') || (d.documentElement.lang || 'en')).toLowerCase().startsWith('pl') ? 'pl' : 'en';
    applyLangDict(init);
  }

  // Top Pricing Calculator (kept)
  function mountCalculator(){
    var sec = qs('#pricing .container') || qs('#pricing');
    if(!sec || qs('.lat-calc')) return;
    var div = d.createElement('div');
    div.className = 'lat-calc is-top';
    div.innerHTML = [
      '<div class="title">Instant Calculator</div>',
      '<div class="row">',
        '<div><label for="lat-format">Format</label><select id="lat-format">',
          '<option value="half">0.5 Static + Marketing</option>',
          '<option value="full">Full Static + Marketing</option>',
          '<option value="anchor">Event Anchor + Marketing</option>',
          '<option value="custom3d">Custom 3D + Marketing</option>',
        '</select></div>',
        '<div><label for="lat-days">Days</label><select id="lat-days"><option value="3">3</option><option value="7">7</option><option value="15">15</option><option value="22">22</option><option value="30">30</option></select></div>',
        '<div><label for="lat-curr">Currency</label><select id="lat-curr"><option value="PLN">PLN</option><option value="EUR">EUR</option></select></div>',
        '<div class="total" id="lat-total"><span id="lat-total-label">Total:</span> <span id="lat-total-val">—</span> <span class="mini" id="lat-discount-view"></span></div>',
      '</div>',
      '<button class="btn btn-primary" id="lat-quote">Get Quote</button>'
    ].join('');
    sec.prepend(div);

    function calc(){
      var rates = {half:1000, full:1500, anchor:2000, custom3d:3000};
      var fx = {PLN:1, EUR:(1/4.3)}; // 1 EUR ≈ 4.3 PLN — adjust as needed
      var fmt = qs('#lat-format').value;
      var days = parseInt(qs('#lat-days').value || '1', 10);
      var curr = qs('#lat-curr').value;
      var ratePLN = rates[fmt] || 0;
      var disc = (days===30)?0.35 : ((days===15||days===22)?0.30:0.00);
      var totalPLN = ratePLN * days * (1 - disc);
      var total = totalPLN * fx[curr];
      var symbol = (curr==='EUR') ? '€' : 'PLN';
      qs('#lat-total-val').textContent = total.toLocaleString('pl-PL', {maximumFractionDigits:0}) + ' ' + symbol;
      qs('#lat-discount-view').textContent = disc>0 ? '(' + Math.round(disc*100) + '% off)' : '';
    }
    div.addEventListener('input', calc);
    div.addEventListener('change', calc);
    calc();

    var contact = qs('#lat-contact') || qs('form[action*="contact"]');
    qs('#lat-quote').addEventListener('click', function(){
      if(contact){
        w.location.hash = '#lat-contact';
        var fmt = qs('#lat-format').value, days = qs('#lat-days').value, curr = qs('#lat-curr').value;
        var fmtLabel = {half:'0.5 Static + Marketing', full:'Full Static + Marketing', anchor:'Event Anchor + Marketing', custom3d:'Custom 3D + Marketing'}[fmt] || fmt;
        var msg = 'Quick quote request — Format: '+fmtLabel+', Days: '+days+', Currency: '+curr;
        var textarea = qs('#lat-contact textarea');
        if(textarea && textarea.value.trim().length < 5){
          textarea.value = msg;
        }
      }
    });
  }

  // Remove the lower Instant Calculator panel under the long pricing section
  function removeLowerCalculator(){
    var pricing = qs('#pricing');
    if(!pricing) return;
    var candidates = qsa('#pricing h2, #pricing h3, #pricing .card h3, #pricing .panel h3, #pricing .box h3');
    candidates.forEach(function(h){
      var txt = (h.textContent || '').trim().toLowerCase();
      if(txt.indexOf('instant calculator') !== -1 || txt.indexOf('kalkulator') !== -1){
        if(h.closest('.lat-calc')) return;
        var container = h.closest('.card') || h.closest('.panel') || h.closest('.box') || h.parentElement;
        if(container && container.parentElement){ container.parentElement.removeChild(container); }
      }
    });
  }

  // Compare title centering safeguard
  
  function stripLowerCalculatorKeepTables(){
    var pricing = qs('#pricing'); if(!pricing) return;
    var heads = qsa('#pricing h2, #pricing h3');
    heads.forEach(function(h){
      var t = (h.textContent||'').trim().toLowerCase();
      if(t.indexOf('instant calculator') !== -1 || t.indexOf('kalkulator') !== -1){
        var box = h.closest('.card') || h.closest('.panel') || h.closest('.box') || h.parentElement;
        if(!box || box.classList.contains('lat-calc')) return;
        // Remove typical calculator controls inside this box, keep tables
        qsa('input, select, button', box).forEach(function(el){ el.parentElement.removeChild(el); });
        qsa('label', box).forEach(function(el){ el.parentElement.removeChild(el); });
        // Remove any nodes mentioning "Estimated total"
        qsa('*', box).forEach(function(el){
          var tx = (el.textContent||'').toLowerCase();
          if(tx.indexOf('estimated total')!==-1 || tx.indexOf('szacowana suma')!==-1){
            if(el.parentElement) el.parentElement.removeChild(el);
          }
        });
      }
    });
  }

  function centerCompareHeading(){
    qsa('h3, h2').forEach(function(h){
      if(/how we compare/i.test(h.textContent)) h.classList.add('center');
    });
  }

  // Init
  d.addEventListener('DOMContentLoaded', function(){
    replaceMojibake();
    mountLangSwitch();
    // Calculator removed (pricing is now range-based; final quote depends on route/timing/setup)
    stripLowerCalculatorKeepTables(); // Still remove any duplicate calculator fragments from legacy content
    centerCompareHeading();
  });

})(window, document, window.jQuery || {});


// Lightbox for portfolio
document.addEventListener('click', function(e){
  var a = e.target.closest('[data-lightbox]');
  if(!a) return;
  e.preventDefault();
  var lb = document.getElementById('lat-lightbox');
  if(!lb) return;
  lb.querySelector('img').src = a.getAttribute('href');
  lb.classList.add('open');
});

document.addEventListener('click', function(e){
  var lb = document.getElementById('lat-lightbox');
  if(!lb) return;
  if(e.target === lb || e.target.classList.contains('close')){
    lb.classList.remove('open');
    lb.querySelector('img').src = '';
  }
});


// --- CTA Tracking (GA4 + Meta Pixel) ---
(function(w,d){
  function track(label){
    try {
      if (w.gtag) { w.gtag('event','cta_click',{event_category:'CTA',event_label:label}); }
      if (w.fbq)  { w.fbq('trackCustom','CTA_Click',{label:label}); }
    } catch(e){}
  }
  d.addEventListener('click', function(e){
    var el = e.target.closest && e.target.closest('.js-track-cta');
    if(!el) return;
    var label = el.getAttribute('data-cta') || (el.textContent||'').trim();
    track(label);
  });
})(window,document);
