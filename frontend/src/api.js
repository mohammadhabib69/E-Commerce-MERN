// API Configuration - Support both proxy (dev) and production (separate domains)
const API_BASE = process.env.REACT_APP_API_URL || '';

// Auto-prepend API_BASE to all /api/ requests
// This way, no component needs to be changed!
const originalFetch = window.fetch;
window.fetch = function(input, init) {
  if (typeof input === 'string' && input.startsWith('/api/')) {
    input = `${API_BASE}${input}`;
  } else if (input instanceof Request && input.url.startsWith('/api/')) {
    input = new Request(`${API_BASE}${input.url}`, input);
  }
  return originalFetch.call(this, input, init);
};

export default API_BASE;