// scripts/tool.js
import { getCurrentLang } from './common.js';

document.addEventListener('DOMContentLoaded', () => {
  loadToolDetail();
});

/* ------------------------------
   Load Tool Detail by Slug
------------------------------ */
async function loadToolDetail() {
  const lang = getCurrentLang();

  // Read slug from URL
  const params = new URLSearchParams(location.search);
  const slug = params.get('slug');

  const titleEl = document.getElementById('tool-title');
  const iconEl = document.getElementById('tool-icon');
  const descEl = document.getElementById('tool-description');
  const linkEl = document.getElementById('tool-link');
  const featuresEl = document.getElementById('tool-features');

  if (!slug) {
    titleEl.textContent = 'Tool not found';
    return;
  }

  try {
    const res = await fetch(`/api/tool?slug=${slug}&lang=${lang}`);
    if (!res.ok) throw new Error('Failed to load tool');

    const data = await res.json();
    const tool = data.tool;

    if (!tool) {
      titleEl.textContent = 'Tool not found';
      return;
    }

    // Fill content
    iconEl.textContent = tool.icon || '🧰';
    titleEl.textContent = tool.name;
    descEl.textContent = tool.description || '';

    // External link
    if (tool.url) {
      linkEl.href = tool.url;
      linkEl.textContent = 'Visit Tool';
    } else {
      linkEl.style.display = 'none';
    }

    // Features list
    if (tool.features && tool.features.length > 0) {
      featuresEl.innerHTML = tool.features
        .map(f => `<li>${f}</li>`)
        .join('');
    } else {
      featuresEl.innerHTML = `<li>No features listed.</li>`;
    }

  } catch (err) {
    console.error(err);
    titleEl.textContent = 'Error loading tool';
  }
}
