// API Configuration for Production Deployment
// লোকাল: proxy ব্যবহার করবে (package.json এ proxy সেট করা আছে)
// Render এ আলাদা ডিপ্লয় করলে: process.env.REACT_APP_API_URL সেট করতে হবে

const API_BASE = process.env.REACT_APP_API_URL || '';

async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, options);
  return res;
}

export default apiRequest;