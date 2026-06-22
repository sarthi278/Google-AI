/* ============================================
   CivicPulse — Citizen Engagement Page
   ============================================ */

import { getEngagementData } from '../data/datasets.js';
import { renderMetricGrid } from '../components/metric-card.js';
import { renderChartCard, createChart } from '../components/chart-card.js';
import { icon, icons, chartColors, createChartGradient, formatPercent } from '../utils/helpers.js';

export function renderEngagement(container) {
  const data = getEngagementData();
  
  container.innerHTML = `
    <div class="page-header">
      <h1>Citizen Engagement & Services</h1>
      <p>Public feedback, service requests, and sentiment analysis</p>
    </div>

    <!-- AI Insight Banner -->
    <div class="insight-card" style="margin-bottom: var(--space-6); background: linear-gradient(135deg, rgba(6,182,212,0.08) 0%, rgba(167,139,250,0.05) 100%); border-color: rgba(6,182,212,0.2);">
      <div class="insight-card-header">
        <div class="insight-card-ai-badge" style="background: rgba(6,182,212,0.2); color: var(--color-accent-400);">
          ${icon(icons.sparkles, 14)} SENTIMENT ANALYSIS
        </div>
      </div>
      <h3 style="font-size: var(--text-md); margin-bottom: var(--space-2);">Public Sentiment Shift: Parks & Rec</h3>
      <p>NLP analysis of 1,240 recent feedback submissions shows a 340% increase in positive sentiment regarding the new Greenwood Heights trail renovation. Analyzing the keywords, citizens are highly requesting similar lighting upgrades in Sunset Gardens.</p>
      <div style="margin-top: var(--space-4); display: flex; gap: var(--space-2);">
        <button class="btn btn-primary btn-sm" style="background: var(--gradient-accent);">View NLP Report</button>
      </div>
    </div>

    <!-- Metrics -->
    ${renderMetricGrid([
      { title: 'Avg Satisfaction Score', value: data.metrics.satisfactionScore.toFixed(1), suffix: '/5', trend: 0.2, trendDirection: 'up', iconName: 'heart', color: 'accent' },
      { title: 'Open Service Requests', value: data.metrics.openRequests, trend: -12, trendDirection: 'down', iconName: 'clipboard', color: 'primary' },
      { title: 'Avg Resolution Time', value: data.metrics.avgResolutionTime.toFixed(1), suffix: 'd', trend: -0.8, trendDirection: 'down', iconName: 'clock', color: 'success' },
      { title: 'Digital Service Adoption', value: data.metrics.digitalAdoption.toFixed(1), suffix: '%', trend: 5.4, trendDirection: 'up', iconName: 'users', color: 'info' }
    ])}

    <!-- Main Charts -->
    <div class="grid grid-mixed" style="margin-top: var(--space-6);">
      ${renderChartCard({ id: 'request-volume-chart', title: 'Service Request Volume (30d)', size: 'lg' })}
      
      <div class="card">
        <div class="card-header">
          <div class="card-title">Current Sentiment</div>
        </div>
        <div class="chart-wrapper">
          <canvas id="sentiment-chart"></canvas>
        </div>
        <div class="chart-legend" id="sentiment-legend" style="margin-top: var(--space-4); justify-content: center;"></div>
      </div>
    </div>

    <!-- Satisfaction by Service -->
    <div class="card" style="margin-top: var(--space-6);">
      <div class="card-header">
        <div class="card-title">Satisfaction by Department</div>
      </div>
      <div class="grid grid-cols-2" style="gap: var(--space-5);">
        ${data.satisfactionByService.map(dept => {
          const pct = (dept.score / 5) * 100;
          const colorClass = pct > 80 ? 'success' : pct > 60 ? 'warning' : 'danger';
          return `
            <div style="padding: var(--space-3); background: rgba(99,102,241,0.03); border-radius: var(--radius-md); border: 1px solid rgba(99,102,241,0.08);">
              <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-2);">
                <span style="font-weight: 500; font-size: var(--text-sm);">${dept.name}</span>
                <span style="font-weight: 600; color: var(--text-primary);">${dept.score.toFixed(1)} <span style="color: var(--text-muted); font-weight: normal; font-size: var(--text-xs);">/ 5.0</span></span>
              </div>
              <div class="progress" style="height: 8px;">
                <div class="progress-bar ${colorClass}" style="width: ${pct}%"></div>
              </div>
              <div style="font-size: 11px; color: var(--text-muted); margin-top: var(--space-2);">
                Based on ${dept.responses.toLocaleString()} recent responses
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  setTimeout(() => {
    // 1. Request Volume Chart
    const ctxVol = document.getElementById('request-volume-chart')?.getContext('2d');
    if (ctxVol) {
      createChart('request-volume-chart', {
        type: 'bar',
        data: {
          labels: data.requestVolume.labels,
          datasets: [
            {
              label: 'New Requests',
              data: data.requestVolume.opened,
              backgroundColor: chartColors.primary.line,
              borderRadius: 4
            },
            {
              label: 'Resolved',
              data: data.requestVolume.resolved,
              backgroundColor: chartColors.success.line,
              borderRadius: 4
            }
          ]
        },
        options: {
          plugins: { legend: { display: true, position: 'bottom' } },
          scales: { x: { stacked: false }, y: { stacked: false } }
        }
      });
    }

    // 2. Sentiment Doughnut
    const ctxSent = document.getElementById('sentiment-chart')?.getContext('2d');
    if (ctxSent) {
      const colors = [
        chartColors.success.line, // Positive
        chartColors.warning.line, // Neutral
        chartColors.danger.line   // Negative
      ];

      createChart('sentiment-chart', {
        type: 'doughnut',
        data: {
          labels: ['Positive', 'Neutral', 'Negative'],
          datasets: [{
            data: [data.sentimentAnalysis.positive, data.sentimentAnalysis.neutral, data.sentimentAnalysis.negative],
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
      const legendEl = document.getElementById('sentiment-legend');
      if (legendEl) {
        legendEl.innerHTML = ['Positive', 'Neutral', 'Negative'].map((label, i) => `
          <div class="chart-legend-item">
            <div class="chart-legend-dot" style="background: ${colors[i]}"></div>
            ${label}
          </div>
        `).join('');
      }
    }
  }, 0);
}
