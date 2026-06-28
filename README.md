# 🧠 DigitalWell — Student Digital Wellbeing Analytics

> **IEEE DataPort Hackathon 2026** · Social Media Addiction & Student Wellbeing

A full-stack data science project that analyzes social media addiction patterns among students, predicts high-risk individuals, and presents insights through an interactive web dashboard.

---

## 📁 Project Structure

```
├── student.ipynb          # Data analysis, ML models & visualizations
├── digitalwell.html       # Interactive web dashboard (standalone)
└── README.md
```

---

## 📊 About the Analysis (`student.ipynb`)

The notebook performs end-to-end analysis on the **Egypt Social Media Addiction dataset (12,038 students)**.

### What it covers

- **Data Loading** — Train (9,627), Test (2,411), and Supplementary (705) sets; zero missing values
- **Feature Engineering** — Identifies High-Risk students (23.1% of train set)
- **EDA — Key correlations with Addiction Score:**
  | Feature | Correlation |
  |---|---|
  | Avg Daily Usage Hours | +0.784 |
  | Mental Health Score | −0.845 |
  | Conflicts Over Social Media | +0.821 |
  | Sleep Hours Per Night | −0.710 |
- **Platform Analysis** — Academic harm rates by platform (WeChat 67.1%, TikTok 65.4%, LinkedIn 65.2% …)
- **ML Models** — Random Forest, Gradient Boosting, Logistic Regression
- **Clustering** — KMeans + PCA for student risk segmentation
- **Intervention Recommendations** — Tiered strategy: Crisis Zone → counseling, At-Risk → peer accountability, Moderate → nudges

### Dependencies

```bash
pip install pandas numpy matplotlib seaborn scikit-learn
```

### Datasets required

Place these CSV files in the same directory before running:
- `Egypt_Social_Media_Addiction_12038_train.csv`
- `Egypt_Social_Media_Addiction_12038_test.csv`
- `Students Social Media Addiction 2_1.csv`

---

## 🌐 Web Dashboard (`digitalwell.html`)

A fully self-contained, zero-dependency interactive dashboard built with **Chart.js**.

### Features

- Dark-themed UI with smooth navigation
- Charts and visualizations of wellbeing metrics
- Student risk profiling views
- Works entirely offline — just open in any browser

### Usage

```bash
# Just open it in your browser — no server needed
open digitalwell.html
```

---

## 🔍 Key Findings

- Students averaging **5.5+ hours/day** on social media show significantly lower academic performance
- **Mental health score** is the strongest predictor of addiction (r = −0.845)
- Social media **conflict frequency** is a reliable welfare signal
- Cluster-based interventions can target ~23% high-risk population effectively

---

## 🏆 Context

Built for the **IEEE DataPort Hackathon 2026** focusing on student digital wellbeing. The project bridges data science and student welfare policy through predictive analytics and accessible visualization.

---

## 📜 License

MIT — free to use and adapt with attribution.
