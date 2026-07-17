/* ============================================
   CivicPulse — Urban Mobility Page
   ============================================ */

import { getMobilityData } from '../data/datasets.js';
import { renderMetricGrid } from '../components/metric-card.js';
import { renderChartCard, createChart } from '../components/chart-card.js';
import { icon, icons, chartColors, createChartGradient, formatNumber } from '../utils/helpers.js';

export function renderMobility(container) {
  const data = getMobilityData();
  
  container.innerHTML = `
    <div class="page-header">
      <h1>Urban Mobility & Transportation</h1>
      <p>Real-time traffic flow, transit ridership, and predictive routing</p>
    </div>

    <!-- AI Insight Banner -->
    <div class="insight-card" style="margin-bottom: var(--space-6);">
      <div class="insight-card-header">
        <div class="insight-card-ai-badge">
          ${icon(icons.sparkles, 14)} PREDICTIVE ROUTING
        </div>
        <span style="font-size: var(--text-xs); color: var(--text-muted);">Confidence: 92%</span>
      </div>
      <h3 style="font-size: var(--text-md); margin-bottom: var(--space-2);">Congestion Risk on Ring Road</h3>
      <p>Historical models and current sensor data indicate an 85% probability of severe congestion on Ring Road starting at 16:30. Recommend redirecting non-essential traffic to NH-48 via dynamic signage.</p>
      <div style="margin-top: var(--space-4); display: flex; gap: var(--space-2);">
        <button class="btn btn-primary btn-sm">Deploy Adaptive Signage</button>
        <button class="btn btn-secondary btn-sm" onclick="document.getElementById('ai-toggle-btn').click();">Ask AI for Alternatives</button>
      </div>
    </div>

    <!-- Metrics -->
    ${renderMetricGrid([
      { title: 'Traffic Congestion Index', value: data.metrics.congestionIndex.toFixed(1), suffix: '/10', trend: 4.2, trendDirection: 'up', iconName: 'car', color: 'warning' },
      { title: 'Avg Commute Time', value: data.metrics.avgCommuteTime, suffix: ' min', trend: -2.1, trendDirection: 'down', iconName: 'clock', color: 'success' },
      { title: 'Daily Transit Riders', value: formatNumber(data.metrics.transitRidership), trend: 5.4, trendDirection: 'up', iconName: 'users', color: 'primary' },
      { title: 'Parking Availability', value: data.metrics.parkingAvailability, suffix: '%', trend: -1.2, trendDirection: 'down', iconName: 'mapPin', color: 'info' }
    ])}

    <!-- Main Charts -->
    <div class="grid grid-cols-2" style="margin-top: var(--space-6);">
      ${renderChartCard({ id: 'congestion-chart', title: '24h Traffic Congestion Cycle', size: 'lg' })}
      ${renderChartCard({ id: 'transit-chart', title: 'Transit Ridership (30d)', size: 'lg' })}
    </div>

    <!-- Active Incidents Table -->
    <div class="card" style="margin-top: var(--space-6);">
      <div class="card-header">
        <div class="card-title">Top Congested Routes</div>
        <button class="btn-ghost btn-sm">View All</button>
      </div>
      <div style="overflow-x: auto;">
        <table style="width: 100%; border-collapse: collapse; text-align: left;">
          <thead>
            <tr style="border-bottom: var(--border-default); color: var(--text-muted); font-size: var(--text-xs); text-transform: uppercase;">
              <th style="padding: var(--space-3) var(--space-2);">Route</th>
              <th style="padding: var(--space-3) var(--space-2);">Status</th>
              <th style="padding: var(--space-3) var(--space-2);">Current Delay</th>
              <th style="padding: var(--space-3) var(--space-2);">Trend</th>
              <th style="padding: var(--space-3) var(--space-2);">Action</th>
            </tr>
          </thead>
          <tbody>
            ${data.topRoutes.map(r => `
              <tr style="border-bottom: 1px solid rgba(99,102,241,0.05);">
                <td style="padding: var(--space-4) var(--space-2); font-weight: 500;">${r.name}</td>
                <td style="padding: var(--space-4) var(--space-2);">
                  <span class="badge ${r.delay > 15 ? 'badge-danger' : r.delay > 8 ? 'badge-warning' : 'badge-success'}">
                    ${r.delay > 15 ? 'Severe' : r.delay > 8 ? 'Moderate' : 'Normal'}
                  </span>
                </td>
                <td style="padding: var(--space-4) var(--space-2);">${r.delay} min</td>
                <td style="padding: var(--space-4) var(--space-2);">
                  <span style="color: ${r.trend === 'up' ? 'var(--color-danger-400)' : r.trend === 'down' ? 'var(--color-success-400)' : 'var(--text-muted)'}">
                    ${r.trend === 'up' ? '↗ Increasing' : r.trend === 'down' ? '↘ Decreasing' : '→ Stable'}
                  </span>
                </td>
                <td style="padding: var(--space-4) var(--space-2);">
                  <button class="btn-secondary btn-sm" style="padding: 4px 8px; font-size: 11px;">Optimize</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  setTimeout(() => {
    // 1. Congestion Chart (Bar)
    const ctxCong = document.getElementById('congestion-chart')?.getContext('2d');
    if (ctxCong) {
      createChart('congestion-chart', {
        type: 'bar',
        data: {
          labels: data.congestionByHour.labels,
          datasets: [{
            label: 'Congestion Index',
            data: data.congestionByHour.data,
            backgroundColor: data.congestionByHour.data.map(v => 
              v > 75 ? chartColors.danger.line : 
              v > 50 ? chartColors.warning.line : 
              chartColors.primary.line
            ),
            borderRadius: 4
          }]
        },
        options: {
          scales: {
            y: { max: 100, title: { display: true, text: 'Congestion Level %' } }
          }
        }
      });
    }

    // 2. Transit Ridership Chart (Line)
    const ctxTrans = document.getElementById('transit-chart')?.getContext('2d');
    if (ctxTrans) {
      createChart('transit-chart', {
        type: 'line',
        data: {
          labels: data.transitRidership.labels,
          datasets: [
            {
              label: 'Metro',
              data: data.transitRidership.metro,
              borderColor: chartColors.primary.line,
              backgroundColor: createChartGradient(ctxTrans, chartColors.primary.fillHover, 'transparent'),
              fill: true
            },
            {
              label: 'Bus Network',
              data: data.transitRidership.bus,
              borderColor: chartColors.accent.line,
              borderDash: [5, 5],
              fill: false
            }
          ]
        },
        options: {
          plugins: { legend: { display: true, position: 'bottom' } }
        }
      });
    }
  }, 0);

  return () => {
    // Cleanup handled by router wrapper generally, but can explicit destroy if needed
  };
}
