// Run after DOM loads
document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic footer year
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

  // 3. Dark mode toggle (persists with localStorage)
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('styleStudioTheme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    if (themeToggle) themeToggle.textContent = 'Light Mode';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
      localStorage.setItem('styleStudioTheme', isDark ? 'dark' : 'light');
    });
  }

  // 4. Load & filter collections from data/items.json
  const itemsGrid = document.getElementById('items-grid');
  const itemsStatus = document.getElementById('items-status');
  const searchInput = document.getElementById('search-input');
  const filterButtons = document.querySelectorAll('.filter-btn');

  let allItems = [];
  let activeCategory = 'all';

  function renderItems(items) {
    if (!itemsGrid) return;
    itemsGrid.innerHTML = '';

    if (items.length === 0) {
      if (itemsStatus) itemsStatus.textContent = 'No items match your search.';
      return;
    }

    if (itemsStatus) itemsStatus.textContent = '';

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.category}</p>
        <p class="price">${item.price}</p>
      `;
      itemsGrid.appendChild(card);
    });
  }

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const filtered = allItems.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    renderItems(filtered);
  }

  if (itemsGrid) {
    fetch('data/items.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load items.');
        return res.json();
      })
      .then((data) => {
        allItems = data;
        renderItems(allItems);
      })
      .catch(() => {
        if (itemsStatus) {
          itemsStatus.textContent = 'Could not load collections. Open with Live Server.';
        }
      });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.category;
        applyFilters();
      });
    });
  }

  // 5. Contact form validation
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = document.getElementById('service').value.trim();
      const message = document.getElementById('message').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formFeedback.className = 'form-feedback';

      if (!name || !email || !service || !message) {
        formFeedback.textContent = 'Please fill in all fields before submitting.';
        formFeedback.classList.add('error');
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.classList.add('error');
        return;
      }

      formFeedback.textContent = `Thanks, ${name}! Your message has been received.`;
      formFeedback.classList.add('success');
      contactForm.reset();
    });
  }
});