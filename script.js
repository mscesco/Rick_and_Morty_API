// Rick and Morty Explorer - consumo de API com criação dinâmica de cards

const API_BASE = 'https://rickandmortyapi.com/api/character';

const state = {
  page: 1,
  pages: 1,
  name: '',
  status: 'all',
  loading: false,
};

const els = {
  form: document.getElementById('filtersForm'),
  name: document.getElementById('nameInput'),
  status: document.getElementById('statusSelect'),
  searchBtn: document.getElementById('searchBtn'),
  clearBtn: document.getElementById('clearBtn'),
  feedback: document.getElementById('feedback'),
  cards: document.getElementById('cardsContainer'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  pageInfo: document.getElementById('pageInfo'),
};

function setLoading(isLoading) {
  state.loading = isLoading;
  els.searchBtn.disabled = isLoading;
  els.prevBtn.disabled = isLoading || state.page <= 1;
  els.nextBtn.disabled = isLoading || state.page >= state.pages;
  els.feedback.textContent = isLoading ? 'Carregando...' : '';
}

function statusClass(status) {
  const s = (status || '').toLowerCase();
  if (s === 'alive') return 'alive';
  if (s === 'dead') return 'dead';
  return 'unknown';
}

function createCard(character) {
  // <article class="card">...</article> criado 100% via JS
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = character.image;
  img.alt = `Imagem de ${character.name}`;
  img.loading = 'lazy';

  const content = document.createElement('div');
  content.className = 'card-content';

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = character.name;

  const badge = document.createElement('span');
  badge.className = 'badge';
  const dot = document.createElement('span');
  dot.className = `dot ${statusClass(character.status)}`;
  const badgeText = document.createElement('span');
  badgeText.textContent = character.status || 'Unknown';
  badge.appendChild(dot);
  badge.appendChild(badgeText);

  title.appendChild(badge);

  const meta = document.createElement('div');
  meta.className = 'meta';

  const species = document.createElement('div');
  species.innerHTML = `<strong>Espécie:</strong> ${character.species || '—'}`;

  const gender = document.createElement('div');
  gender.innerHTML = `<strong>Gênero:</strong> ${character.gender || '—'}`;

  const origin = document.createElement('div');
  origin.innerHTML = `<strong>Origem:</strong> ${character.origin?.name || '—'}`;

  const episodes = document.createElement('div');
  episodes.innerHTML = `<strong>Episódios:</strong> ${character.episode?.length ?? 0}`;

  meta.appendChild(species);
  meta.appendChild(gender);
  meta.appendChild(origin);
  meta.appendChild(episodes);

  content.appendChild(title);
  content.appendChild(meta);

  card.appendChild(img);
  card.appendChild(content);

  return card;
}

function renderResults(data) {
  els.cards.innerHTML = '';

  if (!data || !Array.isArray(data.results) || data.results.length === 0) {
    els.feedback.textContent = 'Nenhum resultado encontrado.';
    updatePagination(1, 1);
    return;
  }

  const fragment = document.createDocumentFragment();
  data.results.forEach((character) => {
    const card = createCard(character);
    fragment.appendChild(card);
  });
  els.cards.appendChild(fragment);

  const current = state.page;
  const total = data.info?.pages || 1;
  updatePagination(current, total);
}

function updatePagination(page, pages) {
  state.page = page;
  state.pages = pages;
  els.pageInfo.textContent = `Página ${page} de ${pages}`;
  els.prevBtn.disabled = state.loading || page <= 1;
  els.nextBtn.disabled = state.loading || page >= pages;
}

function buildUrl(page = 1) {
  const url = new URL(API_BASE);
  url.searchParams.set('page', String(page));
  if (state.name.trim().length > 0) {
    url.searchParams.set('name', state.name.trim());
  }
  if (state.status !== 'all') {
    url.searchParams.set('status', state.status);
  }
  return url.toString();
}

// Busca utilizando fetch com then encadeado, como sugerido no enunciado
function fetchCharacters(page = 1) {
  const url = buildUrl(page);
  setLoading(true);
  els.feedback.textContent = 'Carregando...';

  return fetch(url)
    .then((res) => {
      if (res.status === 404) {
        // 404 na API do R&M costuma significar "sem resultados" para aquele filtro
        return { info: { pages: 1 }, results: [] };
      }
      if (!res.ok) {
        throw new Error(`Erro na requisição: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      renderResults(data);
      return data;
    })
    .catch((err) => {
      console.error(err);
      els.cards.innerHTML = '';
      els.feedback.textContent = 'Ocorreu um erro ao buscar os dados. Tente novamente.';
      updatePagination(1, 1);
    })
    .finally(() => {
      setLoading(false);
    });
}

function onSubmit(e) {
  e.preventDefault();
  state.name = els.name.value;
  state.status = els.status.value;
  fetchCharacters(1);
}

function onClear() {
  els.name.value = '';
  els.status.value = 'all';
  state.name = '';
  state.status = 'all';
  fetchCharacters(1);
}

function onPrev() {
  if (state.page > 1 && !state.loading) {
    fetchCharacters(state.page - 1);
  }
}

function onNext() {
  if (state.page < state.pages && !state.loading) {
    fetchCharacters(state.page + 1);
  }
}

// Eventos
els.form.addEventListener('submit', onSubmit);
els.clearBtn.addEventListener('click', onClear);
els.prevBtn.addEventListener('click', onPrev);
els.nextBtn.addEventListener('click', onNext);

// Carregamento inicial
fetchCharacters(1);