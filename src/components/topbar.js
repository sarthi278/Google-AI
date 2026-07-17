/* ============================================
   CivicPulse — Topbar Component
   ============================================ */

import { store, bus } from '../state.js';
import { icon, icons, getCurrentTime, getFormattedDate } from '../utils/helpers.js';

export function initTopbar() {
  const topbar = document.getElementById('topbar');
  if (!topbar) return;

  topbar.innerHTML = `
    <button id="mobile-menu-btn" class="btn-ghost btn-icon mobile-menu-btn" aria-label="Menu">
      ${icon(icons.menu, 20)}
    </button>

    <div class="search-input">
      ${icon(icons.search, 16)}
      <input type="text" id="global-search" placeholder="Search insights, data, or ask AI..." aria-label="Search" />
    </div>

    <div style="flex: 1;"></div>

    <div class="topbar-info" style="display: flex; align-items: center; gap: var(--space-4);">
      <span class="topbar-time" id="topbar-time" style="font-size: var(--text-sm); color: var(--text-muted); white-space: nowrap;">
        ${getFormattedDate()}
      </span>

      <div class="topbar-live-indicator" style="display: flex; align-items: center; gap: var(--space-2); padding: 4px 12px; background: rgba(16,185,129,0.1); border-radius: var(--radius-full); border: 1px solid rgba(16,185,129,0.2);">
        <div class="status-dot status-dot--online" style="width: 6px; height: 6px;"></div>
        <span style="font-size: 11px; font-weight: 600; color: var(--color-success-400); letter-spacing: 0.03em;">LIVE</span>
      </div>

      <div class="topbar-verified-source" style="display: flex; align-items: center; gap: var(--space-2); padding: 4px 12px; background: rgba(59,130,246,0.1); border-radius: var(--radius-full); border: 1px solid rgba(59,130,246,0.2);" title="Data authenticated via NIC, MoRTH, and CPCB APIs">
        ${icon(icons.shieldCheck, 14)}
        <span style="font-size: 11px; font-weight: 600; color: var(--color-primary-400); letter-spacing: 0.03em;">VERIFIED SOURCES</span>
      </div>

      <button id="notification-btn" class="btn-ghost btn-icon notification-btn" aria-label="Notifications">
        ${icon(icons.bell, 19)}
        <span class="notification-count" id="notification-count" style="display: none;">0</span>
      </button>

      <button id="ai-toggle-btn" class="btn btn-primary btn-sm" style="gap: var(--space-2);">
        ${icon(icons.sparkles, 16)}
        <span>AI Assistant</span>
      </button>

      <div class="avatar" title="Admin">A</div>
    </div>
  `;

  // Mobile menu button
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.toggle('mobile-open');
      document.getElementById('overlay')?.classList.toggle('active');
    });
    // Hide on desktop
    mobileMenuBtn.style.display = window.innerWidth > 768 ? 'none' : 'flex';
    window.addEventListener('resize', () => {
      mobileMenuBtn.style.display = window.innerWidth > 768 ? 'none' : 'flex';
    });
  }

  // AI toggle
  const aiBtn = document.getElementById('ai-toggle-btn');
  if (aiBtn) {
    aiBtn.addEventListener('click', () => {
      const isOpen = !store.get('aiPanelOpen');
      store.set('aiPanelOpen', isOpen);
      bus.emit('ai:toggle', isOpen);
    });
  }

  // Notification count
  const updateNotifCount = () => {
    const count = store.getUnreadCount();
    const badge = document.getElementById('notification-count');
    if (badge) {
      badge.textContent = count > 9 ? '9+' : count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  };

  store.on('notifications', updateNotifCount);

  // Global search — trigger AI on Enter
  const searchInput = document.getElementById('global-search');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        store.set('aiPanelOpen', true);
        bus.emit('ai:toggle', true);
        bus.emit('ai:query', searchInput.value.trim());
        searchInput.value = '';
      }
    });
  }

  // Update time periodically
  setInterval(() => {
    const timeEl = document.getElementById('topbar-time');
    if (timeEl) timeEl.textContent = getFormattedDate();
  }, 60000);
}
