/* ============================================
   CivicPulse — Healthcare Page
   ============================================ */

import { getHealthcareData } from '../data/datasets.js';
import { renderMetricGrid } from '../components/metric-card.js';
import { renderChartCard, createChart } from '../components/chart-card.js';
import { icon, icons, chartColors, createChartGradient } from '../utils/helpers.js';

export function renderHealthcare(container) {
  const data = getHealthcareData();
  
  container.innerHTML = `
    <div class="page-header">
      <h1>Healthcare & Community Wellness</h1>
      <p>Hospital capacity, disease surveillance, and predictive care</p>
    </div>

    <!-- AI Insight Banner -->
    <div class="insight-card" style="margin-bottom: var(--space-6);">
      <div class="insight-card-header">
        <div class="insight-card-ai-badge">
          ${icon(icons.sparkles, 14)} CAPACITY FORECAST
        </div>
        <span style="font-size: var(--text-xs); color: var(--text-muted);">Confidence: 88%</span>
      </div>
      <h3 style="font-size: var(--text-md); margin-bottom: var(--space-2);">ER Capacity Warning: Metro General</h3>
      <p>Metro General Hospital is currently at 94% bed occupancy. Viral surveillance models predict a 15% increase in respiratory admissions over the next 48 hours. Recommend activating overflow protocols and routing non-critical EMS to Riverside Medical Center.</p>
      <div style="margin-top: var(--space-4); display: flex; gap: var(--space-2);">
        <button class="btn btn-primary btn-sm">Issue EMS Routing Directive</button>
        <button class="btn btn-secondary btn-sm" onclick="document.getElementById('ai-toggle-btn').click();">Simulate Capacity Impact</button>
      </div>
    </div>

    <!-- Metrics -->
    ${renderMetricGrid([
      { title: 'Avg Bed Occupancy', value: data.metrics.bedOccupancy.toFixed(1), suffix: '%', trend: 2.4, trendDirection: 'up', iconName: 'activity', color: 'danger' },
      { title: 'Avg ER Wait Time', value: data.metrics.avgERWait, suffix: ' min', trend: 5, trendDirection: 'up', iconName: 'clock', color: 'warning' },
      { title: 'Vaccination Rate', value: data.metrics.vaccinationRate.toFixed(1), suffix: '%', trend: 0.5, trendDirection: 'up', iconName: 'shield', color: 'success' },
      { title: 'Telehealth Sessions', value: data.metrics.teleHealthSessions, trend: 15, trendDirection: 'up', iconName: 'heart', color: 'primary' }
    ])}

    <!-- Main Charts -->
    <div class="grid grid-mixed" style="margin-top: var(--space-6);">
      ${renderChartCard({ id: 'surveillance-chart', title: 'Disease Surveillance (30d)', size: 'lg' })}
      
      <div class="card">
        <div class="card-header">
          <div class="card-title">Hospital Status</div>
        </div>
        <div style="display: flex; flex-direction: column; gap: var(--space-4); margin-top: var(--space-2);">
          ${data.bedsByFacility.map(f => {
            const pct = (f.occupied / f.total) * 100;
            const colorClass = pct > 90 ? 'danger' : pct > 75 ? 'warning' : 'success';
            return `
              <div>
                <div style="display: flex; justify-content: space-between; font-size: var(--text-sm); margin-bottom: var(--space-1);">
                  <span style="font-weight: 500;">${f.name}</span>
                  <span style="color: var(--text-muted);">${f.occupied}/${f.total} (${pct.toFixed(0)}%)</span>
                </div>
                <div class="progress">
                  <div class="progress-bar ${colorClass}" style="width: ${pct}%"></div>
                </div>
                <div style="font-size: 11px; color: var(--text-muted); margin-top: 4px; text-align: right;">
                  ER Wait: ${f.er_wait} min
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    // Disease Surveillance Line Chart
    const ctxTrend = document.getElementById('surveillance-chart')?.getContext('2d');
    if (ctxTrend) {
      createChart('surveillance-chart', {
        type: 'line',
        data: {
          labels: data.diseaseSurveillance.labels,
          datasets: [
            {
              label: 'Seasonal Flu Cases',
              data: data.diseaseSurveillance.flu,
              borderColor: chartColors.warning.line,
              backgroundColor: createChartGradient(ctxTrend, chartColors.warning.fillHover, 'transparent'),
              fill: true,
              tension: 0.4
            },
            {
              label: 'COVID-19 Metrics',
              data: data.diseaseSurveillance.covid,
              borderColor: chartColors.primary.line,
              fill: false,
              tension: 0.4
            },
            {
              label: 'Gastrointestinal',
              data: data.diseaseSurveillance.gastro,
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
  }, 0);
}
