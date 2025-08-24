#!/usr/bin/env node

const express = require('express');
const path = require('path');
const open = require('open');
const serveStatic = require('serve-static'); // Import serve-static

const app = express();
const port = 3000;

// Serve static files from the 'dist' directory using serve-static
app.use(serveStatic(path.join(__dirname, 'dist')));

// For any other route, serve the index.html (for client-side routing)
app.get('*', (req, res) => { // Keep '*' for SPA client-side routing
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Pomodoro Todo app is running at http://localhost:${port}`);
  open(`http://localhost:${port}`);
});