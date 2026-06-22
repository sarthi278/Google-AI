/* ============================================
   CivicPulse — Energy Page
   ============================================ */

import { getEnergyData } from '../data/datasets.js';
import { renderMetricGrid } from '../components/metric-card.js';
import { renderChartCard, createChart } from '../components/chart-card.js';
import { icon, icons, chartColors, createChartGradient } from '../utils/helpers.js';

export function renderEnergy(container) {
  const data = getEnergyData();
  
  container.innerHTML = `
    <div class="page-header">
      <h1>Energy & Smart Utilities</h1>
      <p>Grid management, renewable generation, and resource optimization</p>
    </div>

    <!-- Metrics -->
    ${renderMetricGrid([
      { title: 'Current Grid Load', value: data.metrics.gridLoad.toFixed(1), suffix: '%', trend: 4.2, trendDirection: 'up', iconName: 'activity', color: 'warning' },
      { title: 'Renewable Share', value: data.metrics.renewableShare.toFixed(1), suffix: '%', trend: 8.5, trendDirection: 'up', iconName: 'sun', color: 'success' },
      { title: 'Peak Demand', value: data.metrics.peakDemand, suffix: ' MW', trend: 2.1, trendDirection: 'up', iconName: 'zap', color: 'danger' },
      { title: 'Cost Savings (AI Optimized)', value: data.metrics.costSavings.toFixed(1), prefix: '$', suffix: 'k', trend: 15, trendDirection: 'up', iconName: 'trendingUp', color: 'primary' }
    ])}

    <!-- Main Charts -->
    <div class="grid grid-mixed" style="margin-top: var(--space-6);">
      ${renderChartCard({ id: 'grid-load-chart', title: '24h Grid Load & Generation Forecast', size: 'lg' })}
      
      <div class="card">
        <div class="card-header">
          <div class="card-title">Renewable Energy Mix</div>
        </div>
        <div class="chart-wrapper">
          <canvas id="renewable-mix-chart"></canvas>
        </div>
        <div class="chart-legend" id="energy-legend" style="margin-top: var(--space-4);"></div>
      </div>
    </div>

    <!-- AI Optimization Alerts -->
    <div class="grid grid-cols-2" style="margin-top: var(--space-6);">
      <div class="insight-card">
        <div class="insight-card-header">
          <div class="insight-card-ai-badge">
            ${icon(icons.sparkles, 14)} DEMAND RESPONSE
          </div>
        </div>
        <h3 style="font-size: var(--text-md); margin-bottom: var(--space-2);">Peak Load Shifting Opportunity</h3>
        <p>Peak demand is forecasted to hit 315 MW at 18:00 today. Activating the commercial demand response program can shift 12 MW of HVAC and non-essential lighting load to off-peak hours.</p>
        <button class="btn btn-primary btn-sm" style="margin-top: var(--space-3);">Activate Demand Response</button>
      </div>

      <div class="card" style="border-left: 3px solid var(--color-success-500);">
        <div class="card-header">
          <div class="card-title">Smart Water Grid</div>
        </div>
        <div style="display: flex; align-items: flex-start; gap: var(--space-4);">
          <div style="background: rgba(16,185,129,0.15); color: var(--color-success-400); padding: var(--space-3); border-radius: var(--radius-md);">
            ${icon(icons.droplets, 24)}
          </div>
          <div>
            <h4 style="font-weight: 600; margin-bottom: var(--space-1);">Leak Detection Active</h4>
            <p style="font-size: var(--text-sm); color: var(--text-secondary); margin-bottom: var(--space-2);">AI acoustic analysis identified a micro-leak in the Northbridge supply main, preventing an estimated 12,000 gallons of loss.</p>
            <div style="font-size: var(--text-xs); color: var(--color-success-400); font-weight: 600;">Maintenance crew dispatched • ETA 15 mins</div>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    // 1. Grid Load Chart
    const ctxLoad = document.getElementById('grid-load-chart')?.getContext('2d');
    if (ctxLoad) {
      createChart('grid-load-chart', {
        type: 'line',
        data: {
          labels: data.gridLoadByHour.labels,
          datasets: [
            {
              label: 'Total Demand (MW)',
              data: data.gridLoadByHour.demand,
              borderColor: chartColors.primary.line,
              backgroundColor: createChartGradient(ctxLoad, chartColors.primary.fillHover, 'transparent'),
              fill: true,
              tension: 0.4
            },
            {
              label: 'Renewable Output (MW)',
              data: data.gridLoadByHour.renewable,
              borderColor: chartColors.success.line,
              backgroundColor: createChartGradient(ctxLoad, chartColors.success.fillHover, 'transparent'),
              fill: true,
              tension: 0.4
            },
            {
              label: 'Grid Capacity',
              data: data.gridLoadByHour.capacity,
              borderColor: chartColors.danger.line,
              borderDash: [5, 5],
              borderWidth: 2,
              fill: false,
              pointRadius: 0,
              tension: 0
            }
          ]
        },
        options: {
          plugins: { legend: { display: true, position: 'bottom' } },
          scales: { y: { max: 110 } }
        }
      });
    }

    // 2. Renewable Mix Doughnut
    const ctxMix = document.getElementById('renewable-mix-chart')?.getContext('2d');
    if (ctxMix) {
      const colors = [
        chartColors.warning.line, // Solar
        chartColors.info.line,    // Wind
        chartColors.primary.line, // Hydro
        chartColors.success.line  // Biomass
      ];

      createChart('renewable-mix-chart', {
        type: 'doughnut',
        data: {
          labels: data.renewableMix.labels,
          datasets: [{
            data: data.renewableMix.data,
            backgroundColor: colors,
            borderWidth: 0,
            hoverOffset: 4
          }]
        },
        options: {
          cutout: '70%',
          plugins: { legend: { display: false } }
        }
      });

      // Custom Legend
      const legendEl = document.getElementById('energy-legend');
      if (legendEl) {
        legendEl.innerHTML = data.renewableMix.labels.map((label, i) => `
          <div class="chart-legend-item">
            <div class="chart-legend-dot" style="background: ${colors[i]}"></div>
            ${label} (${data.renewableMix.data[i]}%)
          </div>
        `).join('');
      }
    }
  }, 0);
}
