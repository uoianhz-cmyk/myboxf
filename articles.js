// scripts/articles.js
import { getCurrentLang, formatDate } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
  loadArticles();
});

/* -----------------------------------
   Load Articles List
----------------------------------- */
async function loadArticles(page = 1) {
  const lang = getCurrentLang();
  const container = document.getElementById('articles-list');

  try {
    const res = await fetch(`/api/articles?page=${page}&lang=${lang}`);
    if (!res.ok) throw new Error('Failed to load articles');

    const data = await res.json();
    const articles = data.articles || [];

    if (articles.length === 0) {
      container.innerHTML = `<p>No articles available.</p>`;
      return;
    }

    container.innerHTML = articles.map(article => `
      <div class="card article-card" onclick="location.href='/article.html?slug=${article.slug}'">
        <h3>${article.title}</h3>
        <p class="article-summary">${article.summary || ''}</p>
        <p class="article-date">${formatDate(article.created_at)}</p>
      </div>
    `).join('');

    // Optional: Pagination (structure ready)
    renderPagination(data.page, data.total_pages);

  } catch (err) {
    console.error(err);
    container.innerHTML = `<p>Error loading articles.</p>`;
  }
}

/* -----------------------------------
   Pagination Renderer (Optional)
----------------------------------- */
function renderPagination(current, total) {
  const container = document.getElementById('articles-pagination');
  if (!container || !total || total <= 1) {
    if (container) container.innerHTML = '';
    return;
  }

  let html = '';

  for (let i = 1; i <= total; i++) {
    html += `
      <button 
        class="pagination-btn ${i === current ? 'active' : ''}"
        onclick="loadArticles(${i})"
      >
        ${i}
      </button>
    `;
  }

  container.innerHTML = html;
}
