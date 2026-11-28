import { views } from './views.js';

class ArunikaApp {
  constructor() {
    this.state = {
      economy: { sectorMode: 'share' },
      prices: { selectedYear: '2024' },
      regions: { search: '', sortBy: 'name', sortDir: 'asc', selectedProvince: null }
    };
    this.init();
  }

  init() {
    window.addEventListener('hashchange', () => this.render());
    window.addEventListener('DOMContentLoaded', () => this.render());
    // Also render immediately in case DOMContentLoaded already fired
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      this.render();
    }

    // Global event delegation for clicks & inputs
    document.addEventListener('click', (e) => this.handleClick(e));
    document.addEventListener('input', (e) => this.handleInput(e));
  }

  getRoute() {
    const hash = window.location.hash || '#/';
    const path = hash.replace(/^#/, '');
    return path;
  }

  render() {
    window.__shotReady = false;
    const path = this.getRoute();
    const container = document.getElementById('app-content');
    if (!container) return;

    // Update active nav links
    document.querySelectorAll('.bps-nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${path}` || (path === '' && href === '#/')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    let html = '';
    if (path === '/' || path === '') {
      html = views.overview();
    } else if (path === '/population') {
      html = views.population();
    } else if (path === '/economy') {
      html = views.economy(this.state.economy);
    } else if (path === '/labour') {
      html = views.labour();
    } else if (path === '/prices') {
      html = views.prices(this.state.prices);
    } else if (path === '/regions') {
      html = views.regions(this.state.regions);
    } else if (path === '/sources') {
      html = views.sources();
    } else {
      html = views.notFound();
    }

    container.innerHTML = html;

    // Scroll to top on navigation
    window.scrollTo(0, 0);

    // Mark ready for screenshotting
    setTimeout(() => {
      window.__shotReady = true;
    }, 50);
  }

  handleClick(e) {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.getAttribute('data-action');

    if (action === 'set-sector-mode') {
      const mode = target.getAttribute('data-mode');
      this.state.economy.sectorMode = mode;
      this.render();
    } else if (action === 'select-year') {
      const year = target.getAttribute('data-year');
      this.state.prices.selectedYear = year;
      this.render();
    } else if (action === 'sort') {
      const col = target.getAttribute('data-col');
      if (this.state.regions.sortBy === col) {
        this.state.regions.sortDir = this.state.regions.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        this.state.regions.sortBy = col;
        this.state.regions.sortDir = 'asc';
      }
      this.render();
    } else if (action === 'open-province') {
      const name = target.getAttribute('data-name');
      this.state.regions.selectedProvince = name;
      this.render();
    } else if (action === 'close-modal') {
      this.state.regions.selectedProvince = null;
      this.render();
    }
  }

  handleInput(e) {
    if (e.target && e.target.id === 'bpsSearchInput') {
      this.state.regions.search = e.target.value;
      // Re-render table part or full view without losing focus
      const path = this.getRoute();
      if (path === '/regions') {
        // preserve input focus & cursor
        const container = document.getElementById('app-content');
        // Let's re-render cleanly
        const scrollTop = window.scrollY;
        container.innerHTML = views.regions(this.state.regions);
        window.scrollTo(0, scrollTop);
        const newInput = document.getElementById('bpsSearchInput');
        if (newInput) {
          newInput.focus();
          newInput.selectionStart = newInput.selectionEnd = newInput.value.length;
        }
      }
    }
  }
}

new ArunikaApp();
