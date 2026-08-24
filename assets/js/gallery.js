/**
 * RANA INTERIOR WORK — Gallery Filtering & Dynamic Display (Clean Space Categories & Titles)
 */

const projectData = [
  {
    id: "modern-minimalist-living-room",
    title: "Modern Minimalist Living Room",
    category: ["residential", "living", "contemporary"],
    categoryLabel: "Living Space · Lounge",
    spaceType: "Living Room",
    year: "2026",
    area: "850 sq.ft",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    link: "argora-penthouse-residence.html",
    rootLink: "projects/argora-penthouse-residence.html",
    description: "Monolithic stone feature wall, fluted oak joinery, and concealed ambient ceiling lighting."
  },
  {
    id: "bespoke-modular-kitchen",
    title: "Bespoke Modular Kitchen",
    category: ["kitchen", "residential", "modern"],
    categoryLabel: "Kitchen · Ergonomics",
    spaceType: "Modular Kitchen",
    year: "2026",
    area: "420 sq.ft",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85",
    link: "bariatu-bespoke-modular-kitchen.html",
    rootLink: "projects/bariatu-bespoke-modular-kitchen.html",
    description: "Matte acrylic slate cabinetry, quartz waterfall island, and motorized soft-close hardware."
  },
  {
    id: "master-bedroom-sanctuary",
    title: "Master Bedroom Suite",
    category: ["bedroom", "residential", "contemporary"],
    categoryLabel: "Bedroom · Luxury Suite",
    spaceType: "Master Bedroom",
    year: "2025",
    area: "650 sq.ft",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",
    link: "kanke-minimalist-master-suite.html",
    rootLink: "projects/kanke-minimalist-master-suite.html",
    description: "Acoustic fabric headboard wall, tinted glass wardrobes, and layered dimmable backlighting."
  },
  {
    id: "contemporary-lobby-foyer",
    title: "Contemporary Lobby & Foyer",
    category: ["residential", "living", "modern"],
    categoryLabel: "Entrance · Foyer",
    spaceType: "Lobby & Foyer",
    year: "2026",
    area: "320 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    link: "morabadi-contemporary-villa.html",
    rootLink: "projects/morabadi-contemporary-villa.html",
    description: "Double-height entrance, sculptural console, concealed shoe storage, and architectural profile light."
  },
  {
    id: "walkin-wardrobe-dressing",
    title: "Walk-in Wardrobe & Dressing Suite",
    category: ["bedroom", "residential", "modern"],
    categoryLabel: "Storage · Dressing",
    spaceType: "Wardrobe Suite",
    year: "2025",
    area: "380 sq.ft",
    image: "https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=1200&q=85",
    link: "kanke-minimalist-master-suite.html",
    rootLink: "projects/kanke-minimalist-master-suite.html",
    description: "Tinted glass wardrobe shutters, sensor-activated interior lighting, and dedicated vanity mirror."
  },
  {
    id: "executive-office-workspace",
    title: "Executive Workspace & Studio",
    category: ["commercial", "office", "modern"],
    categoryLabel: "Commercial · Workspace",
    spaceType: "Office Studio",
    year: "2025",
    area: "1,800 sq.ft",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
    link: "doranda-executive-studio.html",
    rootLink: "projects/doranda-executive-studio.html",
    description: "Acoustic ceiling wood baffles, private director cabin, and collaborative modular workstations."
  },
  {
    id: "dining-lounge-bar",
    title: "Dining Space & Bar Lounge",
    category: ["living", "residential", "contemporary"],
    categoryLabel: "Dining · Entertainment",
    spaceType: "Dining Area",
    year: "2026",
    area: "550 sq.ft",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85",
    link: "argora-penthouse-residence.html",
    rootLink: "projects/argora-penthouse-residence.html",
    description: "Italian marble buffet top, custom fluted walnut console, and minimalist warm chandelier."
  },
  {
    id: "tv-console-fluted-wall",
    title: "TV Console & Fluted Paneling",
    category: ["living", "residential", "modern"],
    categoryLabel: "Media Unit · Living",
    spaceType: "TV Entertainment",
    year: "2026",
    area: "400 sq.ft",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
    link: "kathal-more-modern-apartment.html",
    rootLink: "projects/kathal-more-modern-apartment.html",
    description: "Concealed wire management, floating stone ledge, and vertical fluted charcoal wall cladding."
  },
  {
    id: "false-ceiling-lighting",
    title: "False Ceiling & Layered Lighting",
    category: ["living", "bedroom", "contemporary"],
    categoryLabel: "Ceiling · Lighting",
    spaceType: "False Ceiling",
    year: "2026",
    area: "750 sq.ft",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85",
    link: "morabadi-contemporary-villa.html",
    rootLink: "projects/morabadi-contemporary-villa.html",
    description: "Seamless gypsum framing with indirect 3000K warm LED illumination and magnetic track spots."
  }
];

function initGallery(containerId = 'projects-grid', isSubdir = false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const filterButtons = document.querySelectorAll('.filter-btn');

  function render(filteredProjects) {
    container.innerHTML = filteredProjects.map((p, index) => {
      const linkUrl = isSubdir ? p.link : p.rootLink;

      return `
        <article class="project-card group relative bg-neutral-900 border border-neutral-800 overflow-hidden flex flex-col transition-all duration-500 hover:border-amber-400/50 hover:shadow-2xl" data-category="${p.category.join(' ')}">
          <a href="${linkUrl}" class="block relative overflow-hidden aspect-[16/11] bg-neutral-950">
            <img 
              src="${p.image}" 
              alt="${p.title} - Rana Interior Work" 
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
            
            <div class="absolute top-4 left-4 z-10">
              <span class="inline-block px-3.5 py-1.5 bg-black/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-amber-200 tracking-wider">
                ${p.spaceType}
              </span>
            </div>

            <div class="absolute bottom-4 right-4 z-10 opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <span class="inline-flex items-center justify-center w-10 h-10 bg-amber-500 text-neutral-950 font-bold rounded-none">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
              </span>
            </div>
          </a>

          <div class="p-6 md:p-8 flex-1 flex flex-col justify-between bg-neutral-900 text-center">
            <div>
              <div class="text-xs text-amber-400/90 font-mono tracking-wider mb-2 uppercase font-semibold">
                ${p.categoryLabel}
              </div>
              <h3 class="text-2xl md:text-3xl font-serif font-bold text-white group-hover:text-amber-300 transition-colors duration-300 mb-3">
                <a href="${linkUrl}">${p.title}</a>
              </h3>
              <p class="text-neutral-400 text-sm leading-relaxed mb-6 font-light">
                ${p.description}
              </p>
            </div>
            
            <div class="pt-4 border-t border-neutral-800 flex items-center justify-between">
              <a href="${linkUrl}" class="inline-flex items-center text-xs font-bold tracking-wider text-amber-400 uppercase group-hover:text-amber-300">
                View Design Details
                <svg class="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </a>
              <span class="text-xs text-neutral-400 font-mono font-medium">${p.area}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Initial render
  render(projectData);

  // Filter button events
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        render(projectData);
      } else {
        const filtered = projectData.filter(p => p.category.includes(filter));
        render(filtered);
      }
    });
  });
}
