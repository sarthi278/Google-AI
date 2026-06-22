/* ============================================
   CivicPulse — Metric Card Component
   ============================================ */

import { icon, icons, formatNumber, formatCompact, formatPercent, trendIcon } from '../utils/helpers.js';

/**
 * Render a metric card
 * @param {Object} opts
 * @param {string} opts.title - Metric label
 * @param {string|number} opts.value - Display value
 * @param {string} opts.suffix - Value suffix (%, m, etc.)
 * @param {string} opts.prefix - Value prefix ($, etc.)
 * @param {number} opts.trend - Trend percentage
 * @param {string} opts.trendDirection - 'up' | 'down' | 'neutral'
 * @param {string} opts.iconName - Icon key from helpers
 * @param {string} opts.color - Color variant
 * @param {number} opts.delay - Animation delay in seconds
 */
export function renderMetricCard({
  title,
  value,
  suffix = '',
  prefix = '',
  trend = null,
  trendDirection = 'neutral',
  iconName = 'activity',
  color = 'primary',
  delay = 0
}) {
  const trendClass = trendDirection === 'up' ? 'up' : trendDirection === 'down' ? 'down' : 'neutral';
  const trendLabel = trend !== null ? `${trend > 0 ? '+' : ''}${typeof trend === 'number' ? trend.toFixed(1) : trend}%` : '';
  const trendArrow = trendDirection === 'up' ? '↑' : trendDirection === 'down' ? '↓' : '→';

  return `
    <div class="metric-card" style="animation-delay: ${delay}s;">
      <div class="metric-card-header">
        <div class="metric-card-icon ${color}">
          ${icon(icons[iconName] || icons.activity, 20)}
        </div>
        ${trend !== null ? `
          <div class="metric-card-trend ${trendClass}">
            ${trendArrow} ${trendLabel}
          </div>
        ` : ''}
      </div>
      <div class="metric-card-value">${prefix}${value}${suffix}</div>
      <div class="metric-card-label">${title}</div>
    </div>
  `;
}

/**
 * Render a row of metric cards
 */
export function renderMetricGrid(metrics) {
  return `
    <div class="grid-metrics">
      ${metrics.map((m, i) => renderMetricCard({ ...m, delay: i * 0.08 })).join('')}
    </div>
  `;
}
