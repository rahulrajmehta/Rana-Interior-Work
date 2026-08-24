/**
 * RANA INTERIOR WORK — Search & Command Palette (Ctrl+K)
 */

const siteSearchIndex = [
  // Core Pages
  { title: "Home — Editorial Overview", category: "Page", url: "index.html", rootUrl: "index.html" },
  { title: "Projects — Architectural Portfolio", category: "Portfolio", url: "projects/index.html", rootUrl: "projects/index.html" },
  { title: "Services — Interior Disciplines", category: "Services", url: "services/index.html", rootUrl: "services/index.html" },
  { title: "About Rana Interior Work", category: "About", url: "about.html", rootUrl: "about.html" },
  { title: "Our 6-Step Design Process", category: "Process", url: "process.html", rootUrl: "process.html" },
  { title: "Journal — Interior Publications", category: "Journal", url: "journal/index.html", rootUrl: "journal/index.html" },
  { title: "Contact & Consultation", category: "Contact", url: "contact.html", rootUrl: "contact.html" },

  // Projects
  { title: "The Argora Penthouse (Living & Dining)", category: "Case Study", url: "projects/argora-penthouse-residence.html", rootUrl: "projects/argora-penthouse-residence.html" },
  { title: "Morabadi Contemporary Villa (4BHK Architecture)", category: "Case Study", url: "projects/morabadi-contemporary-villa.html", rootUrl: "projects/morabadi-contemporary-villa.html" },
  { title: "Kathal More 3BHK Turnkey Residence", category: "Case Study", url: "projects/kathal-more-modern-apartment.html", rootUrl: "projects/kathal-more-modern-apartment.html" },
  { title: "Kanke Road Sanctuary Master Suite", category: "Case Study", url: "projects/kanke-minimalist-master-suite.html", rootUrl: "projects/kanke-minimalist-master-suite.html" },
  { title: "Bariatu Precision Modular Kitchen", category: "Case Study", url: "projects/bariatu-bespoke-modular-kitchen.html", rootUrl: "projects/bariatu-bespoke-modular-kitchen.html" },
  { title: "Doranda Creative & Executive Studio", category: "Case Study", url: "projects/doranda-executive-studio.html", rootUrl: "projects/doranda-executive-studio.html" },

  // Services
  { title: "Residential Interior Design in Ranchi", category: "Service", url: "services/residential-interior-design.html", rootUrl: "services/residential-interior-design.html" },
  { title: "Bespoke Modular Kitchens Ranchi", category: "Service", url: "services/modular-kitchen.html", rootUrl: "services/modular-kitchen.html" },
  { title: "Bedroom Interiors & Luxury Suites", category: "Service", url: "services/bedroom-interior.html", rootUrl: "services/bedroom-interior.html" },
  { title: "Living Room & TV Console Concepts", category: "Service", url: "services/living-room-interior.html", rootUrl: "services/living-room-interior.html" },
  { title: "Commercial & Office Interior Design", category: "Service", url: "services/commercial-interiors.html", rootUrl: "services/commercial-interiors.html" },

  // Journal Articles
  { title: "Modern Home Interior Ideas for Ranchi Homes (2026)", category: "Article", url: "journal/modern-home-interior-ideas-ranchi.html", rootUrl: "journal/modern-home-interior-ideas-ranchi.html" },
  { title: "Ergonomic Modular Kitchen Planning Guide", category: "Article", url: "journal/modular-kitchen-planning-guide.html", rootUrl: "journal/modular-kitchen-planning-guide.html" },
  { title: "Layered Lighting for Living Rooms Guide", category: "Article", url: "journal/living-room-lighting-ideas-guide.html", rootUrl: "journal/living-room-lighting-ideas-guide.html" },
  { title: "How to Choose Interior Finishes: Veneers & Laminates", category: "Article", url: "journal/how-to-choose-interior-finishes.html", rootUrl: "journal/how-to-choose-interior-finishes.html" },
  { title: "Maximizing Space in 2BHK & 3BHK Apartments", category: "Article", url: "journal/small-apartment-interior-ideas.html", rootUrl: "journal/small-apartment-interior-ideas.html" }
];

function initSearch(isSubdir = false) {
  const palette = document.getElementById('search-palette');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const openBtns = document.querySelectorAll('.open-search-btn');
  const closeBtn = document.getElementById('search-close-btn');

  if (!palette || !input || !results) return;

  const prefix = isSubdir ? '../' : '';

  const openSearch = () => {
    palette.classList.remove('hidden');
    palette.classList.add('flex');
    input.value = '';
    renderResults(siteSearchIndex.slice(0, 6));
    setTimeout(() => input.focus(), 50);
  };

  const closeSearch = () => {
    palette.classList.add('hidden');
    palette.classList.remove('flex');
  };

  openBtns.forEach(btn => btn.addEventListener('click', openSearch));
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  palette.addEventListener('click', (e) => {
    if (e.target === palette) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette.classList.contains('hidden') ? openSearch() : closeSearch();
    }
    if (e.key === 'Escape' && !palette.classList.contains('hidden')) {
      closeSearch();
    }
  });

  function renderResults(items) {
    if (!items.length) {
      results.innerHTML = `<div class="p-6 text-center text-neutral-400 text-sm">No design spaces or articles found matching your search.</div>`;
      return;
    }

    results.innerHTML = items.map(item => `
      <a href="${prefix}${item.url}" class="flex items-center justify-between p-3.5 hover:bg-neutral-800 transition-colors group border-b border-neutral-800/50">
        <div>
          <div class="text-sm font-medium text-neutral-200 group-hover:text-amber-300 transition-colors">${item.title}</div>
          <div class="text-xs text-neutral-500">${item.category}</div>
        </div>
        <span class="text-xs text-neutral-400 group-hover:text-amber-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </span>
      </a>
    `).join('');
  }

  input.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (!q) {
      renderResults(siteSearchIndex.slice(0, 6));
      return;
    }
    const matched = siteSearchIndex.filter(item => 
      item.title.toLowerCase().includes(q) || 
      item.category.toLowerCase().includes(q)
    );
    renderResults(matched);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Check if we are in a subdirectory like /projects/ or /services/ or /journal/
  const isSubdir = window.location.pathname.includes('/projects/') || 
                   window.location.pathname.includes('/services/') || 
                   window.location.pathname.includes('/journal/');
  initSearch(isSubdir);
});
