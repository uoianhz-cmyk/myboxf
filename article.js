// scripts/article.js
import { getCurrentLang, formatDate } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
  loadArticleDetail();
});

/* -----------------------------------
   Load Article Detail by Slug
----------------------------------- */
async function loadArticleDetail() {
  const lang = getCurrentLang();

  // Read slug from URL
  const params = new URLSearchParams(location.search);
  const slug = params.get('slug');

  const titleEl = document.getElementById('article-title');
  const summaryEl = document.getElementById('article-summary');
  const dateEl = document.getElementById('article-date');
  const contentEl = document.getElementById('article-content');

  if (!slug) {
    titleEl.textContent = 'Article not found';
    return;
  }

  try {
    const res = await fetch(`/api/article?slug=${slug}&lang=${lang}`);
    if (!res.ok) throw new Error('Failed to load article');

    const data = await res.json();
    const article = data.article;

    if (!article) {
      titleEl.textContent = 'Article not found';
      return;
    }

    // Fill content
    titleEl.textContent = article.title;
    summaryEl.textContent = article.summary || '';
    dateEl.textContent = formatDate(article.created_at);

    // Content (HTML or Markdown)
    if (article.content_html) {
      // If your backend already converts Markdown → HTML
      contentEl.innerHTML = article.content_html;
    } else {
      // Fallback: plain text
      contentEl.textContent = article.content || '';
    }

  } catch (err) {
    console.error(err);
    titleEl.textContent = 'Error loading article';
  }
}
