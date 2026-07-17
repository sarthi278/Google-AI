/* ============================================
   CivicPulse — Real-Time Data Simulator
   ============================================ */

import { store, bus } from '../state.js';
import { randomBetween, randomFloat } from '../utils/helpers.js';

class DataSimulator {
  constructor() {
    this._intervals = [];
    this._running = false;
  }

  start() {
    if (this._running) return;
    this._running = true;

    // Update live metrics every 3 seconds
    this._intervals.push(
      setInterval(() => this._updateMetrics(), 3000)
    );

    // Generate alerts every 15-30 seconds
    this._intervals.push(
      setInterval(() => this._generateAlert(), randomBetween(15000, 30000))
    );

    // Update timestamp
    this._intervals.push(
      setInterval(() => {
        store.set('lastUpdated', new Date());
        bus.emit('data:tick');
      }, 5000)
    );

    // Initial data
    this._updateMetrics();
    console.log('[Simulator] Real-time data simulation started');
  }

  stop() {
    this._running = false;
    this._intervals.forEach(clearInterval);
    this._intervals = [];
  }

  _updateMetrics() {
    const metrics = {
      cityHealthScore: randomBetween(72, 88),
      congestionIndex: randomFloat(3.0, 8.0, 1),
      aqiIndex: randomBetween(25, 90),
      gridLoad: randomFloat(60, 90, 1),
      erWaitTime: randomBetween(12, 45),
      transitRidership: randomBetween(8500, 12400),
      activeIncidents: randomBetween(3, 12),
      renewableOutput: randomFloat(25, 42, 1),
      satisfactionScore: randomFloat(3.5, 4.5, 1),
      openRequests: randomBetween(140, 290),
      waterQuality: randomBetween(72, 96),
      parkingAvailability: randomBetween(28, 72)
    };

    store.set('liveMetrics', metrics);
    bus.emit('data:metrics', metrics);
  }

  _generateAlert() {
    const alerts = [
      { type: 'warning', domain: 'Mobility', title: 'Traffic Congestion Detected', message: `${['Ring Road', 'NH-48', 'Outer Ring Road', 'Barapullah', 'Mathura Road'][randomBetween(0, 4)]} experiencing ${randomBetween(25, 55)}% above normal congestion levels` },
      { type: 'info', domain: 'Environment', title: 'AQI Update', message: `Air quality index in ${['Connaught Place', 'Okhla', 'Chandni Chowk'][randomBetween(0, 2)]} changed to ${randomBetween(150, 475)}` },
      { type: 'danger', domain: 'Healthcare', title: 'ER Capacity Alert', message: `${['AIIMS', 'Safdarjung', 'Apollo'][randomBetween(0, 2)]} at ${randomBetween(85, 98)}% bed occupancy` },
      { type: 'success', domain: 'Energy', title: 'Renewable Target Met', message: `Solar generation reached ${randomFloat(28, 42, 1)}% of total grid output` },
      { type: 'warning', domain: 'Safety', title: 'Incident Report', message: `${randomBetween(1, 4)} new incidents reported in ${['Karol Bagh', 'South Extension', 'Dwarka'][randomBetween(0, 2)]}` },
      { type: 'info', domain: 'Engagement', title: 'Citizen Feedback', message: `${randomBetween(15, 48)} new Swachh Bharat requests filed in the last hour` },
      { type: 'success', domain: 'Mobility', title: 'Congestion Cleared', message: `Traffic on ${['Ring Road', 'NH-48', 'Barapullah'][randomBetween(0, 2)]} returned to normal flow` },
      { type: 'warning', domain: 'Energy', title: 'Grid Load Warning', message: `Peak demand approaching ${randomFloat(85, 95, 1)}% of capacity` }
    ];

    const alert = alerts[randomBetween(0, alerts.length - 1)];
    store.addAlert(alert);
    store.addNotification({
      ...alert,
      icon: alert.type === 'danger' ? '🚨' : alert.type === 'warning' ? '⚠️' : alert.type === 'success' ? '✅' : 'ℹ️'
    });
    bus.emit('data:alert', alert);
  }
}

export const simulator = new DataSimulator();
