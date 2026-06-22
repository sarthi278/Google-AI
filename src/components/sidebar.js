/* ============================================
   CivicPulse — Sidebar Component
   ============================================ */

import { store, bus } from '../state.js';
import { icon, icons } from '../utils/helpers.js';
import { navigateTo } from '../router.js';

const navItems = [
  { section: 'Overview' },
  { id: 'dashboard', label: 'Dashboard',          icon: icons.dashboard },
  { section: 'Domains' },
  { id: 'mobility',    label: 'Urban Mobility',     icon: icons.car },
  { id: 'safety',      label: 'Public Safety',      icon: icons.shield },
  { id: 'healthcare',  label: 'Healthcare',         icon: icons.heart },
  { id: 'environment', label: 'Environment',        icon: icons.leaf },
  { id: 'energy',      label: 'Energy & Utilities',icon: icons.zap },
  { id: 'engagement',  label: 'Citizen Engagement', icon: icons.users }
];

export function initSidebar() {
  const navEl = document.getElementById('sidebar-nav');
  const sidebarEl = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('sidebar-toggle');
  
  if (!navEl) return;

  // Render nav items
  let html = '';
  navItems.forEach(item => {
    if (item.section) {
      html += `<div class="nav-section-title">${item.section}</div>`;
    } else {
      html += `
        <div class="nav-item" data-page="${item.id}">
          <span class="nav-item-icon">${icon(item.icon, 20)}</span>
          <span class="nav-item-label">${item.label}</span>
        </div>
      `;
    }
  });
  navEl.innerHTML = html;

  // Click handlers
  navEl.addEventListener('click', (e) => {
    const navItem = e.target.closest('.nav-item');
    if (navItem) {
      const page = navItem.dataset.page;
      navigateTo(page);

      // Close mobile sidebar
      if (window.innerWidth <= 768) {
        sidebarEl.classList.remove('mobile-open');
        document.getElementById('overlay')?.classList.remove('active');
      }
    }
  });

  // Toggle sidebar collapse
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const collapsed = sidebarEl.classList.toggle('collapsed');
      store.set('sidebarCollapsed', collapsed);
    });
  }

  // Update active state on route change
  bus.on('route:changed', (page) => {
    navEl.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.page === page);
    });
  });

  // Set initial active
  const currentPage = store.get('currentPage') || 'dashboard';
  navEl.querySelector(`[data-page="${currentPage}"]`)?.classList.add('active');

  // Mobile overlay
  const overlay = document.getElementById('overlay');
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebarEl.classList.remove('mobile-open');
      overlay.classList.remove('active');
    });
  }
}
