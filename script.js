// --- MOCK DATABASE (PLACEHOLDERS) ---
const db = {
  stories: [
    { id: 1, name: "Lorem Ipsum", role: "Consectetur Adipiscing", area: "category1" },
    { id: 2, name: "Dolor Sit", role: "Eiusmod Tempor", area: "category2" },
    { id: 3, name: "Amet Aute", role: "Irure Dolor", area: "category3" },
    { id: 4, name: "Incididunt Ut", role: "Labore et Dolore", area: "category1" },
    { id: 5, name: "Magna Aliqua", role: "Ut Enim Ad", area: "category2" },
    { id: 6, name: "Minim Veniam", role: "Quis Nostrud", area: "category3" }
  ],
  groups: [
    { id: 1, name: "Ipsum Group", type: "type1", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { id: 2, name: "Dolor Network", type: "type2", desc: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
    { id: 3, name: "Amet Community", type: "type1", desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco." },
    { id: 4, name: "Consectetur Hub", type: "type2", desc: "Duis aute irure dolor in reprehenderit in voluptate velit." }
  ],
  chartData: [
    { label: "Category A", value: 35 },
    { label: "Category B", value: 20 },
    { label: "Category C", value: 45 }
  ]
};

// --- CORE FUNCTIONS ---

function initScrollAnimations() {
  document.querySelectorAll('.section-header, .card, .cta-box, .stat-box').forEach(el => {
    el.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function animateCount(id, target, duration = 1500) {
  const el = document.getElementById(id);
  if (!el) return;
  let start = 0;
  const step = Math.max(1, Math.round(target / (duration / 16)));
  const iv = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(iv);
    } else {
      el.textContent = start;
    }
  }, 16);
}

function renderChart() {
  const chartContainer = document.getElementById('bars');
  if (!chartContainer) return;

  chartContainer.innerHTML = '';

  db.chartData.forEach(data => {
    const barWrapper = document.createElement('div');
    barWrapper.className = 'chart-bar-container';

    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    bar.title = `${data.value}%`;

    const label = document.createElement('span');
    label.className = 'chart-label';
    label.textContent = data.label;

    barWrapper.appendChild(bar);
    barWrapper.appendChild(label);
    chartContainer.appendChild(barWrapper);

    setTimeout(() => {
      bar.style.height = `${data.value}%`;
    }, 500);
  });
}

function renderStories(filterArea = 'all', searchQuery = '') {
  const grid = document.getElementById('storiesGrid');
  if (!grid) return;

  grid.innerHTML = '';

  const filtered = db.stories.filter(story => {
    const matchesArea = filterArea === 'all' || story.area === filterArea;
    const matchesSearch = story.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesArea && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="muted">Nenhum resultado encontrado.</p>';
    return;
  }

  filtered.forEach(story => {
    const card = document.createElement('article');
    card.className = 'card dynamic-item reveal active';
    card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <h4>${story.name}</h4>
                <span class="tag">${story.area}</span>
            </div>
            <p>${story.role}</p>
        `;
    grid.appendChild(card);
  });
}

function renderGroups(filterType = 'all', searchQuery = '') {
  const list = document.getElementById('groupsList');
  if (!list) return;

  list.innerHTML = '';

  const filtered = db.groups.filter(group => {
    const matchesType = filterType === 'all' || group.type === filterType;
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  if (filtered.length === 0) {
    list.innerHTML = '<p class="muted" style="margin-top:20px;">Nenhum item encontrado.</p>';
    return;
  }

  filtered.forEach(group => {
    const item = document.createElement('div');
    item.className = 'card dynamic-item';
    item.style.marginBottom = '12px';
    item.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h4 style="margin-bottom:6px;">${group.name}</h4>
                <span class="tag">${group.type}</span>
            </div>
            <p>${group.desc}</p>
        `;
    list.appendChild(item);
  });
}

// --- EVENT LISTENERS ---
window.addEventListener('componentsLoaded', () => {

  initScrollAnimations();
  renderChart();
  renderStories();
  renderGroups();

  setTimeout(() => {
    animateCount('stat1', 342);
    animateCount('stat2', 89);
    animateCount('stat3', 156);
  }, 800);

  document.addEventListener('click', (e) => {
    if (e.target.closest('#navToggle')) {
      const nav = document.getElementById('navLinks');
      nav && nav.classList.toggle('show');
    }
    if (e.target.closest('#toTop')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  window.addEventListener('scroll', () => {
    const btn = document.getElementById('toTop');
    if (btn) btn.style.display = window.scrollY > 400 ? 'block' : 'none';
  });

  const form = document.getElementById('ctaForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      alert(`Inscrição recebida para: ${email}`);
      form.reset();
    });
  }

  const storySearch = document.getElementById('storySearch');
  const storyChips = document.querySelectorAll('.filter-chips .chip');
  let currentStoryFilter = 'all';

  if (storySearch) {
    storySearch.addEventListener('input', (e) => renderStories(currentStoryFilter, e.target.value));
  }

  storyChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      storyChips.forEach(c => c.classList.remove('active'));
      e.target.classList.add('active');
      currentStoryFilter = e.target.getAttribute('data-area');
      renderStories(currentStoryFilter, storySearch ? storySearch.value : '');
    });
  });

  const groupSearch = document.getElementById('groupSearch');
  const groupType = document.getElementById('groupType');

  if (groupSearch && groupType) {
    const updateGroups = () => renderGroups(groupType.value, groupSearch.value);
    groupSearch.addEventListener('input', updateGroups);
    groupType.addEventListener('change', updateGroups);
  }
});