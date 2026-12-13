// 1. Toggle Mode Gelap / Terang dengan penyimpanan lokal
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(nextTheme);
  localStorage.setItem('portfolio-theme', nextTheme);
});

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';
}

// 2. Filter Kategori Proyek (mendukung proyek lintas kategori)
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const selected = button.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const categories = card.getAttribute('data-category').split(' ');
      const isMatch = selected === 'all' || categories.includes(selected);
      card.classList.toggle('hidden', !isMatch);
    });
  });
});