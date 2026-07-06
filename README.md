# DigitalWell Backend

A minimal Node.js + Express server that securely proxies requests to **Google Gemini** so the **Wells AI chat assessment** in the dashboard actually works when self-hosted.

Your API key stays on the server. The browser never sees it.

> This backend was originally built on Anthropic's Claude, then switched to Google Gemini's free tier. The frontend code (`public/index.html`) didn't need any changes — the server translates between Anthropic's message/tool format (which the frontend still speaks) and Gemini's API format behind the scenes.

---

## 📁 What's in this folder

```
digitalwell-backend/
├── server.js          # Express server — the backend (Gemini-powered)
├── package.json        # Dependencies
├── .env.example         # Template for your Gemini API key
├── .gitignore
└── public/
    └── index.html       # Your DigitalWell dashboard (served by the backend)
```

---

## 🚀 Setup (5 minutes)

### 1. Install Node.js (if you don't have it)
Download from [nodejs.org](https://nodejs.org) — version 18 or higher.

Check it's installed:
```bash
node --version
```

### 2. Install dependencies
```bash
npm install
```

### 3. Get a free Gemini API key
1. Go to **[aistudio.google.com/apikey](https://aistudio.google.com/apikey)**
2. Sign in with any Google account
3. Click **Create API Key** — no credit card required for the free tier
4. Copy the key

### 4. Add your key
1. Copy `.env.example` to a new file called `.env`
2. Paste your key in:
```
GEMINI_API_KEY=AIzaSy...your-real-key-here
GEMINI_MODEL=gemini-2.0-flash
PORT=3000
```

### 5. Run the server
```bash
npm start
```

You should see:
```
✅ DigitalWell backend running at http://localhost:3000
   Powered by Google Gemini (gemini-2.0-flash)
```

### 6. Open the app
Go to **http://localhost:3000**. The Wells chatbot will now work.

---

## 🧠 How it works

```
Browser (index.html)
      │
      │  fetch("/api/chat")            ← no API key here, Anthropic-style JSON
      ▼
Node.js server (server.js)
      │
      │  translates request/response shape
      │
      │  fetch("generativelanguage.googleapis.com")  ← Gemini key added here, server-side only
      ▼
Google Gemini API
```

Two endpoints:
- **`POST /api/chat`** — the back-and-forth conversation with Wells
- **`POST /api/report`** — generates the final structured wellbeing report using Gemini's function calling (equivalent to Claude's tool use)

The server does the translation work so `index.html` never needed to know which AI provider is behind it.

---

## ⚙️ Changing the model

Gemini has several models with different speed/quality/cost tradeoffs. Change `GEMINI_MODEL` in `.env`:
- `gemini-2.0-flash` — fast, free-tier friendly (default)
- `gemini-2.5-flash` — newer, if available on your account
- `gemini-1.5-flash` — older, very stable fallback

---

## 🌐 Deploying online

### Option A — Render (free tier, easiest)
1. Push this folder to a GitHub repo
2. [render.com](https://render.com) → New → Web Service → connect your repo
3. Build command: `npm install` · Start command: `npm start`
4. Add environment variable: `GEMINI_API_KEY` = your key
5. Deploy — you'll get a live URL

### Option B — Railway
1. [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Add `GEMINI_API_KEY` in the Variables tab
3. Deploy

---

## 🔒 Security Notes

- Never commit your `.env` file (already in `.gitignore`)
- Never put your API key in `index.html` or any frontend code
- Consider adding rate limiting (`express-rate-limit`) in production to protect your quota

---

## 🛠 Troubleshooting

**"Missing GEMINI_API_KEY" error on startup**
→ Make sure you created `.env` (not just `.env.example`) with your real key.

**Chat says "connection issue"**
→ Open browser DevTools (F12) → Console tab for the exact error.

**"API key not valid" error**
→ Double check you copied the full key from AI Studio with no extra spaces.

**Port 3000 already in use**
→ Change `PORT=3000` to `PORT=3001` in `.env`.
