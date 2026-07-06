# 🧠 DigitalWell

**Student Digital Wellbeing Analytics · IEEE DataPort Hackathon 2026**

DigitalWell analyzes the relationship between social media usage, sleep, mental health, and academic performance across 12,038 student profiles — and turns those findings into an interactive dashboard, a live conversational AI wellbeing check-in, a personal habit diary, and a simulated real-time risk monitor.

🔗 **Live demo:** _add your Render URL here once deployed_

---

## ✨ Features

- **Research Dashboard** — 7+ interactive charts (Chart.js): usage vs mental health, sleep vs addiction, platform breakdowns, feature importance, correlation analysis, and a sleep→addiction→academic-harm flow chart
- **Wells AI Chat Assessment** — a real conversational agent (powered by Google Gemini) that chats naturally with a student about their habits, then generates a personalised risk score, cluster assignment, and action plan using function calling — not a rigid form
- **My Diary** — daily habit tracker (usage, sleep, mood, focus, reflections) with a GitHub-style usage heatmap and trend summaries, stored locally per user
- **Live Risk Monitor** — a simulated real-time "control panel" view of a cohort of students, demonstrating how this could power an early-warning system for university counselling teams
- **Dark mode by default**, scroll animations, animated KPI counters, and a warm editorial visual theme

---

## 🗂 Project Structure

```
DigitalWell/
├── server.js           # Node/Express backend — proxies AI requests to Google Gemini
├── package.json
├── package-lock.json
├── .env.example         # Template for your Gemini API key
├── .gitignore
├── public/
│   └── index.html        # The full frontend — dashboard, diary, monitor, AI chat
├── student.ipynb         # Python notebook — the original research & ML models
└── README.md
```

---

## 📊 The Research (`student.ipynb`)

- **Dataset:** 12,038 Egyptian students (IEEE DataPort), 9,627 train / 2,411 test / 705 supplementary (cross-country validation)
- **Feature engineering:** Wellbeing Index, Digital Risk Score, High Risk Flag, Sleep/Usage Ratio
- **Models:**
  | Model | Task | Result |
  |---|---|---|
  | Random Forest (400 trees) | Predict academic harm (Yes/No) | 97.7% accuracy |
  | Random Forest | Predict addiction score (1–9) | 57.7% accuracy |
  | Gradient Boosting (300 trees) | Detect high-risk students | 100% accuracy, ROC-AUC 0.99 |
  | Logistic Regression | Baseline comparison | — |
- **Clustering:** K-Means (k=4) + PCA → Crisis Zone / At-Risk Majority / Moderate Users / Healthy Balanced
- **Key correlations with addiction score:** Mental Health (r=−0.845), Conflicts (r=+0.821), Daily Usage (r=+0.784), Sleep (r=−0.710)

---

## 🚀 Running Locally

### 1. Install Node.js
Get it from [nodejs.org](https://nodejs.org) (LTS, v18+). Check with:
```bash
node --version
```

### 2. Install dependencies
```bash
npm install
```

### 3. Get a free Gemini API key
1. Go to **[aistudio.google.com/apikey](https://aistudio.google.com/apikey)**
2. Sign in with any Google account → **Create API Key** (no credit card needed)

### 4. Configure your environment
Copy `.env.example` to `.env` and fill in your key:
```
GEMINI_API_KEY=your-real-key-here
GEMINI_MODEL=gemini-2.5-flash
PORT=3000
```

⚠️ `gemini-2.0-flash` was deprecated/shut down June 2026 — use `gemini-2.5-flash` or `gemini-2.5-flash-lite`.

### 5. Run it
```bash
npm start
```
Then open **http://localhost:3000**

---

## 🌐 Deploying (Render — free tier)

1. Push this repo to GitHub (already done if you're reading this on GitHub 🙂)
2. Go to **[render.com](https://render.com)** → sign up → **New + → Web Service**
3. Connect this GitHub repo
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Add environment variables:
   - `GEMINI_API_KEY` = your real key
   - `GEMINI_MODEL` = `gemini-2.5-flash`
6. Deploy — you'll get a live URL like `https://digitalwell.onrender.com`

Free tier spins down after ~15 minutes of inactivity; the first request after idle takes ~30–60 seconds to wake up.

---

## 🧱 Architecture

```
Browser (public/index.html)
      │  fetch("/api/chat") / fetch("/api/report")     ← no API key here
      ▼
Node.js server (server.js)
      │  translates request/response shape
      │  fetch("generativelanguage.googleapis.com")    ← Gemini key added here, server-side only
      ▼
Google Gemini API
```

The frontend speaks in an Anthropic-style message/tool format; `server.js` translates it to and from Gemini's API shape, so the AI provider can be swapped without touching frontend code.

---

## 🔒 Security

- `.env` is git-ignored — never commit real API keys
- API keys live only on the server, never in browser-side code
- Diary entries are stored in the browser's `localStorage` (per-device, not shared)

---

## 🛠 Tech Stack

**Frontend:** HTML, CSS, vanilla JavaScript, Chart.js 4.4.1
**Backend:** Node.js, Express
**AI:** Google Gemini (`gemini-2.5-flash`)
**ML/Research:** Python, scikit-learn, pandas, seaborn (see `student.ipynb`)
**Hosting:** Render

---

## 📜 License

MIT — free to use and adapt with attribution.

---

Built for the IEEE DataPort Hackathon 2026 by **Team The Vanguard**.
