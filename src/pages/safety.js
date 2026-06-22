/* ============================================
   CivicPulse — Public Safety Page
   ============================================ */

import { getSafetyData } from '../data/datasets.js';
import { renderMetricGrid } from '../components/metric-card.js';
import { renderChartCard, createChart } from '../components/chart-card.js';
import { icon, icons, chartColors, createChartGradient } from '../utils/helpers.js';

export function renderSafety(container) {
  const data = getSafetyData();
  
  container.innerHTML = `
    <div class="page-header">
      <h1>Public Safety & Emergency Preparedness</h1>
      <p>Incident monitoring, response times, and predictive risk mapping</p>
    </div>

    <!-- Metrics -->
    ${renderMetricGrid([
      { title: 'Avg Response Time', value: data.metrics.avgResponseTime.toFixed(1), suffix: 'm', trend: -0.4, trendDirection: 'down', iconName: 'clock', color: 'success' },
      { title: 'Active Patrol Units', value: data.metrics.activePaivols, trend: 2, trendDirection: 'up', iconName: 'shield', color: 'primary' },
      { title: 'Emergency Calls (24h)', value: data.metrics.emergencyCalls, trend: 12, trendDirection: 'up', iconName: 'alertTriangle', color: 'warning' },
      { title: 'Crime Rate vs Last Month', value: Math.abs(data.metrics.crimeRateChange).toFixed(1), suffix: '%', trend: data.metrics.crimeRateChange, trendDirection: data.metrics.crimeRateChange < 0 ? 'down' : 'up', iconName: 'target', color: data.metrics.crimeRateChange < 0 ? 'success' : 'danger' }
    ])}

    <!-- Main Charts -->
    <div class="grid grid-mixed" style="margin-top: var(--space-6);">
      ${renderChartCard({ id: 'incident-trend-chart', title: 'Incident Volume & Resolution (30d)', size: 'lg' })}
      
      <div class="card">
        <div class="card-header">
          <div class="card-title">Incident Breakdown</div>
        </div>
        <div class="chart-wrapper">
          <canvas id="incident-type-chart"></canvas>
        </div>
        <div class="chart-legend" id="safety-legend" style="margin-top: var(--space-4);"></div>
      </div>
    </div>

    <!-- AI Risk Allocation -->
    <div class="card" style="margin-top: var(--space-6); background: linear-gradient(to right, var(--glass-bg), rgba(239, 68, 68, 0.05)); border-left: 3px solid var(--color-danger-500);">
      <div style="display: flex; gap: var(--space-5); align-items: flex-start;">
        <div style="background: rgba(239, 68, 68, 0.15); color: var(--color-danger-400); padding: var(--space-3); border-radius: var(--radius-md);">
          ${icon(icons.alertTriangle, 24)}
        </div>
        <div>
          <h3 style="font-family: var(--font-heading); font-size: var(--text-lg); margin-bottom: var(--space-1);">High Risk Allocation Alert</h3>
          <p style="color: var(--text-secondary); margin-bottom: var(--space-3);">AI predictive models indicate elevated risk in <strong>Industrial Park</strong> and <strong>Harbor Point</strong> for the upcoming night shift based on weekend historical patterns.</p>
          <button class="btn btn-primary btn-sm">Auto-Reallocate Patrols</button>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    // 1. Trend Line Chart
    const ctxTrend = document.getElementById('incident-trend-chart')?.getContext('2d');
    if (ctxTrend) {
      createChart('incident-trend-chart', {
        type: 'line',
        data: {
          labels: data.incidentTrend.labels,
          datasets: [
            {
              label: 'Reported Incidents',
              data: data.incidentTrend.incidents,
              borderColor: chartColors.warning.line,
              backgroundColor: createChartGradient(ctxTrend, chartColors.warning.fillHover, 'transparent'),
              fill: true,
              tension: 0.4
            },
            {
              label: 'Resolved',
              data: data.incidentTrend.resolved,
              borderColor: chartColors.success.line,
              borderDash: [5, 5],
              fill: false,
              tension: 0.4
            }
          ]
        },
        options: {
          plugins: { legend: { display: true, position: 'bottom' } }
        }
      });
    }

    // 2. Donut Chart
    const ctxType = document.getElementById('incident-type-chart')?.getContext('2d');
    if (ctxType) {
      const colors = [
        chartColors.primary.line,
        chartColors.accent.line,
        chartColors.warning.line,
        chartColors.danger.line,
        chartColors.success.line,
        chartColors.purple.line,
        '#64748b'
      ];

      createChart('incident-type-chart', {
        type: 'doughnut',
        data: {
          labels: data.incidentTypes.labels,
          datasets: [{
            data: data.incidentTypes.data,
            backgroundColor: colors,
            borderWidth: 0,
            hoverOffset: 4
          }]
        },
        options: {
          cutout: '75%',
          plugins: { legend: { display: false } }
        }
      });

      // Custom Legend
      const legendEl = document.getElementById('safety-legend');
      if (legendEl) {
        legendEl.innerHTML = data.incidentTypes.labels.slice(0, 5).map((label, i) => `
          <div class="chart-legend-item">
            <div class="chart-legend-dot" style="background: ${colors[i]}"></div>
            ${label} (${data.incidentTypes.data[i]}%)
          </div>
        `).join('');
      }
    }
  }, 0);
}
