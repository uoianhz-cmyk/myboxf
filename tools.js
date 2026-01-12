// scripts/tools.js
import { getCurrentLang } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
  loadTools();
});

/* ------------------------------
   Load Tools (with filters)
------------------------------ */
async function loadTools() {
  const lang = getCurrentLang();
  const container = document.getElementById('tools-list');

  // Read URL parameters
  const params = new URLSearchParams(location.search);
  const category = params.get('category') || '';
  const search = params.get('search') || '';

  // Build API URL
  let apiUrl = `/api/tools?lang=${lang}`;
  if (category) apiUrl += `&category=${category}`;
  if (search) apiUrl += `&search=${encodeURIComponent(search)}`;

  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error('Failed to load tools');

    const data = await res.json();
    const tools = data.tools || [];

    if (tools.length === 0) {
      container.innerHTML = `<p>No tools found.</p>`;
      return;
    }

    container.innerHTML = tools.map(tool => `
      <div class="card tool-card" onclick="location.href='/tool.html?slug=${tool.slug}'">
        <div class="tool-icon">${tool.icon || '🧰'}</div>
        <h3>${tool.name}</h3>
        <p>${tool.short_description || ''}</p>
      </div>
    `).join('');

  } catch (err) {
    console.error(err);
    container.innerHTML = `<p>Error loading tools.</p>`;
  }
}
