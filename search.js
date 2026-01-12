// scripts/search.js
import { getCurrentLang, formatDate } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
  setupSearchBar();
});

/* -----------------------------------
   Setup Search Bar
----------------------------------- */
function setupSearchBar() {
  const input = document.getElementById('search-input');
  const provider = document.getElementById('search-provider');
  const btn = document.getElementById('search-btn');

  if (!input || !provider || !btn) return;

  btn.addEventListener('click', () => {
    const query = input.value.trim();
    const source = provider.value;

    if (!query) return;

    if (source === 'internal') {
      runInternalSearch(query);
    } else {
      runExternalSearch(query, source);
    }
  });

  // Enter key triggers search
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btn.click();
  });
}

/* -----------------------------------
   External Search Redirect
----------------------------------- */
function runExternalSearch(query, source) {
  const encoded = encodeURIComponent(query);

  const engines = {
    google: `https://www.google.com/search?q=${encoded}`,
    bing: `https://www.bing.com/search?q=${encoded}`,
    gemini: `https://gemini.google.com/app/search?q=${encoded}`,
    chatgpt: `https://chat.openai.com/?q=${encoded}`,
    perplexity: `https://www.perplexity.ai/search?q=${encoded}`,
    duckduckgo: `https://duckduckgo.com/?q=${encoded}`
  };

  if (engines[source]) {
    window.open(engines[source], '_blank');
  }
}

/* -----------------------------------
   Internal Search (MyBoxF)
----------------------------------- */
async function runInternalSearch(query) {
  const lang = getCurrentLang();
  const container = document.getElementById('search-results');

  if (!container) return;

  container.innerHTML = `<p>Searching...</p>`;

  try {
    const res = await fetch(`/api/search?query=${encodeURIComponent(query)}&lang=${lang}`);
    if (!res.ok) throw new Error('Search failed');

    const data = await res.json();

    const tools = data.tools || [];
    const articles = data.articles || [];
    const categories = data.categories || [];

    if (tools.length === 0 && articles.length === 0 && categories.length === 0) {
      container.innerHTML = `<p>No results found.</p>`;
      return;
    }

    container.innerHTML = `
      ${renderSection('Tools', tools.map(renderTool))}
      ${renderSection('Articles', articles.map(renderArticle))}
      ${renderSection('Categories', categories.map(renderCategory))}
    `;
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p>Error loading search results.</p>`;
  }
}

/* -----------------------------------
   Render Sections
----------------------------------- */
function renderSection(title, items) {
  if (!items || items.length === 0) return '';
  return `
    <div class="search-section">
      <h3>${title}</h3>
      <div class="search-items">
        ${items.join('')}
      </div>
    </div>
  `;
}

/* -----------------------------------
   Render Individual Items
----------------------------------- */
function renderTool(tool) {
  return `
    <div class="search-item" onclick="location.href='/tool.html?slug=${tool.slug}'">
      <strong>${tool.name}</strong>
      <p>${tool.short_description || ''}</p>
    </div>
  `;
}

function renderArticle(article) {
  return `
    <div class="search-item" onclick="location.href='/article.html?slug=${article.slug}'">
      <strong>${article.title}</strong>
      <p>${article.summary || ''}</p>
      <span class="search-date">${formatDate(article.created_at)}</span>
    </div>
  `;
}

function renderCategory(cat) {
  return `
    <div class="search-item" onclick="location.href='/tools.html?category=${cat.slug}'">
      <strong>${cat.name}</strong>
      <p>${cat.description || ''}</p>
    </div>
  `;
}
