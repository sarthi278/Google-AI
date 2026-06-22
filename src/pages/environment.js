/* ============================================
   CivicPulse — Environment Page
   ============================================ */

import { getEnvironmentData } from '../data/datasets.js';
import { renderMetricGrid } from '../components/metric-card.js';
import { renderChartCard, createChart } from '../components/chart-card.js';
import { icon, icons, chartColors, createChartGradient, formatNumber } from '../utils/helpers.js';

export function renderEnvironment(container) {
  const data = getEnvironmentData();
  
  container.innerHTML = `
    <div class="page-header">
      <h1>Environment & Climate</h1>
      <p>Air quality, carbon tracking, and urban sustainability</p>
    </div>

    <!-- AI Insight Banner -->
    <div class="insight-card" style="margin-bottom: var(--space-6); background: linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(6,182,212,0.05) 100%); border-color: rgba(16,185,129,0.2);">
      <div class="insight-card-header">
        <div class="insight-card-ai-badge" style="background: rgba(16,185,129,0.2); color: var(--color-success-400);">
          ${icon(icons.sparkles, 14)} EMISSIONS OPTIMIZATION
        </div>
      </div>
      <h3 style="font-size: var(--text-md); margin-bottom: var(--space-2);">Carbon Target on Track</h3>
      <p>Emissions are currently trending 12% below our annual target. Expanding the "Green Roof" initiative to 14 municipal buildings in the Downtown Core could accelerate this to 15% and reduce localized urban heat by an estimated 1.8°C.</p>
      <div style="margin-top: var(--space-4); display: flex; gap: var(--space-2);">
        <button class="btn btn-primary btn-sm" style="background: var(--gradient-success); box-shadow: 0 4px 12px rgba(16,185,129,0.3);">View Initiative Proposal</button>
      </div>
    </div>

    <!-- Metrics -->
    ${renderMetricGrid([
      { title: 'Air Quality Index', value: data.metrics.aqi, trend: -5, trendDirection: 'down', iconName: 'wind', color: data.metrics.aqi > 50 ? 'warning' : 'success' },
      { title: 'YTD Carbon Emissions', value: data.metrics.carbonEmissions.toFixed(1), suffix: 'M t', trend: -12, trendDirection: 'down', iconName: 'cloud', color: 'success' },
      { title: 'Green Space Coverage', value: data.metrics.greenCoverage.toFixed(1), suffix: '%', trend: 1.2, trendDirection: 'up', iconName: 'leaf', color: 'primary' },
      { title: 'Trees Planted', value: formatNumber(data.metrics.treesCovered), iconName: 'target', color: 'accent' }
    ])}

    <!-- Main Charts -->
    <div class="grid grid-cols-2" style="margin-top: var(--space-6);">
      ${renderChartCard({ id: 'aqi-chart', title: 'AQI Components (30d)', size: 'lg' })}
      ${renderChartCard({ id: 'carbon-chart', title: 'Carbon Emissions vs Target', size: 'lg' })}
    </div>
  `;

  setTimeout(() => {
    // AQI Chart
    const ctxAqi = document.getElementById('aqi-chart')?.getContext('2d');
    if (ctxAqi) {
      createChart('aqi-chart', {
        type: 'line',
        data: {
          labels: data.aqiTrend.labels,
          datasets: [
            {
              label: 'PM 2.5',
              data: data.aqiTrend.pm25,
              borderColor: chartColors.warning.line,
              backgroundColor: createChartGradient(ctxAqi, chartColors.warning.fillHover, 'transparent'),
              fill: true,
              tension: 0.4
            },
            {
              label: 'PM 10',
              data: data.aqiTrend.pm10,
              borderColor: chartColors.primary.line,
              fill: false,
              tension: 0.4
            },
            {
              label: 'Ozone',
              data: data.aqiTrend.ozone,
              borderColor: chartColors.info.line,
              fill: false,
              borderDash: [5, 5],
              tension: 0.4
            }
          ]
        },
        options: {
          plugins: { legend: { display: true, position: 'bottom' } }
        }
      });
    }

    // Carbon Tracking Chart (Bar + Line)
    const ctxCarbon = document.getElementById('carbon-chart')?.getContext('2d');
    if (ctxCarbon) {
      createChart('carbon-chart', {
        type: 'bar',
        data: {
          labels: data.carbonTracking.labels,
          datasets: [
            {
              type: 'line',
              label: 'Target Trajectory',
              data: data.carbonTracking.target,
              borderColor: chartColors.success.line,
              borderWidth: 2,
              borderDash: [5, 5],
              fill: false,
              tension: 0.1
            },
            {
              type: 'bar',
              label: 'Actual Emissions',
              data: data.carbonTracking.actual,
              backgroundColor: chartColors.primary.line,
              borderRadius: 4
            }
          ]
        },
        options: {
          plugins: { legend: { display: true, position: 'bottom' } }
        }
      });
    }
  }, 0);
}
