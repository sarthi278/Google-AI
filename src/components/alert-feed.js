/* ============================================
   CivicPulse — Alert Feed Component
   ============================================ */

import { store, bus } from '../state.js';
import { timeAgo } from '../utils/helpers.js';

/**
 * Render an alert feed from data
 */
export function renderAlertFeed(alerts, maxItems = 6) {
  const items = alerts.slice(0, maxItems);
  
  const iconMap = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    danger: '🚨'
  };

  return `
    <div class="alert-feed">
      ${items.map((alert, i) => `
        <div class="alert alert-${alert.type}" style="animation-delay: ${i * 0.06}s;">
          <span class="alert-icon">${iconMap[alert.type] || 'ℹ️'}</span>
          <div class="alert-content">
            <div class="alert-title">${alert.title}</div>
            <div class="alert-message">${alert.message}</div>
            <div class="alert-time">${alert.time || timeAgo(alert.timestamp)}</div>
          </div>
          ${alert.domain ? `<span class="badge badge-${alert.type === 'danger' ? 'danger' : alert.type === 'warning' ? 'warning' : 'info'}" style="flex-shrink: 0; align-self: flex-start;">${alert.domain}</span>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Create a live alert feed that updates automatically
 */
export function createLiveAlertFeed(containerId) {
  const render = () => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const alerts = store.get('alerts') || [];
    if (alerts.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="padding: var(--space-6);">
          <div style="font-size: 32px; margin-bottom: var(--space-2);">🔔</div>
          <p style="color: var(--text-muted); font-size: var(--text-sm);">No recent alerts</p>
        </div>
      `;
      return;
    }

    container.innerHTML = renderAlertFeed(alerts.map(a => ({
      ...a,
      time: timeAgo(a.timestamp)
    })));
  };

  render();
  return store.on('alerts', render);
}
