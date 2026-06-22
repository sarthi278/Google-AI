/* ============================================
   CivicPulse — Reactive State Management
   ============================================ */

class Store {
  constructor() {
    this._state = {
      currentPage: 'dashboard',
      aiPanelOpen: false,
      sidebarCollapsed: false,
      notifications: [],
      alerts: [],
      cityName: 'Metro City',
      lastUpdated: new Date(),
      liveMetrics: {}
    };
    this._listeners = new Map();
  }

  get(key) {
    return this._state[key];
  }

  set(key, value) {
    const oldValue = this._state[key];
    this._state[key] = value;
    if (oldValue !== value) {
      this._emit(key, value, oldValue);
    }
  }

  update(key, updater) {
    const oldValue = this._state[key];
    const newValue = updater(oldValue);
    this._state[key] = newValue;
    this._emit(key, newValue, oldValue);
  }

  on(key, callback) {
    if (!this._listeners.has(key)) {
      this._listeners.set(key, new Set());
    }
    this._listeners.get(key).add(callback);
    return () => this._listeners.get(key)?.delete(callback);
  }

  _emit(key, newValue, oldValue) {
    this._listeners.get(key)?.forEach(cb => {
      try { cb(newValue, oldValue); } catch (e) { console.error('State listener error:', e); }
    });
  }

  addNotification(notification) {
    const notif = {
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      read: false,
      ...notification
    };
    this.update('notifications', (list) => [notif, ...list].slice(0, 50));
    return notif;
  }

  addAlert(alert) {
    const a = {
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      ...alert
    };
    this.update('alerts', (list) => [a, ...list].slice(0, 30));
    return a;
  }

  getUnreadCount() {
    return (this._state.notifications || []).filter(n => !n.read).length;
  }
}

// Global event bus for cross-component communication
class EventBus {
  constructor() {
    this._handlers = new Map();
  }

  on(event, handler) {
    if (!this._handlers.has(event)) {
      this._handlers.set(event, new Set());
    }
    this._handlers.get(event).add(handler);
    return () => this._handlers.get(event)?.delete(handler);
  }

  emit(event, data) {
    this._handlers.get(event)?.forEach(handler => {
      try { handler(data); } catch (e) { console.error('EventBus error:', e); }
    });
  }

  off(event, handler) {
    this._handlers.get(event)?.delete(handler);
  }
}

export const store = new Store();
export const bus = new EventBus();
