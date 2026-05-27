// API Configuration
// Render এ আলাদা ডিপ্লয় করলে এখানে Backend URL সেট করবেন
// লোকাল ডেভেলপমেন্টের জন্য proxy ব্যবহার করবে (package.json এ proxy সেট করা আছে)

const API_URL = process.env.REACT_APP_API_URL || '';

export default API_URL;