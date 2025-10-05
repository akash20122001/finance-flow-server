// AMFI CORS Proxy Server for Render
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 10000; // Render uses PORT env variable

// Enable CORS for all routes
app.use(cors({
  origin: '*', // Allow all origins for now - you can restrict this later
  methods: ['GET', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept']
}));

// Add request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'AMFI CORS Proxy Server',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/',
      amfiData: '/amfi-nav'
    }
  });
});

// Health check for Render
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

// AMFI NAV data proxy endpoint
app.get('/amfi-nav', async (req, res) => {
  try {
    console.log('📊 Fetching AMFI data from official source...');
    
    const response = await fetch('https://portal.amfiindia.com/spages/NAVAll.txt', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; AMFI-Proxy/1.0)',
        'Accept': 'text/plain, */*',
        'Accept-Encoding': 'gzip, deflate, br'
      },
      timeout: 30000 // 30 second timeout
    });

    if (!response.ok) {
      throw new Error(`AMFI API returned ${response.status}: ${response.statusText}`);
    }

    const data = await response.text();
    
    // Validate data
    if (!data || data.length < 1000) {
      throw new Error('AMFI data appears to be incomplete');
    }

    // Count lines to verify data quality
    const lines = data.split('\n').length;
    console.log(`✅ Successfully fetched AMFI data: ${data.length} characters, ${lines} lines`);
    
    // Set appropriate headers
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=1800'); // Cache for 30 minutes
    res.setHeader('X-Data-Source', 'AMFI Official');
    res.setHeader('X-Data-Length', data.length.toString());
    res.setHeader('X-Data-Lines', lines.toString());
    
    res.send(data);
    
  } catch (error) {
    console.error('❌ Error fetching AMFI data:', error);
    
    // Return detailed error for debugging
    const errorResponse = {
      error: 'Failed to fetch AMFI data',
      message: error.message,
      timestamp: new Date().toISOString(),
      suggestion: 'The AMFI server might be temporarily unavailable. Please try again in a few minutes.'
    };
    
    res.status(500).json(errorResponse);
  }
});

// Catch-all route
app.get('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    availableEndpoints: {
      health: '/',
      amfiData: '/amfi-nav'
    }
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 AMFI CORS Proxy Server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/`);
  console.log(`📊 AMFI endpoint: http://localhost:${PORT}/amfi-nav`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});