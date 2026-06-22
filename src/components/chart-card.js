/* ============================================
   CivicPulse — Chart Card Component
   ============================================ */

import Chart from 'chart.js/auto';
import { getChartDefaults } from '../utils/helpers.js';

const chartInstances = new Map();

/**
 * Render a chart card container
 */
export function renderChartCard({ id, title, size = '', timeRange = false, delay = 0 }) {
  const sizeClass = size ? `chart-wrapper-${size}` : '';
  
  return `
    <div class="chart-card" style="animation-delay: ${delay}s;">
      <div class="chart-card-header">
        <div class="chart-card-title">${title}</div>
        ${timeRange ? `
          <div class="time-range">
            <button class="time-range-btn active" data-range="7d" data-chart="${id}">7D</button>
            <button class="time-range-btn" data-range="30d" data-chart="${id}">30D</button>
            <button class="time-range-btn" data-range="90d" data-chart="${id}">90D</button>
          </div>
        ` : ''}
      </div>
      <div class="chart-wrapper ${sizeClass}">
        <canvas id="${id}"></canvas>
      </div>
    </div>
  `;
}

/**
 * Initialize a Chart.js chart
 */
export function createChart(canvasId, config) {
  // Destroy existing instance
  destroyChart(canvasId);

  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  const defaults = getChartDefaults();

  // Deep merge config with defaults
  const mergedConfig = {
    ...config,
    options: deepMerge(defaults, config.options || {})
  };

  const chart = new Chart(ctx, mergedConfig);
  chartInstances.set(canvasId, chart);
  return chart;
}

/**
 * Destroy a chart instance
 */
export function destroyChart(canvasId) {
  const existing = chartInstances.get(canvasId);
  if (existing) {
    existing.destroy();
    chartInstances.delete(canvasId);
  }
}

/**
 * Destroy all chart instances
 */
export function destroyAllCharts() {
  chartInstances.forEach((chart, id) => {
    chart.destroy();
  });
  chartInstances.clear();
}

/**
 * Update chart data with animation
 */
export function updateChartData(canvasId, newData) {
  const chart = chartInstances.get(canvasId);
  if (!chart) return;

  if (newData.labels) chart.data.labels = newData.labels;
  if (newData.datasets) {
    newData.datasets.forEach((ds, i) => {
      if (chart.data.datasets[i]) {
        Object.assign(chart.data.datasets[i], ds);
      }
    });
  }
  chart.update('active');
}

/**
 * Create a gradient for chart fills
 */
export function createGradient(ctx, colorRgb, opacity1 = 0.3, opacity2 = 0.0) {
  const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
  gradient.addColorStop(0, colorRgb.replace(')', `, ${opacity1})`).replace('rgb', 'rgba'));
  gradient.addColorStop(1, colorRgb.replace(')', `, ${opacity2})`).replace('rgb', 'rgba'));
  return gradient;
}

/**
 * Deep merge utility
 */
function deepMerge(target, source) {
  const output = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      output[key] = source[key];
    }
  }
  return output;
}
