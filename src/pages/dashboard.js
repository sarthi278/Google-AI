/* ============================================
   CivicPulse — Dashboard Page
   ============================================ */

import { store, bus } from '../state.js';
import { getDashboardData, districts } from '../data/datasets.js';
import { renderMetricGrid } from '../components/metric-card.js';
import { renderChartCard, createChart, destroyAllCharts } from '../components/chart-card.js';
import { createLiveAlertFeed } from '../components/alert-feed.js';
import { icon, icons, chartColors, getChartDefaults, animateCounter, createChartGradient } from '../utils/helpers.js';

let chartInstances = [];

export function renderDashboard(container) {
  const data = getDashboardData();
  
  container.innerHTML = `
    <div class="page-header">
      <h1>Executive Overview</h1>
      <p>Real-time intelligence across all city domains</p>
    </div>

    <!-- Top Stats Row -->
    <div class="grid grid-mixed" style="margin-bottom: var(--space-5);">
      <!-- Health Score Card -->
      <div class="card" style="display: flex; align-items: center; justify-content: space-between; padding: var(--space-6);">
        <div>
          <h2 style="font-size: var(--text-2xl); margin-bottom: var(--space-2);">City Health Score</h2>
          <p style="color: var(--text-secondary); max-width: 300px;">Composite metric based on real-time data from 8 city districts across 6 domains.</p>
          <div style="display: flex; gap: var(--space-4); margin-top: var(--space-4);">
            <div>
              <div style="font-size: var(--text-sm); color: var(--text-muted);">Total Population</div>
              <div style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); font-family: var(--font-heading);" id="dash-pop">0</div>
            </div>
            <div style="width: 1px; background: var(--border-default);"></div>
            <div>
              <div style="font-size: var(--text-sm); color: var(--text-muted);">Active Districts</div>
              <div style="font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); font-family: var(--font-heading);">8 / 8</div>
            </div>
          </div>
        </div>
        
        <div class="gauge-container">
          <div class="gauge">
            <div class="gauge-bg"></div>
            <div class="gauge-fill" id="health-gauge" style="--gauge-rotation: -180deg;"></div>
            <div class="gauge-value" id="health-score">0</div>
          </div>
          <div class="gauge-label">System Normal</div>
        </div>
      </div>

      <!-- Live AI Insights Card -->
      <div class="insight-card">
        <div class="insight-card-header">
          <div class="insight-card-ai-badge">
            ${icon(icons.sparkles, 14)} AI INSIGHT
          </div>
          <span style="font-size: var(--text-xs); color: var(--text-muted);">Just now</span>
        </div>
        <h3 style="font-size: var(--text-md); margin-bottom: var(--space-2);">Multi-Domain Anomaly Detected</h3>
        <p>Traffic congestion on Ring Road is correlating with a 15% spike in PM2.5 emissions in the Okhla Industrial district. Recommend activating adaptive signal timing to improve flow.</p>
        <div style="margin-top: var(--space-4); display: flex; gap: var(--space-2);">
          <button class="btn btn-primary btn-sm" onclick="document.getElementById('ai-toggle-btn').click();">Analyze Full Impact</button>
          <button class="btn btn-secondary btn-sm">Dismiss</button>
        </div>
      </div>
    </div>

    <!-- Domain Metrics Grid -->
    <div class="section-header" style="margin-top: var(--space-8);">
      <h2>Domain Performance</h2>
      <div class="tabs" style="margin-bottom: 0; border-bottom: none;">
        <div class="tab active">Live Metrics</div>
        <div class="tab">24h Average</div>
        <div class="tab">30d Trend</div>
      </div>
    </div>
    
    <div id="domain-metrics-container">
      ${renderMetricGrid(data.domainScores.map(d => ({
        title: d.name,
        value: d.score,
        suffix: '/100',
        trend: d.trend,
        trendDirection: d.trend > 0 ? 'up' : d.trend < 0 ? 'down' : 'neutral',
        iconName: d.icon,
        color: d.color
      })))}
    </div>

    <!-- Charts & Map Row -->
    <div class="grid grid-mixed" style="margin-top: var(--space-6);">
      <!-- Trend Chart -->
      ${renderChartCard({
        id: 'overview-trend-chart',
        title: 'Composite Performance Trend',
        size: 'lg',
        timeRange: true,
        delay: 0.2
      })}

      <!-- Alerts Feed -->
      <div class="card" style="animation-delay: 0.3s; display: flex; flex-direction: column;">
        <div class="card-header">
          <div class="card-title">Live Event Stream</div>
          <span class="badge badge-danger" id="active-alerts-count">0 Alerts</span>
        </div>
        <div id="dashboard-alert-feed" style="flex: 1; overflow-y: auto; margin: -var(--space-2) -var(--space-5) -var(--space-5); padding: var(--space-2) var(--space-5) var(--space-5);">
          <!-- Live alerts render here -->
        </div>
      </div>
    </div>

    <!-- Map Section -->
    <div class="card" style="margin-top: var(--space-6); animation-delay: 0.4s;">
      <div class="card-header">
        <div class="card-title" style="display: flex; align-items: center; gap: 8px;">
          <div class="status-dot status-dot--online"></div>
          Live Satellite Feed
        </div>
        <div style="display: flex; gap: var(--space-2);">
          <span class="chip" style="background: rgba(99,102,241,0.2); color: var(--color-primary-300); border-color: var(--color-primary-500);">All Domains</span>
          <span class="chip">Mobility</span>
          <span class="chip">Safety</span>
          <span class="chip">Environment</span>
        </div>
      </div>
      <div style="position: relative; height: 400px; border-radius: var(--radius-md); overflow: hidden; border: var(--border-default);">
        <div id="dashboard-map" class="map-container satellite-mode" style="height: 100%; border: none; border-radius: 0;"></div>
        <div class="radar-scan-overlay"></div>
      </div>
    </div>
  `;

  // Initialize components after render
  setTimeout(() => {
    // 1. Animate Counters
    const popEl = document.getElementById('dash-pop');
    if (popEl) animateCounter(popEl, data.totalPopulation, 2000);

    const scoreEl = document.getElementById('health-score');
    if (scoreEl) {
      animateCounter(scoreEl, data.cityHealthScore, 2000);
      
      // Animate gauge fill (convert 0-100 score to degrees: -180 to 0)
      const gaugeEl = document.getElementById('health-gauge');
      if (gaugeEl) {
        const degrees = -180 + (data.cityHealthScore / 100) * 180;
        setTimeout(() => {
          gaugeEl.style.setProperty('--gauge-rotation', `${degrees}deg`);
        }, 100);
      }
    }

    // 2. Initialize Trend Chart
    const ctx = document.getElementById('overview-trend-chart')?.getContext('2d');
    if (ctx) {
      chartInstances.push(createChart('overview-trend-chart', {
        type: 'line',
        data: {
          labels: data.trendData.labels,
          datasets: [
            {
              label: 'Overall Health',
              data: data.trendData.overall,
              borderColor: chartColors.primary.line,
              backgroundColor: createChartGradient(ctx, chartColors.primary.fillHover, 'transparent'),
              fill: true,
              tension: 0.4
            },
            {
              label: 'Mobility Index',
              data: data.trendData.mobility,
              borderColor: chartColors.accent.line,
              borderDash: [5, 5],
              fill: false,
              tension: 0.4
            },
            {
              label: 'Safety Score',
              data: data.trendData.safety,
              borderColor: chartColors.success.line,
              borderDash: [5, 5],
              fill: false,
              tension: 0.4
            }
          ]
        },
        options: {
          plugins: {
            legend: { display: true, position: 'bottom', labels: { color: '#94a3b8', usePointStyle: true, boxWidth: 8 } }
          },
          scales: {
            y: { min: 40, max: 100 }
          }
        }
      }));
    }

    // 3. Initialize Alert Feed
    createLiveAlertFeed('dashboard-alert-feed');

    // 4. Initialize Leaflet Map
    initMap();

    // 5. Setup live metric subscriptions
    setupLiveUpdates();
  }, 0);

  // Return cleanup function
  return () => {
    chartInstances.forEach(c => c?.destroy());
    chartInstances = [];
    if (window.dashboardMap) {
      window.dashboardMap.remove();
      window.dashboardMap = null;
    }
  };
}

function initMap() {
  const mapEl = document.getElementById('dashboard-map');
  if (!mapEl || !window.L) return;

  // Center on New Delhi
  const map = L.map('dashboard-map', {
    zoomControl: false,
    attributionControl: false
  }).setView([28.6139, 77.2090], 11);

  // Add high-resolution satellite map tiles (Google Maps)
  L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    attribution: 'Map data &copy; Google'
  }).addTo(map);

  // Add zoom control to top right
  L.control.zoom({ position: 'topright' }).addTo(map);

  // Add district markers
  districts.forEach(d => {
    // Determine color based on a mock "status"
    const status = Math.random();
    const color = status > 0.8 ? '#ef4444' : status > 0.6 ? '#f59e0b' : '#10b981';
    
    // Create custom pulsing icon
    const icon = L.divIcon({
      className: 'custom-map-marker',
      html: `
        <div style="width: 20px; height: 20px; background: ${color}; border-radius: 50%; opacity: 0.6; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 15px ${color};">
          <div style="width: 8px; height: 8px; background: #fff; border-radius: 50%;"></div>
        </div>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    const marker = L.marker([d.lat, d.lng], { icon }).addTo(map);
    
    // Custom popup
    marker.bindPopup(`
      <div style="font-family: var(--font-body); padding: 4px;">
        <h4 style="margin: 0 0 4px 0; font-family: var(--font-heading); color: #fff;">${d.name}</h4>
        <div style="font-size: 12px; color: #94a3b8; margin-bottom: 8px;">Pop: ${d.population.toLocaleString()}</div>
        <div style="display: flex; justify-content: space-between; font-size: 12px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 8px;">
          <span style="color: #94a3b8;">Status:</span>
          <span style="color: ${color}; font-weight: 600;">${status > 0.8 ? 'Alert' : status > 0.6 ? 'Warning' : 'Normal'}</span>
        </div>
      </div>
    `);
  });

  window.dashboardMap = map;
}

function setupLiveUpdates() {
  const unsubscribe = bus.on('data:metrics', (metrics) => {
    // Update health score
    const scoreEl = document.getElementById('health-score');
    if (scoreEl) {
      const current = parseFloat(scoreEl.textContent);
      animateCounter(scoreEl, metrics.cityHealthScore, 1000);
      
      const gaugeEl = document.getElementById('health-gauge');
      if (gaugeEl) {
        const degrees = -180 + (metrics.cityHealthScore / 100) * 180;
        gaugeEl.style.setProperty('--gauge-rotation', `${degrees}deg`);
      }
    }

    // Update active alerts count badge
    const badgeEl = document.getElementById('active-alerts-count');
    if (badgeEl) {
      const count = store.get('alerts')?.length || 0;
      badgeEl.textContent = `${count} Alert${count !== 1 ? 's' : ''}`;
    }
  });

  // Attach unsubscription to DOM node so it's cleaned up when navigating away
  const container = document.getElementById('page-content');
  if (container) {
    const observer = new MutationObserver((mutations) => {
      if (!document.body.contains(container.firstElementChild)) {
        unsubscribe();
        observer.disconnect();
      }
    });
    observer.observe(container, { childList: true });
  }
}
