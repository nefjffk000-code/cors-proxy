// api/proxy.js - Vercel serverless function
const corsAnywhere = require('cors-anywhere');

// Create the proxy server handler
const proxy = corsAnywhere.createServer({
  originWhitelist: [], // Allow all origins
  requireHeader: [],
  removeHeaders: ['cookie', 'cookie2'],
  redirectSameOrigin: false,
  httpProxyOptions: {
    xfwd: false
  }
});

export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  // Extract the target URL from the request
  // Format: /api/proxy?url=https://example.com
  const targetUrl = req.query.url;
  
  if (!targetUrl) {
    return res.status(400).json({ error: 'Missing url parameter' });
  }
  
  // Forward the request through the proxy
  proxy.emit('request', req, res);
  return;
}