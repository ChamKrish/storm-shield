# 🛡️ StormShield — AI-Powered Monsoon Preparedness & Citizen Assistance

StormShield is a GenAI-powered web application designed to help individuals, families, and communities prepare for, navigate, and recover from the monsoon season. By analyzing a user's local profile, housing type, family composition, health needs, and daily commute pattern, StormShield constructs a highly personalized, phase-aware safety plan, interactive checklist, and custom budget-friendly emergency kit.

---

## ✨ Features

- **📍 Profile-Based Personalization:** Custom plans that differ based on risk factors (e.g., ground-floor residence vs. upper apartment, presence of children/elderly, specific health issues like asthma, or walking/two-wheeler commutes).
- **📋 Phase-Aware Checklists:** Dynamically generated tasks split into three chronological phases:
  - **Before:** Pre-monsoon preventative home and supply preparation.
  - **During:** Safety practices and protocols during active storms and waterlogging.
  - **After:** Post-monsoon home sanitization, mold control, and disease recovery.
- **🎒 Emergency Kit Builder:** Personalized supply lists including cost estimates (in ₹ INR) and lower-cost substitution alternatives.
- **🚗 Commute & Travel Advisory:** Custom travel safety assessments based on commuting modes, featuring risk indicators (Low/Medium/High) and safety tips.
- **💬 StormChat (Situational Guidance):** A real-time AI companion that provides immediate, context-aware instructions when a user describes an active emergency (e.g., power cuts, flash floods, medical needs).
- **🌐 Multilingual Support:** Fast toggling between English and Hindi (Devanagari script) with localized terminology.

---

## 🛠️ Technology Stack

- **Frontend:** React JS (TypeScript) built with Vite (Component-based modular architecture)
- **Backend:** Node.js + Express (Modular structure separating validation, routes, prompt templates, and services)
- **AI Orchestration:** Google Gemini 2.0 Flash (`@google/genai` client SDK)
- **Styling:** Custom CSS (Premium dark theme, glassmorphism design tokens, micro-animations, and responsive layout)
- **State Management:** Local browser state + persistent `localStorage` cache for checklists and profile settings.

---

## 📂 Project Structure

```
storm-shield/
├── client/                  # React Frontend (Vite)
│   ├── src/
│   │   ├── components/      # UI Components (Profile, Dashboard, Chat, etc.)
│   │   ├── types/           # TypeScript Interfaces
│   │   ├── App.tsx          # Main Controller & LocalStorage State
│   │   └── App.css          # Design Tokens & Global CSS
│   ├── index.html           # SPA entry with SEO Meta Tags
│   └── vite.config.ts       # Proxy configuration
├── server/                  # Node.js Express Backend
│   ├── src/
│   │   ├── middleware/      # Input validation & sanitization
│   │   ├── prompts/         # Structured prompt templates
│   │   ├── routes/          # REST endpoints
│   │   └── services/        # Gemini API service client
│   └── server.js            # Express app entry point
├── package.json             # Root workspace commands
└── README.md
```

---

## 🚀 Local Installation & Setup

### Prerequisites
- Node.js (v18+)
- npm

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone https://github.com/ChamKrish/storm-shield.git
cd storm-shield

# Install root developer dependencies
npm install

# Install frontend dependencies
cd client && npm install

# Install backend dependencies
cd ../server && npm install
```

### 2. Configure Environment Variables
Create a `.env` file inside the `server/` directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

### 3. Run the Application
From the root directory, start both the client and server concurrently in development mode:
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser to view the application.
