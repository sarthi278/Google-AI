/* ============================================
   CivicPulse — AI Assistant Panel Component
   ============================================ */

import { store, bus } from '../state.js';
import { icon, icons, typeWriter } from '../utils/helpers.js';
import { getAIResponse, getSuggestions } from '../data/ai-responses.js';

let messages = [];
let isTyping = false;

export function initAIPanel() {
  const panel = document.getElementById('ai-panel');
  if (!panel) return;

  // Render panel structure
  panel.innerHTML = `
    <div class="ai-panel-header">
      <div class="ai-panel-title">
        <div class="ai-panel-title-icon">
          ${icon(icons.sparkles, 18)}
        </div>
        <div>
          <div class="ai-panel-title-text">AI Assistant</div>
        </div>
        <span class="ai-panel-title-badge">GEMINI</span>
      </div>
      <button id="ai-panel-close" class="ai-panel-close" aria-label="Close AI Panel">
        ${icon(icons.x, 18)}
      </button>
    </div>

    <div class="ai-panel-messages" id="ai-messages">
      <!-- Messages render here -->
    </div>

    <div class="ai-suggestions" id="ai-suggestions">
      <!-- Suggestion chips render here -->
    </div>

    <div class="ai-panel-input">
      <div class="ai-input-wrapper">
        <textarea id="ai-input" rows="1" placeholder="Ask about city data, trends, or predictions..." aria-label="AI query input"></textarea>
        <button id="ai-send" class="ai-send-btn" aria-label="Send message">
          ${icon(icons.send, 16)}
        </button>
      </div>
    </div>
  `;

  // Add welcome message
  addMessage('assistant', `👋 Hello! I'm your **CivicPulse AI Assistant**, powered by advanced analytics and machine learning.\n\nI can help you analyze city data, identify trends, predict outcomes, and generate actionable recommendations across all domains.\n\nWhat would you like to explore today?`);

  // Render initial suggestions
  updateSuggestions();

  // Event listeners
  const closeBtn = document.getElementById('ai-panel-close');
  const sendBtn = document.getElementById('ai-send');
  const input = document.getElementById('ai-input');

  closeBtn?.addEventListener('click', () => {
    store.set('aiPanelOpen', false);
    bus.emit('ai:toggle', false);
  });

  sendBtn?.addEventListener('click', () => handleSend());

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });

  // Auto-resize textarea
  input?.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  });

  // Toggle panel visibility
  bus.on('ai:toggle', (isOpen) => {
    panel.classList.toggle('open', isOpen);
    document.getElementById('page-content')?.classList.toggle('ai-open', isOpen);
    if (isOpen) {
      setTimeout(() => input?.focus(), 400);
      updateSuggestions();
    }
  });

  // Handle queries from search bar
  bus.on('ai:query', (query) => {
    handleQuery(query);
  });

  // Update suggestions on page change
  bus.on('route:changed', () => {
    updateSuggestions();
  });
}

function handleSend() {
  const input = document.getElementById('ai-input');
  if (!input || !input.value.trim() || isTyping) return;

  const query = input.value.trim();
  input.value = '';
  input.style.height = 'auto';

  handleQuery(query);
}

async function handleQuery(query) {
  if (isTyping) return;

  // Add user message
  addMessage('user', query);

  // Show typing indicator
  isTyping = true;
  showTyping();

  // Simulate API delay
  const delay = 800 + Math.random() * 1200;
  await new Promise(r => setTimeout(r, delay));

  // Get AI response
  const response = getAIResponse(query);

  // Remove typing indicator and add response
  hideTyping();
  isTyping = false;

  addMessage('assistant', response.text, response.domain);
  updateSuggestions();
}

function addMessage(role, text, domain = null) {
  const msg = { role, text, domain, timestamp: new Date() };
  messages.push(msg);
  renderMessages();
}

function renderMessages() {
  const container = document.getElementById('ai-messages');
  if (!container) return;

  container.innerHTML = messages.map(msg => {
    const avatar = msg.role === 'assistant'
      ? icon(icons.sparkles, 16)
      : 'Y';

    // Simple markdown-like formatting
    let formattedText = msg.text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n• /g, '</p><ul><li>')
      .replace(/\n\d+\. /g, (match) => `</p><ol><li>`)
      .replace(/• /g, '<li>')
      .replace(/\|.*\|/g, (match) => `<code>${match}</code>`)
      .split('\n').join('<br/>');

    formattedText = `<p>${formattedText}</p>`;

    return `
      <div class="ai-message ${msg.role}">
        <div class="ai-message-avatar">${avatar}</div>
        <div>
          ${msg.domain && msg.role === 'assistant' ? `<div class="ai-context-badge">📊 ${msg.domain}</div>` : ''}
          <div class="ai-message-bubble">${formattedText}</div>
        </div>
      </div>
    `;
  }).join('');

  // Scroll to bottom
  container.scrollTop = container.scrollHeight;
}

function showTyping() {
  const container = document.getElementById('ai-messages');
  if (!container) return;

  const typingEl = document.createElement('div');
  typingEl.id = 'typing-indicator';
  typingEl.className = 'ai-message assistant';
  typingEl.innerHTML = `
    <div class="ai-message-avatar">${icon(icons.sparkles, 16)}</div>
    <div class="ai-message-bubble">
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;
  container.appendChild(typingEl);
  container.scrollTop = container.scrollHeight;
}

function hideTyping() {
  document.getElementById('typing-indicator')?.remove();
}

function updateSuggestions() {
  const container = document.getElementById('ai-suggestions');
  if (!container) return;

  const currentPage = store.get('currentPage') || 'dashboard';
  const suggestions = getSuggestions(currentPage);

  container.innerHTML = suggestions.map(s => `
    <button class="ai-suggestion-chip" data-query="${s}">${s}</button>
  `).join('');

  // Click handlers
  container.querySelectorAll('.ai-suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      handleQuery(chip.dataset.query);
    });
  });
}
