/* =========================================================
   ОБЩАЯ ЛОГИКА САЙТА «Мой маршрут по Беларуси»
   ========================================================= */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* =========================================================
   1. ОБЩЕЕ: тема, музыка, бургер, модалки
   ========================================================= */
function initCommon() {
  // --- ТЕМА ---
  const themeBtn = $('#themeBtn');
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.dataset.theme = savedTheme;
  if (themeBtn) {
    themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme;
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('theme', next);
      themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }

  // --- МУЗЫКА ---
  let audio = null;
  const musicBtn = $('#musicBtn');
  const musicOn = localStorage.getItem('musicOn') === 'true';
  const updateMusicIcon = () => {
    if (!musicBtn) return;
    musicBtn.textContent = (audio && !audio.paused) ? '🔊' : '🔇';
  };
  const ensureAudio = () => {
    if (audio) return audio;
    audio = new Audio('https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3');
    audio.loop = true;
    audio.volume = 0.2;
    audio.onerror = () => console.warn('Аудио недоступно');
    return audio;
  };
  if (musicBtn) {
    if (musicOn) {
      const a = ensureAudio();
      a.play().then(updateMusicIcon).catch(() => {});
    }
    musicBtn.addEventListener('click', () => {
      const a = ensureAudio();
      if (a.paused) {
        a.play().then(() => { localStorage.setItem('musicOn', 'true'); updateMusicIcon(); }).catch(() => {});
      } else {
        a.pause();
        localStorage.setItem('musicOn', 'false');
        updateMusicIcon();
      }
    });
    updateMusicIcon();
  }

  // --- БУРГЕР ---
  const burger = $('#burgerBtn');
  const nav = $('#mainNav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('open'));

  // --- МОДАЛКИ ---
  const modalBg = $('#modalBg');
  if (modalBg) {
    modalBg.addEventListener('click', e => { if (e.target === modalBg) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }
}

function openModal(html) {
  const bg = $('#modalBg');
  const content = $('#modalContent');
  if (!bg || !content) return;
  content.innerHTML = html;
  bg.classList.add('show');
  bg.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const closeBtn = $('#modalClose');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
}

function closeModal() {
  const bg = $('#modalBg');
  if (!bg) return;
  bg.classList.remove('show');
  bg.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* =========================================================
   2. ИЗБРАННОЕ
   ========================================================= */
function getFavorites() {
  try { return JSON.parse(localStorage.getItem('favorites') || '[]'); }
  catch { return []; }
}
function isFavorite(id) { return getFavorites().includes(id); }
function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx >= 0) favs.splice(idx, 1);
  else favs.push(id);
  localStorage.setItem('favorites', JSON.stringify(favs));
  return favs.includes(id);
}

/* =========================================================
   3. TOAST
   ========================================================= */
function showToast(msg) {
  let t = $('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* =========================================================
   4. КАРТОЧКА ТУРА (используется на главной и в конструкторе)
   ========================================================= */
function tourCardHTML(t, index = 0, extraBadge = '') {
  const c = tourCost(t, 1);
  const twoPeople = tourCost(t, 2).total;
  const fav = isFavorite(t.id);
  const daysLabel = t.days === 1 ? 'день' : (t.days < 5 ? 'дня' : 'дней');
  return `
    <article class="tour-card" style="animation-delay:${index * 60}ms">
      <div class="tour-cover-wrap">
        <div class="tour-cover" style="background-image:url('${t.cover}')">
          <div class="cover-badges">
            <span class="badge region">${t.region}</span>
            ${extraBadge}
            <span class="badge save">выгодно</span>
          </div>
          <span class="cover-days">${t.days} ${daysLabel}</span>
        </div>
      </div>
      <div class="tour-body">
        <h3>${t.title}</h3>
        <div class="tour-tags">
          ${t.tags.map(tag => `<span class="tag">${TAG_LABELS[tag] || tag}</span>`).join('')}
        </div>
        <div class="price-row">
          <div class="price">${money(c.perPerson)} <small>/ чел.</small></div>
          <div class="price-note">На двоих:<br><b>${money(twoPeople)}</b></div>
        </div>
        <div class="card-actions">
          <a class="btn btn-primary" href="tour.html?id=${t.id}" style="flex:1;">Подробнее</a>
          <button class="btn-fav ${fav ? 'active' : ''}" data-fav="${t.id}" aria-label="В избранное">${fav ? '♥' : '♡'}</button>
        </div>
      </div>
    </article>
  `;
}

function bindFavoriteButtons() {
  $$('[data-fav]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.fav;
      const active = toggleFavorite(id);
      btn.classList.toggle('active', active);
      btn.textContent = active ? '♥' : '♡';
      showToast(active ? 'Добавлено в избранное' : 'Удалено из избранного');
    });
  });
}

/* =========================================================
   5. ГЛАВНАЯ СТРАНИЦА
   ========================================================= */
let currentSort = 'value';

function renderToursHome() {
  const grid = $('#toursGrid');
  if (!grid) return;
  let list = [...TOURS];
  if (currentSort === 'value') {
    list.sort((a, b) => (b.entertainmentScore / b.basePrice) - (a.entertainmentScore / a.basePrice));
  } else if (currentSort === 'price') {
    list.sort((a, b) => a.basePrice - b.basePrice);
  } else if (currentSort === 'days') {
    list.sort((a, b) => b.days - a.days);
  }
  grid.innerHTML = list.map((t, i) => tourCardHTML(t, i)).join('');
  bindFavoriteButtons();
}

function initSortTabs() {
  const tabs = $('#sortTabs');
  if (!tabs) return;
  tabs.addEventListener('click', e => {
    const btn = e.target.closest('button[data-sort]');
    if (!btn) return;
    $$('button[data-sort]', tabs).forEach(b => b.classList.toggle('active', b === btn));
    currentSort = btn.dataset.sort;
    renderToursHome();
  });
}

function renderPopularPlaces() {
  const grid = $('#popularPlacesGrid');
  if (!grid) return;
  const popular = PLACES.slice(0, 4);
  grid.innerHTML = popular.map((p, i) => `
    <article class="tour-card" style="animation-delay:${i * 60}ms">
      <div class="tour-cover-wrap">
        <div class="tour-cover" style="background-image:url('${p.cover}')">
          <div class="cover-badges"><span class="badge region">${p.category}</span></div>
        </div>
      </div>
      <div class="tour-body">
        <h3>${p.name}</h3>
        <div class="muted">${p.city} · ${p.address}</div>
        <div class="muted">🕒 ${p.hours}</div>
        <div class="card-actions" style="margin-top:auto;">
          <a class="btn btn-primary" href="place.html?id=${p.id}" style="flex:1;">Открыть карточку</a>
        </div>
      </div>
    </article>
  `).join('');
}

function initCounters() {
  const els = $$('[data-count]');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      let n = 0;
      const step = Math.max(1, Math.round(target / 40));
      const timer = setInterval(() => {
        n += step;
        if (n >= target) { n = target; clearInterval(timer); }
        el.textContent = n;
      }, 25);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  els.forEach(el => io.observe(el));
}

/* =========================================================
   6. КОНСТРУКТОР ПОДБОРА (builder.html)
   ========================================================= */
let currentStep = 1;
const TOTAL_STEPS = 4;

function initBuilderPage() {
  const form = $('#builderForm');
  if (!form) return;

  const progressFill = $('#progressFill');
  const stepEls = $$('.step-pane');
  const btnBack = $('#btnBack');
  const btnNext = $('#btnNext');
  const btnSubmit = $('#btnSubmit');
  const btnReset = $('#btnReset');
  const results = $('#results');
  const resultsGrid = $('#resultsGrid');
  const resultNote = $('#resultNote');
  const budgetRange = $('#budgetRange');
  const budgetValue = $('#budgetValue');

  // Слайдер бюджета
  if (budgetRange && budgetValue) {
    budgetRange.addEventListener('input', () => {
      budgetValue.textContent = budgetRange.value + ' BYN';
    });
  }

  // Визуальное выделение chips
  const syncChips = () => {
    $$('.chip', form).forEach(chip => {
      const input = chip.querySelector('input');
      if (input) chip.classList.toggle('selected', input.checked);
    });
  };
  form.addEventListener('change', e => {
    if (e.target.matches('.chip input, .chip input[type=radio]')) syncChips();
  });

  // Навигация по шагам
  const updateStep = () => {
    stepEls.forEach(p => p.classList.toggle('active', +p.dataset.step === currentStep));
    if (progressFill) progressFill.style.width = (currentStep / TOTAL_STEPS * 100) + '%';
    $$('#progressSteps span').forEach(s => {
      const n = +s.dataset.step;
      s.classList.toggle('active', n === currentStep);
      s.classList.toggle('done', n < currentStep);
    });
    btnBack.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    btnNext.style.display = currentStep === TOTAL_STEPS ? 'none' : 'inline-flex';
    btnSubmit.style.display = currentStep === TOTAL_STEPS ? 'inline-flex' : 'none';
  };

  btnNext.addEventListener('click', () => {
    if (currentStep < TOTAL_STEPS) { currentStep++; updateStep(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });
  btnBack.addEventListener('click', () => {
    if (currentStep > 1) { currentStep--; updateStep(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });

  // Скоринг
  function scoreTour(tour, p) {
    let score = 0;
    const reasons = [];

    // Дни (макс 20)
    const dayDiff = Math.abs(tour.days - p.days);
    if (dayDiff === 0) { score += 20; reasons.push(`✓ Совпадает длительность (${p.days} дн.)`); }
    else if (dayDiff === 1) { score += 10; reasons.push(`✓ Близкая длительность (${tour.days} дн.)`); }
    else { reasons.push(`· Длительность ${tour.days} дн.`); }

    // Бюджет (макс 30)
    const cost = tourCost(tour, 1, p.days).perPerson;
    if (cost <= p.budget) { score += 30; reasons.push(`✓ Вписывается в бюджет (${money(cost)})`); }
    else {
      const over = cost - p.budget;
      const part = Math.max(0, 30 - over / 10);
      score += part;
      if (part > 10) reasons.push(`✓ Близко к бюджету (+${money(over)} к лимиту)`);
      else reasons.push(`· Превышает бюджет на ${money(over)}`);
    }

    // Транспорт до города (макс 10)
    if (p.transportTo && tour.transportTo === p.transportTo) { score += 10; reasons.push(`✓ Транспорт до города совпадает`); }
    else if (p.transportTo) reasons.push(`· Другой транспорт до города`);

    // Транспорт по городу (макс 10)
    if (p.transportIn && tour.transportIn === p.transportIn) { score += 10; reasons.push(`✓ Транспорт по городу совпадает`); }
    else if (p.transportIn) reasons.push(`· Другой транспорт по городу`);

    // Интересы (макс 20)
    if (p.fun && p.fun.length) {
      const matches = p.fun.filter(f => tour.tags.includes(f));
      const part = (matches.length / p.fun.length) * 20;
      score += part;
      if (matches.length) reasons.push(`✓ Совпадают интересы: ${matches.map(m => TAG_LABELS[m] || m).join(', ')}`);
      else reasons.push(`· Интересы не совпадают`);
    }

    // Питание (макс 10)
    if (p.food && p.food.length) {
      const matches = p.food.filter(f => tour.food.includes(f));
      const part = (matches.length / p.food.length) * 10;
      score += part;
      if (matches.length) reasons.push(`✓ Питание: ${matches.map(m => FOOD_LABELS[m] || m).join(', ')}`);
    }

    return { score: Math.min(100, Math.round(score)), reasons };
  }

  // Отправка формы
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    const params = {
      city: fd.get('city'),
      people: +fd.get('people') || 1,
      days: +fd.get('days') || 1,
      budget: +fd.get('budget') || 300,
      transportTo: fd.get('transportTo') || '',
      transportIn: fd.get('transportIn') || '',
      food: fd.getAll('food'),
      fun: fd.getAll('fun'),
      pace: fd.get('pace') || 'calm'
    };

    const ranked = TOURS.map(t => {
      const { score, reasons } = scoreTour(t, params);
      return { tour: t, match: score, reasons };
    }).sort((a, b) => b.match - a.match);

    const top = ranked.slice(0, 3);

    resultNote.innerHTML = `Найдено ${ranked.length} вариантов. Топ-3 наиболее подходящих — по совпадению с вашими пожеланиями.`;

    resultsGrid.innerHTML = top.map((item, i) => {
      const c = tourCost(item.tour, params.people, params.days);
      const badge = item.match >= 80
        ? `<span class="badge save">совпадение ${item.match}%</span>`
        : `<span class="badge save">${item.match}%</span>`;
      return `
        <article class="tour-card" style="animation-delay:${i * 60}ms">
          <div class="tour-cover-wrap">
            <div class="tour-cover" style="background-image:url('${item.tour.cover}')">
              <div class="cover-badges">
                <span class="badge region">${item.tour.region}</span>
                ${badge}
              </div>
              <span class="cover-days">${item.tour.days} дн.</span>
            </div>
          </div>
          <div class="tour-body">
            <h3>${item.tour.title}</h3>
            <div class="tour-tags">
              ${item.reasons.map(r => `<span class="tag" style="font-size:11px;">${r}</span>`).join('')}
            </div>
            <div class="price-row">
              <div class="price">${money(c.perPerson)} <small>/ чел.</small></div>
              <div class="price-note">На ${params.people} чел.:<br><b>${money(c.total)}</b></div>
            </div>
            <div class="card-actions">
              <a class="btn btn-primary" href="tour.html?id=${item.tour.id}" style="flex:1;">Подробнее</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    results.style.display = 'block';
    results.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Сброс
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      form.reset();
      currentStep = 1;
      updateStep();
      syncChips();
      results.style.display = 'none';
      resultsGrid.innerHTML = '';
      if (budgetRange && budgetValue) budgetValue.textContent = budgetRange.value + ' BYN';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  updateStep();
  syncChips();
}

/* =========================================================
   7. ПОИСК МЕСТ (search.html)
   ========================================================= */
function initSearchPage() {
  const grid = $('#placesGrid');
  if (!grid) return;

  const input = $('#placeQuery');
  const category = $('#placeCategory');
  const noResults = $('#noResults');

  const placeCardHTML = (p, i) => `
    <article class="tour-card" style="animation-delay:${i * 60}ms">
      <div class="tour-cover-wrap">
        <div class="tour-cover" style="background-image:url('${p.cover}')">
          <div class="cover-badges">
            <span class="badge region">${p.category}</span>
          </div>
        </div>
      </div>
      <div class="tour-body">
        <h3>${p.name}</h3>
        <div class="muted">${p.city} · ${p.address}</div>
        <div class="muted">🕒 ${p.hours}</div>
        <div class="muted">🎟 ${p.ticket}</div>
        <div class="card-actions" style="margin-top:auto;">
          <a class="btn btn-primary" href="place.html?id=${p.id}" style="flex:1;">Открыть карточку</a>
        </div>
      </div>
    </article>
  `;

  const render = () => {
    const q = (input.value || '').trim().toLowerCase();
    const cat = category.value;
    const filtered = PLACES.filter(p => {
      const okText = !q || p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q);
      const okCat = !cat || p.category === cat;
      return okText && okCat;
    });
    grid.innerHTML = filtered.map((p, i) => placeCardHTML(p, i)).join('');
    noResults.style.display = filtered.length ? 'none' : 'block';
  };

  input.addEventListener('input', render);
  category.addEventListener('change', render);
  const searchBtn = $('#placeSearchBtn');
  if (searchBtn) searchBtn.addEventListener('click', e => { e.preventDefault(); render(); });

  render();
}

/* =========================================================
   8. КАРТОЧКА МЕСТА (place.html)
   ========================================================= */
function initPlacePage() {
  const container = $('#placeMain');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'mir-castle';
  const p = getPlaceById(id);
  if (!p) {
    container.innerHTML = `<div class="container" style="padding:60px 22px;"><h1>Место не найдено</h1><a class="btn btn-primary" href="search.html">Вернуться к поиску</a></div>`;
    return;
  }

  const fav = isFavorite(p.id);

  container.innerHTML = `
    <section class="detail-hero" style="background-image:url('${p.cover}')">
      <div class="container">
        <span class="badge save">${p.category}</span>
        <h1 style="margin-top:12px;">${p.name}</h1>
        <div class="meta">
          <span>📍 ${p.address}</span>
          <span>🕒 ${p.hours}</span>
          <span>🎟 ${p.ticket}</span>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="cta-bar">
        <button class="btn ${fav ? 'btn-ghost' : 'btn-primary'}" id="addToRouteBtn">
          ${fav ? '♥ В избранном' : '♡ Добавить в маршрут'}
        </button>
        <a class="btn btn-ghost" href="search.html">← К поиску</a>
      </div>

      <h2 style="margin-bottom:16px;">О месте</h2>
      <div class="detail-grid">
        <div class="info-block">
          <h4>Интересные факты</h4>
          ${p.facts.map(f => `<div class="fact">${f}</div>`).join('')}
        </div>

        <div class="info-block">
          <h4>Известные посетители</h4>
          <ul>${p.famousVisitors.map(v => `<li>${v}</li>`).join('')}</ul>
        </div>

        <div class="info-block">
          <h4>Ближайшие развлечения</h4>
          <ul>${p.nearby.map(n => `<li><b>${n.name}</b> · ${n.type} · ${n.distance}</li>`).join('')}</ul>
        </div>

        <div class="info-block">
          <h4>Бесплатные туалеты</h4>
          <ul>${p.toilets.map(t => `<li><b>${t.name}</b> · ${t.distance} · ${t.hours}${t.free ? ' · бесплатно' : ''}</li>`).join('')}</ul>
        </div>

        <div class="info-block">
          <h4>Транспорт рядом</h4>
          <ul>${p.transport.map(t => `<li><b>${t.name}</b> · ${t.routes} · интервал ${t.interval}</li>`).join('')}</ul>
        </div>

        <div class="info-block">
          <h4>Места для фотосессий</h4>
          <ul>${p.photoSpots.map(s => `<li><b>${s.name}</b> — ${s.note}</li>`).join('')}</ul>
        </div>
      </div>

      <h2 style="margin:30px 0 16px;">На карте</h2>
      <div id="map"></div>
    </div>
  `;

  // Кнопка "в избранное"
  const favBtn = $('#addToRouteBtn');
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      const active = toggleFavorite(p.id);
      favBtn.textContent = active ? '♥ В избранном' : '♡ Добавить в маршрут';
      favBtn.classList.toggle('btn-primary', !active);
      favBtn.classList.toggle('btn-ghost', active);
      showToast(active ? 'Добавлено в маршрут' : 'Удалено из маршрута');
    });
  }

  // Leaflet
  if (window.L && $('#map')) {
    const map = L.map('map').setView([p.lat, p.lng], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);
    L.marker([p.lat, p.lng]).addTo(map)
      .bindPopup(`<b>${p.name}</b><br>${p.address}`)
      .openPopup();
  }
}

/* =========================================================
   9. КАРТОЧКА ТУРА (tour.html)
   ========================================================= */
function initTourPage() {
  const container = $('#tourMain');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'mir';
  const t = getTourById(id);
  if (!t) {
    container.innerHTML = `<div class="container" style="padding:60px 22px;"><h1>Тур не найден</h1><a class="btn btn-primary" href="index.html">На главную</a></div>`;
    return;
  }

  const c = tourCost(t, 1);
  const sum = t.cost.transport + t.cost.food + t.cost.tickets + t.cost.hotel;
  const twoPeople = tourCost(t, 2).total;

  container.innerHTML = `
    <section class="detail-hero" style="background-image:url('${t.cover}')">
      <div class="container">
        <span class="badge save">${t.region}</span>
        <h1 style="margin-top:12px;">${t.title}</h1>
        <div class="meta">
          <span>📅 ${t.days} ${t.days === 1 ? 'день' : (t.days < 5 ? 'дня' : 'дней')}</span>
          <span>💰 ${money(c.perPerson)} / чел.</span>
          <span>👥 на двоих ${money(twoPeople)}</span>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="cta-bar">
        <button class="btn btn-primary" id="bookBtn">Забронировать</button>
        <a class="btn btn-ghost" href="index.html">← На главную</a>
      </div>

      <div class="detail-grid">
        <div class="info-block">
          <h4>Смета на 1 человека</h4>
          <table class="cost-table">
            <tr><td>Транспорт</td><td>${money(t.cost.transport)}</td></tr>
            <tr><td>Питание</td><td>${money(t.cost.food)}</td></tr>
            <tr><td>Билеты и входные</td><td>${money(t.cost.tickets)}</td></tr>
            <tr><td>Проживание</td><td>${money(t.cost.hotel)}</td></tr>
            <tr class="total"><td><b>Итого за день</b></td><td>${money(sum)}</td></tr>
            <tr class="total"><td><b>Итого за тур</b></td><td>${money(c.perPerson)}</td></tr>
          </table>
        </div>

        <div class="info-block">
          <h4>Что включено</h4>
          <ul>${t.includes.map(i => `<li>✓ ${i}</li>`).join('')}</ul>
        </div>

        <div class="info-block">
          <h4>Не включено</h4>
          <ul>${t.excludes.map(i => `<li>· ${i}</li>`).join('')}</ul>
        </div>
      </div>

      <h2 style="margin:30px 0 16px;">Почасовое расписание</h2>
      <div class="timeline" style="font-size:14px;">
        ${t.schedule.map(d => `
          <div class="day">
            <strong>День ${d.day}</strong>
            ${d.items.map(([time, txt]) => `<div class="row"><time>${time}</time><span>${txt}</span></div>`).join('')}
          </div>
        `).join('')}
      </div>

      <h2 style="margin:30px 0 16px;">На карте</h2>
      <div id="map"></div>
    </div>
  `;

  // Leaflet
  if (window.L && $('#map') && t.lat && t.lng) {
    const map = L.map('map').setView([t.lat, t.lng], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);
    L.marker([t.lat, t.lng]).addTo(map)
      .bindPopup(`<b>${t.title}</b><br>${t.region}`)
      .openPopup();
  }

  // Бронирование
  const bookBtn = $('#bookBtn');
  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      openModal(`
        <button class="modal-close" id="modalClose" aria-label="Закрыть">×</button>
        <div class="modal-body">
          <h3 style="margin-bottom:18px;">Бронирование тура «${t.title}»</h3>
          <form class="form-card" id="bookForm" novalidate>
            <div class="field">
              <label>Имя</label>
              <input type="text" name="name" placeholder="Иван Иванов" />
              <div class="error" data-error="name">Введите имя (минимум 2 символа)</div>
            </div>
            <div class="field">
              <label>Телефон</label>
              <input type="tel" name="phone" placeholder="+375 (29) 123-45-67" />
              <div class="error" data-error="phone">Введите корректный телефон</div>
            </div>
            <div class="field">
              <label>Email</label>
              <input type="email" name="email" placeholder="you@example.com" />
              <div class="error" data-error="email">Введите корректный email</div>
            </div>
            <div class="field">
              <label>Дата поездки</label>
              <input type="date" name="date" />
              <div class="error" data-error="date">Выберите дату</div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;margin-top:8px;">Отправить заявку</button>
          </form>
        </div>
      `);

      const form = $('#bookForm');
      form.addEventListener('submit', ev => {
        ev.preventDefault();
        const data = new FormData(form);
        let ok = true;
        const setErr = (field, on) => {
          const f = form.querySelector(`[name="${field}"]`);
          const e = form.querySelector(`[data-error="${field}"]`);
          f.parentElement.classList.toggle('invalid', on);
          e.classList.toggle('show', on);
        };
        const name = (data.get('name') || '').trim();
        setErr('name', name.length < 2); if (name.length < 2) ok = false;

        const phone = (data.get('phone') || '').replace(/\D/g, '');
        setErr('phone', phone.length < 9); if (phone.length < 9) ok = false;

        const email = (data.get('email') || '').trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        setErr('email', !emailOk); if (!emailOk) ok = false;

        const date = data.get('date');
        setErr('date', !date); if (!date) ok = false;

        if (!ok) return;
        closeModal();
        showToast('Заявка отправлена! Мы свяжемся с вами.');
      });
    });
  }
}

/* =========================================================
   10. АВТОЗАПУСК ПО СТРАНИЦАМ
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initCommon();

  // Каждая функция сама проверяет, есть ли нужные элементы на странице,
  // поэтому безопасно вызывать их все (работает и на GitHub Pages без ".html" в адресе)
  renderToursHome();
  initSortTabs();
  renderPopularPlaces();
  initCounters();
  initBuilderPage();
  initSearchPage();
  initPlacePage();
  initTourPage();
});
