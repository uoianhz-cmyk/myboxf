// scripts/categories.js
import { getCurrentLang } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
  loadCategories();
});

/* ------------------------------
   Load All Categories
------------------------------ */
async function loadCategories() {
  const lang = getCurrentLang();
  const container = document.getElementById('categories-list');

  try {
    const res = await fetch(`/api/categories?lang=${lang}`);
    if (!res.ok) throw new Error('Failed to load categories');

    const data = await res.json();
    const categories = data.categories || [];

    if (categories.length === 0) {
      container.innerHTML = `<p>No categories available.</p>`;
      return;
    }

    container.innerHTML = categories.map(cat => `
      <div class="card category-card" onclick="location.href='/tools.html?category=${cat.slug}'">
        <h3>${cat.name}</h3>
        <p>${cat.description || ''}</p>
      </div>
    `).join('');

  } catch (err) {
    console.error(err);
    container.innerHTML = `<p>Error loading categories.</p>`;
  }
}
