/**
 * StormShield — Express Server
 * 
 * Main entry point for the backend API server.
 * Serves the React production build and handles API routes
 * for Gemini-powered monsoon preparedness features.
 */

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRoutes from './src/routes/api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// --- Middleware ---
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// --- API Routes ---
app.use('/api', apiRoutes);

// --- Serve React Production Build ---
const clientBuildPath = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientBuildPath));

// SPA fallback: serve index.html for all non-API routes
app.get('*', (_req, res) => {
  res.sendFile(path.join(clientBuildPath, 'index.html'));
});

// --- Error Handler ---
app.use((err, _req, res, _next) => {
  console.error('[StormShield] Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'An unexpected error occurred.',
  });
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`⛈️  StormShield API running on http://localhost:${PORT}`);
  console.log(`🔑 Gemini API Key: ${process.env.GEMINI_API_KEY ? 'Configured' : '⚠️  MISSING'}`);
});
