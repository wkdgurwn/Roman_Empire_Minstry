/* =====================================================
   MINISTERIVM RERVM EXTERNARVM — site script
   ===================================================== */
(function () {
  'use strict';

  /* ---------- Roman numeral converter ---------- */
  function toRoman(num) {
    const table = [
      [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
      [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
      [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
    ];
    let result = '';
    table.forEach(([value, symbol]) => {
      while (num >= value) {
        result += symbol;
        num -= value;
      }
    });
    return result;
  }

  const ROMAN_MONTHS = [
    'Ianuarius', 'Februarius', 'Martius', 'Aprilis', 'Maius', 'Iunius',
    'Iulius', 'Augustus', 'September', 'October', 'November', 'December'
  ];

  function renderAUCDate() {
    const now = new Date();
    const aucYear = now.getFullYear() + 753; // approximate ab urbe condita offset
    const day = toRoman(now.getDate());
    const month = ROMAN_MONTHS[now.getMonth()];
    const yearRoman = toRoman(aucYear);
    const el = document.getElementById('aucDate');
    if (el) {
      el.innerHTML = `A.D. ${day} ${month} &middot; ANNO ${yearRoman} AB VRBE CONDITA`;
      el.title = `${now.getFullYear()} CE = ${aucYear} AUC`;
    }
    const footerYear = document.getElementById('footerYearAUC');
    if (footerYear) footerYear.textContent = yearRoman;
  }

  /* ---------- Language toggle (visual only, decorative) ---------- */
  function initLangToggle() {
    const btn = document.getElementById('langToggle');
    if (!btn) return;
    const current = btn.querySelector('.lang-current');
    const alt = btn.querySelector('.lang-alt');
    btn.addEventListener('click', () => {
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', String(!pressed));
      const tmp = current.textContent;
      current.textContent = alt.textContent;
      alt.textContent = tmp;
      document.documentElement.lang = current.textContent === 'LA' ? 'la' : 'en';
    });
  }

  /* ---------- Search panel ---------- */
  function initSearch() {
    const toggle = document.getElementById('searchToggle');
    const panel = document.getElementById('searchPanel');
    const form = document.getElementById('searchForm');
    const input = document.getElementById('searchInput');
    const note = document.getElementById('searchNote');
    if (!toggle || !panel) return;

    toggle.addEventListener('click', () => {
      const isHidden = panel.hasAttribute('hidden');
      if (isHidden) {
        panel.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
        input.focus();
      } else {
        panel.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      note.textContent = q
        ? `Tabularium pro "${q}" quaesitum est — nulli exitus publici inventi sunt. / Search archives for "${q}" — no public records found.`
        : 'Scribe verbum quaerendum. / Please enter a search term.';
    });
  }

  /* ---------- Mobile nav ---------- */
  function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const list = document.getElementById('mainnavList');
    if (!toggle || !list) return;

    toggle.addEventListener('click', () => {
      const open = list.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    // Mobile dropdown toggle for "Provinces & Embassies"
    document.querySelectorAll('.has-dropdown > a').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 680) {
          e.preventDefault();
          const parent = link.closest('.has-dropdown');
          const open = parent.classList.toggle('open');
          link.setAttribute('aria-expanded', String(open));
        }
      });
    });

    // Active link highlight on click
    list.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        list.querySelectorAll('a').forEach((x) => x.classList.remove('active'));
        a.classList.add('active');
        if (window.innerWidth <= 680) {
          list.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  /* ---------- Ticker ---------- */
  const TICKER_ITEMS = [
    'Foedvs cvm Parthia renovatvm est · Treaty with Parthia has been renewed',
    'Consilium peregrinationis: Germania — cautio svadetur · Travel advisory: Germania — caution advised',
    'Nova legatio Alexandriae aperta est · New embassy office opened in Alexandria',
    'Senatus foedus commercii cum Britannia ratificavit · Senate ratified trade agreement with Britannia',
    'Auxilium civibus in Aegypto versantibus auctum · Assistance for citizens in Egypt has been expanded'
  ];

  function renderTicker() {
    const track = document.getElementById('tickerTrack');
    if (!track) return;
    const items = TICKER_ITEMS.concat(TICKER_ITEMS) // duplicate for seamless loop
      .map((text) => `<span class="ticker__item">${text}</span>`)
      .join('');
    track.innerHTML = items;
  }

  /* ---------- News grid ---------- */
  const NEWS_ITEMS = [
    {
      tag: 'Foedus · Treaty',
      title: 'Pax cum Parthia confirmata',
      text: 'Legati Parthici Romam venerunt ut foedus pacis decem annorum ratificarent.',
      sub: 'Parthian envoys arrived in Rome to ratify a ten-year peace treaty.',
      date: 'A.D. XII Kal. Aug.'
    },
    {
      tag: 'Consularia · Consular',
      title: 'Nova officia in Alexandria',
      text: 'Officium consulare novum civibus in Aegypto peregrinantibus auxilium praestabit.',
      sub: 'A new consular office will assist citizens traveling in Egypt.',
      date: 'A.D. VIII Kal. Aug.'
    },
    {
      tag: 'Monitum · Advisory',
      title: 'Cautio in finibus Germaniae',
      text: 'Viatoribus svadetur ut a regionibus septentrionalibus temporarie abstineant.',
      sub: 'Travelers are advised to temporarily avoid the northern border regions.',
      date: 'Prid. Kal. Aug.'
    },
    {
      tag: 'Commercium · Trade',
      title: 'Foedus commercii cum Britannia',
      text: 'Senatus novum foedus de portoriis minuendis inter Britanniam et Galliam approbavit.',
      sub: 'The Senate approved a new agreement reducing tariffs between Britannia and Gaul.',
      date: 'Kal. Aug.'
    }
  ];

  function renderNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    grid.innerHTML = NEWS_ITEMS.map((item) => `
      <article class="news-card">
        <p class="news-card__tag">${item.tag}</p>
        <h3>${item.title}</h3>
        <p>${item.text}<br><em>${item.sub}</em></p>
        <p class="news-card__date">${item.date}</p>
      </article>
    `).join('');
  }

  /* ---------- Treaties table ---------- */
  const TREATIES = [
    { nation: 'Parthia', type: 'Foedus Pacis · Peace Treaty', year: 'MMMCLXVII', status: 'active' },
    { nation: 'Britannia', type: 'Foedus Commercii · Trade Agreement', year: 'MMMCLXXVIII', status: 'active' },
    { nation: 'Armenia', type: 'Foedus Clientelae · Client Treaty', year: 'MMMCLXX', status: 'pending' },
    { nation: 'Germania', type: 'Indutiae · Truce', year: 'MMMCLXXV', status: 'active' },
    { nation: 'Carthago', type: 'Foedus Pacis · Peace Treaty', year: 'DCII', status: 'historic' }
  ];

  const STATUS_LABEL = {
    active: 'Vigens · Active',
    pending: 'Pendens · Pending',
    historic: 'Historicum · Historic'
  };

  function renderTreaties() {
    const body = document.getElementById('treatiesBody');
    if (!body) return;
    body.innerHTML = TREATIES.map((t) => `
      <tr>
        <td>${t.nation}</td>
        <td>${t.type}</td>
        <td>${t.year} AUC</td>
        <td><span class="status-pill status-pill--${t.status}">${STATUS_LABEL[t.status]}</span></td>
      </tr>
    `).join('');
  }

  /* ---------- Embassies list + filter ---------- */
  const EMBASSIES = [
    { province: 'Aegyptus', city: 'Alexandria', role: 'Legatio Maior · Major Embassy' },
    { province: 'Gallia', city: 'Lugdunum', role: 'Legatio · Embassy' },
    { province: 'Syria', city: 'Antiochia', role: 'Legatio Maior · Major Embassy' },
    { province: 'Hispania', city: 'Tarraco', role: 'Legatio · Embassy' },
    { province: 'Britannia', city: 'Londinium', role: 'Officium Consulare · Consular Office' },
    { province: 'Africa', city: 'Carthago', role: 'Legatio · Embassy' },
    { province: 'Asia', city: 'Ephesus', role: 'Officium Consulare · Consular Office' },
    { province: 'Germania', city: 'Colonia', role: 'Officium Militare-Consulare · Military-Consular Post' },
    { province: 'Graecia', city: 'Athenae', role: 'Legatio Maior · Major Embassy' }
  ];

  function renderEmbassies(filterText) {
    const list = document.getElementById('embassiesList');
    if (!list) return;
    const q = (filterText || '').trim().toLowerCase();
    const filtered = EMBASSIES.filter((e) =>
      e.province.toLowerCase().includes(q) || e.city.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      list.innerHTML = '<li class="embassies__empty">Nulla legatio inventa est. · No embassy found.</li>';
      return;
    }

    list.innerHTML = filtered.map((e) => `
      <li class="embassy-item">
        <h3>${e.city}</h3>
        <p>${e.role}</p>
        <span class="province-tag">Provincia ${e.province}</span>
      </li>
    `).join('');
  }

  function initEmbassyFilter() {
    const input = document.getElementById('embassyFilter');
    if (!input) return;
    input.addEventListener('input', () => renderEmbassies(input.value));
  }

  /* ---------- Modal (seal + service cards) ---------- */
  function initModal() {
    const backdrop = document.getElementById('modalBackdrop');
    const modal = backdrop ? backdrop.querySelector('.modal') : null;
    const closeBtn = document.getElementById('modalClose');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    const sealBtn = document.getElementById('sealButton');
    let lastFocused = null;

    const CONTENT = {
      seal: {
        t: 'Sigillum Officiale <span>The Official Seal</span>',
        b: 'Hoc sigillum authenticitatem omnium documentorum Ministerii confirmat.<br><span>This seal confirms the authenticity of all documents issued by the Ministry.</span>'
      },
      salvus: {
        t: 'Petitio Salvi Conductus <span>Safe-Conduct Application</span>',
        b: 'Formula petitionis nunc in tabulariis publicis paratur.<br><span>The application form is currently being prepared in the public archives.</span>'
      },
      tabulae: {
        t: 'Registrum Civium Peregre <span>Register of Citizens Abroad</span>',
        b: 'Registrum civium extra Italiam degentium mox aperietur.<br><span>The register for citizens residing outside Italy will open soon.</span>'
      },
      urgens: {
        t: 'Linea Auxilii Urgentis <span>Emergency Assistance Line</span>',
        b: 'Si in periculo versaris, adi legationem proximam statim.<br><span>If you are in danger, contact your nearest embassy immediately.</span>'
      },
      verify: {
        t: 'Verificatio Documenti <span>Document Verification</span>',
        b: 'Instrumentum verificationis sigilli mox disponibile erit.<br><span>The seal-verification tool will be available soon.</span>'
      }
    };

    function openModal(key) {
      const content = CONTENT[key] || CONTENT.verify;
      title.innerHTML = content.t;
      body.innerHTML = content.b;
      lastFocused = document.activeElement;
      backdrop.removeAttribute('hidden');
      modal.classList.remove('stamped');
      // force reflow to restart stamp animation
      void modal.offsetWidth;
      modal.classList.add('stamped');
      closeBtn.focus();
      document.addEventListener('keydown', onKeydown);
    }

    function closeModal() {
      backdrop.setAttribute('hidden', '');
      document.removeEventListener('keydown', onKeydown);
      if (lastFocused) lastFocused.focus();
    }

    function onKeydown(e) {
      if (e.key === 'Escape') closeModal();
    }

    if (sealBtn) {
      sealBtn.addEventListener('click', () => openModal('seal'));
      sealBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal('seal');
        }
      });
    }

    document.querySelectorAll('.service-card').forEach((card) => {
      card.addEventListener('click', () => openModal(card.dataset.service));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderAUCDate();
    initLangToggle();
    initSearch();
    initMobileNav();
    renderTicker();
    renderNews();
    renderTreaties();
    renderEmbassies('');
    initEmbassyFilter();
    initModal();
  });
})();
