const btnEn = document.getElementById('btn-en');
const btnZh = document.getElementById('btn-zh');

function updateButtons(lang) {
  if (btnEn && btnZh) {
    btnEn.setAttribute('aria-pressed', lang === 'en');
    btnZh.setAttribute('aria-pressed', lang === 'zh');
  }
}

function setLanguage(lang) {
  localStorage.setItem('language', lang);
  updateButtons(lang);

  // Swap all bilingual text elements on the page
  const elements = document.querySelectorAll('[data-en]');
  elements.forEach(function (element) {
    element.textContent = element.getAttribute('data-' + lang);
  });

  // Update HTML lang attribute and Chinese font-size class
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  document.body.classList.toggle('chinese-mode', lang === 'zh');
}

// Apply saved language immediately when the page loads
const saved = localStorage.getItem('language') || 'en';
setLanguage(saved);

if (btnEn && btnZh) {
  btnEn.addEventListener('click', () => setLanguage('en'));
  btnZh.addEventListener('click', () => setLanguage('zh'));
}