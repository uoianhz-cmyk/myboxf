import {
  $,
  fetchJson,
  initTheme,
  setupHeader,
  setupModal,
  setFooterYear,
  getQueryParam,
} from './common.js';

function createToolCard(tool) {
  const card = document.createElement('article');
  card.className = 'card';

  const header = document.createElement('div');
  header.className = 'card-header';

  const icon = document.createElement('div');
  icon.className = 'card-icon';
  icon.textContent = '🧩';

  const textBox = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = tool.name || '未命名工具';

  const subtitle = document.createElement('div');
  subtitle.className = 'card-subtitle';
  subtitle.textContent = tool.description || '';

  textBox.appendChild(title);
  textBox.appendChild(subtitle);
  header.appendChild(icon);
  header.appendChild(textBox);

  const footer = document.createElement('div');
  footer.className = 'card-footer';

  const btn = document.createElement('button');
  btn.className = 'btn-outline';
  btn.textContent = '查看详情';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    window.location.href = `/tool.html?slug=${encodeURIComponent(tool.slug)}`;
  });
  footer.appendChild(btn);

  card.appendChild(header);
  card.appendChild(footer);

  card.addEventListener('click', () => {
    window.location.href = `/tool.html?slug=${encodeURIComponent(tool.slug)}`;
  });

  return card;
}

async function loadCategoryAndTools() {
  const slug = getQueryParam('slug');
  const titleEl = $('category-title');
  const descEl = $('category-desc');
  const listEl = $('category-tools');
  if (!slug || !listEl || !titleEl || !descEl) return;

  // 用 /categories 拿分类列表，匹配 slug
  try {
    const catData = await fetchJson('/categories');
    const cats = catData.categories || [];
    const cat = cats.find((c) => c.slug === slug);
    if (cat) {
      titleEl.textContent = cat.name;
      descEl.textContent = cat.description || '';
    } else {
      titleEl.textContent = '未知分类';
      descEl.textContent = '';
    }
  } catch (err) {
    console.error('加载分类信息失败', err);
  }

  // 用 /tools?category=slug 拉该分类下工具
  try {
    const data = await fetchJson(`/tools?category=${encodeURIComponent(slug)}`);
    const tools = data.tools || [];
    if (!tools.length) {
      listEl.textContent = '该分类下暂未收录工具。';
      return;
    }
    tools.forEach((tool) => listEl.appendChild(createToolCard(tool)));
  } catch (err) {
    console.error('加载分类工具失败', err);
    listEl.textContent = '加载工具时出现问题，请稍后再试。';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupHeader();
  setupModal();
  setFooterYear();
  loadCategoryAndTools();
});
