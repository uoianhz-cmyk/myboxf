// scripts/index.js
import {
  $,
  fetchJson,
  initTheme,
  setupHeader,
  setupModal,
  setFooterYear,
  showModal,
} from './common.js';

/* -----------------------------------
   首页能力大类（静态）
----------------------------------- */

const STATIC_MAIN_CATEGORIES = [
  {
    slug: 'ai-chat',
    name: 'AI 智能对话',
    description: '长文写作、逻辑推理、全能搜索、角色扮演与多语种对话。',
    icon: '💬',
    tags: ['长文写作', '逻辑推理', '全能搜索', '角色扮演'],
  },
  {
    slug: 'ai-image',
    name: 'AI 创意绘图',
    description: '艺术生成、高清扩图、电商设计与智能抠图。',
    icon: '🎨',
    tags: ['艺术生成', '高清扩图', '电商设计', '智能抠图'],
  },
  {
    slug: 'ai-video',
    name: 'AI 影音视频',
    description: '文生视频、数字人像、人声克隆与音效合成。',
    icon: '🎬',
    tags: ['文生视频', '数字人像', '人声克隆', '音效合成'],
  },
  {
    slug: 'ai-office',
    name: 'AI 办公效率',
    description: '自动幻灯、表格助手、代码开发与文档总结。',
    icon: '💼',
    tags: ['自动幻灯', '表格助手', '代码开发', '文档总结'],
  },
  {
    slug: 'ai-prompts',
    name: 'AI 提示词库',
    description: '写作模板、绘图咒语与行业专家提示词集合。',
    icon: '✨',
    tags: ['写作模板', '绘图咒语', '行业专家'],
  },
];

function createMainCategoryCard(cat) {
  const card = document.createElement('article');
  card.className = 'card';

  const header = document.createElement('div');
  header.className = 'card-header';

  const icon = document.createElement('div');
  icon.className = 'card-icon';
  icon.textContent = cat.icon || '🧠';

  const textBox = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = cat.name || '未命名分类';

  const subtitle = document.createElement('div');
  subtitle.className = 'card-subtitle';
  subtitle.textContent = cat.description || '';

  textBox.appendChild(title);
  textBox.appendChild(subtitle);
  header.appendChild(icon);
  header.appendChild(textBox);

  const body = document.createElement('div');
  body.className = 'card-body';

  const tagsRow = document.createElement('div');
  tagsRow.className = 'card-tags';
  (cat.tags || []).forEach((t) => {
    const tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = t;
    tagsRow.appendChild(tag);
  });
  body.appendChild(tagsRow);

  const footer = document.createElement('div');
  footer.className = 'card-footer';
  const btn = document.createElement('button');
  btn.className = 'btn-outline';
  btn.textContent = '查看全部小类';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    window.location.href = `/category.html?slug=${encodeURIComponent(cat.slug)}`;
  });
  footer.appendChild(btn);

  card.appendChild(header);
  card.appendChild(body);
  card.appendChild(footer);

  card.addEventListener('click', () => {
    window.location.href = `/category.html?slug=${encodeURIComponent(cat.slug)}`;
  });

  return card;
}

function loadMainCategories() {
  const container = $('homepage-main-categories');
  if (!container) return;
  STATIC_MAIN_CATEGORIES.forEach((cat) => {
    container.appendChild(createMainCategoryCard(cat));
  });
}

/* -----------------------------------
   精选推荐工具
----------------------------------- */

function createFeaturedToolCard(tool) {
  const card = document.createElement('article');
  card.className = 'card';

  const header = document.createElement('div');
  header.className = 'card-header';

  const icon = document.createElement('div');
  icon.className = 'card-icon';
  icon.textContent = '🧩';

  const titleBox = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = tool.name || '未命名工具';

  const subtitle = document.createElement('div');
  subtitle.className = 'card-subtitle';
  subtitle.textContent =
    tool.description || '一款实用的 AI 工具，适合持续使用与深度集成。';

  titleBox.appendChild(title);
  titleBox.appendChild(subtitle);
  header.appendChild(icon);
  header.appendChild(titleBox);

  const body = document.createElement('div');
  body.className = 'card-body';

  const tags = document.createElement('div');
  tags.className = 'card-tags';
  const tag = document.createElement('span');
  tag.className = 'card-tag';
  tag.textContent = 'AI 工具';
  tags.appendChild(tag);
  body.appendChild(tags);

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
  card.appendChild(body);
  card.appendChild(footer);

  card.addEventListener('click', () => {
    window.location.href = `/tool.html?slug=${encodeURIComponent(tool.slug)}`;
  });

  return card;
}

async function loadFeaturedTools() {
  const container = $('featured-tools');
  if (!container) return;
  try {
    const data = await fetchJson('/recommendations');
    const recs = data.recommendations || [];

    if (!recs.length) {
      container.textContent = '精选推荐工具将在这里展示。';
      return;
    }

    recs.forEach((tool) => {
      container.appendChild(createFeaturedToolCard(tool));
    });
  } catch (err) {
    console.error('加载精选工具失败', err);
    container.textContent = '加载精选推荐时出现问题，请稍后重试。';
  }
}

/* -----------------------------------
   最新文章
----------------------------------- */

function createArticleCard(article) {
  const card = document.createElement('article');
  card.className = 'card';

  const header = document.createElement('div');
  header.className = 'card-header';

  const icon = document.createElement('div');
  icon.className = 'card-icon';
  icon.textContent = '📘';

  const textBox = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = article.title || '未命名文章';

  const subtitle = document.createElement('div');
  subtitle.className = 'card-subtitle';
  subtitle.textContent =
    article.summary || '一篇关于如何在真实场景下使用 AI 的文章。';

  textBox.appendChild(title);
  textBox.appendChild(subtitle);
  header.appendChild(icon);
  header.appendChild(textBox);

  const footer = document.createElement('div');
  footer.className = 'card-footer';

  const btn = document.createElement('button');
  btn.className = 'btn-outline';
  btn.textContent = '阅读文章';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    window.location.href = `/article.html?slug=${encodeURIComponent(article.slug)}`;
  });

  footer.appendChild(btn);

  card.appendChild(header);
  card.appendChild(footer);

  card.addEventListener('click', () => {
    window.location.href = `/article.html?slug=${encodeURIComponent(article.slug)}`;
  });

  return card;
}

async function loadLatestArticles() {
  const container = $('latest-articles');
  if (!container) return;

  try {
    const data = await fetchJson('/articles');
    const articles = data.articles || [];
    const latest = articles.slice(0, 6);

    if (!latest.length) {
      container.textContent = '文章内容正在准备中。';
      return;
    }

    latest.forEach((article) => {
      container.appendChild(createArticleCard(article));
    });
  } catch (err) {
    console.error('加载文章失败', err);
    container.textContent = '加载文章时出现问题，请稍后重试。';
  }
}

/* -----------------------------------
   专题入口
----------------------------------- */

const STATIC_TOPICS = [
  {
    slug: 'beginners',
    title: 'AI 初学者专区',
    description: '零基础，从概念、案例到工具选择，帮你完成从“好奇”到“会用”的跨越。',
    icon: '🌱',
  },
  {
    slug: 'creators',
    title: '创作者与设计师专区',
    description: '为写作者、设计师与内容创作者准备的 AI 工作流与工具组合思路。',
    icon: '🎭',
  },
  {
    slug: 'developers',
    title: '开发者与工程师专区',
    description: '面向程序员与技术团队，从代码生成到部署运维的 AI 能力地图。',
    icon: '💻',
  },
  {
    slug: 'business',
    title: '企业与团队应用专区',
    description: '帮助企业与团队理解如何用 AI 提升效率，而不是增加复杂度。',
    icon: '🏢',
  },
];

function createTopicCard(topic) {
  const card = document.createElement('article');
  card.className = 'card';

  const header = document.createElement('div');
  header.className = 'card-header';

  const icon = document.createElement('div');
  icon.className = 'card-icon';
  icon.textContent = topic.icon || '📌';

  const textBox = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = topic.title;

  const subtitle = document.createElement('div');
  subtitle.className = 'card-subtitle';
  subtitle.textContent = topic.description;

  textBox.appendChild(title);
  textBox.appendChild(subtitle);
  header.appendChild(icon);
  header.appendChild(textBox);

  const footer = document.createElement('div');
  footer.className = 'card-footer';
  const btn = document.createElement('button');
  btn.className = 'btn-outline';
  btn.textContent = '进入专题';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    window.location.href = `/topic.html?slug=${encodeURIComponent(topic.slug)}`;
  });

  footer.appendChild(btn);

  card.appendChild(header);
  card.appendChild(footer);

  card.addEventListener('click', () => {
    window.location.href = `/topic.html?slug=${encodeURIComponent(topic.slug)}`;
  });

  return card;
}

function loadHomepageTopics() {
  const container = $('homepage-topics');
  if (!container) return;
  STATIC_TOPICS.forEach((t) => container.appendChild(createTopicCard(t)));
}

/* -----------------------------------
   未来功能规划
----------------------------------- */

const FUTURE_FEATURES = [
  {
    title: 'AI 工作流 Workflows',
    description: '将多个 AI 工具与步骤串联成自动化工作流，一键执行复杂任务的能力规划。',
    icon: '🔗',
  },
  {
    title: '提示词库 Prompt Library',
    description: '为常见场景准备可复用的 Prompt 模板，降低使用门槛，提升输出质量的规划。',
    icon: '🧾',
  },
  {
    title: '企业服务 For Business',
    description: '为团队与企业提供工具选型、培训与集成建议的专业服务方向规划。',
    icon: '🏢',
  },
];

function createFutureFeatureCard(feature) {
  const card = document.createElement('article');
  card.className = 'card';

  const header = document.createElement('div');
  header.className = 'card-header';

  const icon = document.createElement('div');
  icon.className = 'card-icon';
  icon.textContent = feature.icon;

  const textBox = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = feature.title;

  const subtitle = document.createElement('div');
  subtitle.className = 'card-subtitle';
  subtitle.textContent = feature.description;

  textBox.appendChild(title);
  textBox.appendChild(subtitle);
  header.appendChild(icon);
  header.appendChild(textBox);

  card.appendChild(header);

  return card;
}

function loadFutureFeatures() {
  const container = $('future-features');
  if (!container) return;
  FUTURE_FEATURES.forEach((f) => container.appendChild(createFutureFeatureCard(f)));
}

/* -----------------------------------
   初始化（首页）
----------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupHeader();
  setupModal();
  setFooterYear();

  loadMainCategories();
  loadFeaturedTools();
  loadLatestArticles();
  loadHomepageTopics();
  loadFutureFeatures();

  /* -----------------------------------
     首页搜索体验增强补丁（新增）
     起始位置
  ----------------------------------- */
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  if (searchInput && searchResults) {
    // 输入为空时隐藏结果
    searchInput.addEventListener('input', () => {
      if (!searchInput.value.trim()) {
        searchResults.innerHTML = '';
      }
    });

    // 搜索结果更新后自动滚动
    const observer = new MutationObserver(() => {
      if (searchResults.innerHTML.trim()) {
        searchResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    observer.observe(searchResults, { childList: true });
  }
  /* -----------------------------------
     首页搜索体验增强补丁（结束位置）
  ----------------------------------- */

});
