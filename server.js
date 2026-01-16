const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Allow all origins
app.use(morgan('dev')); // Logging
app.use(express.json());

// Mock Data
const healthTips = [
  "Stay hydrated! Drink at least 8 glasses of water a day.",
  "Take a 5-minute break every hour to stretch.",
  "Get at least 7-8 hours of sleep for better recovery.",
  "Incorporate mindfulness or meditation into your daily routine.",
  "Eat plenty of fruits and vegetables."
];

const yogaSchedule = "Yoga is at 5 PM on Tuesdays and 7 AM on Thursdays.";

// Helper function to get a random item from an array
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Routes

// 1. Health Check
app.get('/', (req, res) => {
  res.send('Wellness MCP is running');
});

// 2. MCP Capabilities
app.get('/mcp', (req, res) => {
  res.json({
    status: 'ok',
    capabilities: ['chat']
  });
});

// 3. Chat Endpoint
app.post('/chat', (req, res) => {
  const { query } = req.body;
  
  if (!query) {
    return res.status(400).json({ error: "Query is required" });
  }

  const lowerQuery = query.toLowerCase();
  let responseText = "";

  // Intent Matching Logic
  if (lowerQuery.match(/gym|busy|crowd|people/)) {
    // Gym Status
    const occupancy = Math.floor(Math.random() * 100);
    const status = occupancy > 70 ? "very busy" : occupancy > 30 ? "moderately busy" : "quite empty";
    responseText = `The gym is currently ${occupancy}% full. It's ${status} right now.`;
  } else if (lowerQuery.match(/yoga|class|schedule/)) {
    // Yoga/Classes
    responseText = yogaSchedule;
  } else if (lowerQuery.match(/tip|healthy|advice/)) {
    // Health Tips
    responseText = `Here's a health tip: ${getRandom(healthTips)}`;
  } else {
    // Fallback
    responseText = "I can help you with gym occupancy, class schedules, and health tips. Try asking 'Is the gym busy?' or 'Give me a health tip'.";
  }

  res.json({ answer: responseText });
});

// Start Server
app.listen(port, () => {
  console.log(`Wellness MCP Server listening on port ${port}`);
});
