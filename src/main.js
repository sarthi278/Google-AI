/* ============================================
   CivicPulse — Application Entry
   ============================================ */

import { initSidebar } from './components/sidebar.js';
import { initTopbar } from './components/topbar.js';
import { initAIPanel } from './components/ai-panel.js';
import { initRouter, registerRoute } from './router.js';
import { simulator } from './data/simulator.js';

// Import Pages
import { renderDashboard } from './pages/dashboard.js';
// Placeholder imports for other pages that will be created
import { renderMobility } from './pages/mobility.js';
import { renderSafety } from './pages/safety.js';
import { renderHealthcare } from './pages/healthcare.js';
import { renderEnvironment } from './pages/environment.js';
import { renderEnergy } from './pages/energy.js';
import { renderEngagement } from './pages/engagement.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Shared Components
  initSidebar();
  initTopbar();
  initAIPanel();

  // 2. Register Routes
  registerRoute('dashboard', renderDashboard);
  registerRoute('mobility', renderMobility);
  registerRoute('safety', renderSafety);
  registerRoute('healthcare', renderHealthcare);
  registerRoute('environment', renderEnvironment);
  registerRoute('energy', renderEnergy);
  registerRoute('engagement', renderEngagement);

  // 3. Initialize Router (Loads initial page)
  initRouter();

  // 4. Start Data Simulator
  simulator.start();
});

// Handle HMR during development
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    console.log('HMR update applied');
  });
}
