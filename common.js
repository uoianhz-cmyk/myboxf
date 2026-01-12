// scripts/common.js

/* -----------------------------------
   Language System
----------------------------------- */
export function getCurrentLang() {
  return localStorage.getItem('lang') || 'en';
}

export function toggleLanguage() {
  const current = getCurrentLang();
  const next = current === 'en' ? 'zh' : 'en';
  localStorage.setItem('lang', next);
  location.reload();
}

/* -----------------------------------
   Theme System (Dark / Light)
----------------------------------- */
export function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const theme = saved || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);

  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }
}

/* -----------------------------------
   Header Setup
----------------------------------- */
export function setupHeader() {
  const langBtn = document.getElementById('btn-language-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', toggleLanguage);
  }
}

/* -----------------------------------
   Footer Year
----------------------------------- */
export function setFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) {
    el.textContent = new Date().getFullYear();
  }
}

/* -----------------------------------
   Modal System
----------------------------------- */
export function setupModal() {
  const modal = document.getElementById('global-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      modal.classList.add('hidden');
    }
  });
}

export function openModal(html) {
  const modal = document.getElementById('global-modal');
  const body = document.getElementById('modal-body');

  if (!modal || !body) return;

  body.innerHTML = html;
  modal.classList.remove('hidden');
}

/* -----------------------------------
   Utility Functions
----------------------------------- */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString(getCurrentLang() === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}
