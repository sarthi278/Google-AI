/* ============================================
   CivicPulse — Client-Side Router
   ============================================ */

import { store, bus } from './state.js';

const routes = new Map();
let currentCleanup = null;

/**
 * Register a route
 */
export function registerRoute(path, renderFn) {
  routes.set(path, renderFn);
}

/**
 * Navigate to a page
 */
export function navigateTo(path) {
  if (store.get('currentPage') === path) return;
  
  const contentEl = document.getElementById('page-content');
  if (!contentEl) return;

  // Cleanup previous page
  if (currentCleanup && typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  // Fade out
  contentEl.style.opacity = '0';
  contentEl.style.transform = 'translateY(8px)';

  setTimeout(() => {
    store.set('currentPage', path);
    
    const renderFn = routes.get(path);
    if (renderFn) {
      contentEl.innerHTML = '';
      currentCleanup = renderFn(contentEl);
    } else {
      contentEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <h3>Page not found</h3>
          <p style="color: var(--text-muted); margin-top: var(--space-2);">The page "${path}" doesn't exist.</p>
        </div>
      `;
    }

    // Fade in
    requestAnimationFrame(() => {
      contentEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      contentEl.style.opacity = '1';
      contentEl.style.transform = 'translateY(0)';
    });

    // Update active nav item
    bus.emit('route:changed', path);
  }, 150);
}

/**
 * Initialize router
 */
export function initRouter() {
  // Set initial styles for page content
  const contentEl = document.getElementById('page-content');
  if (contentEl) {
    contentEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  }

  // Load initial route
  const initialPage = store.get('currentPage') || 'dashboard';
  const renderFn = routes.get(initialPage);
  if (renderFn && contentEl) {
    currentCleanup = renderFn(contentEl);
    bus.emit('route:changed', initialPage);
  }
}
