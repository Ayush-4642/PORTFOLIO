# Ayush Srivastava — Portfolio

A dark obsidian & orange-red developer portfolio showcasing my **Data Science, AI/ML, Business Intelligence, and GenAI** work — built with zero-build HTML5, CSS3, and vanilla JavaScript and hosted on **Firebase Hosting**.

- **Live Demo:** `https://ayush-portfolio-4642.web.app` *(update if your Firebase project ID differs)*
- **LinkedIn:** [linkedin.com/in/ayush-srivastava-94b3b9277](https://www.linkedin.com/in/ayush-srivastava-94b3b9277/)
- **GitHub:** [github.com/Ayush-4642](https://github.com/Ayush-4642)

## Highlights
- **Interactive Hero:** Giant display wordmark behind cutout portrait with rotating orbit ring, floating telemetry chips, and subtle mouse parallax.
- **Selected Work (Filterable):**
  - **F1 RaceIQ** — 75+ years of Formula 1 data, XGBoost residual delta model (`R² 0.977`, `MAE 0.658s`), Streamlit dashboard.
  - **NovaCredit AI v2.1** — Credit risk & loan default intelligence platform (`83.2%` accuracy, `0.882` ROC-AUC), Flask + SQLite + Render.
  - **RetailIQ / Blinkit Dashboard** — Quick-commerce BI platform (`5,000` orders, `2,500` customers, 5 modules), Vercel.
  - **Movie Recommender** — Flask cosine-similarity & fuzzy search web app on IMDb India.
  - Plus **More From GitHub** with real repo screenshots (`E-Commerce Sales BI`, `Marketing Campaign ROI`, `CampusPulse NLP`, `House Price Prediction`).
- **Track Record:** `05.` completed internships (`Springer Capital`, `Xylofy AI`, `SkillCraft Technology`, `Future Interns`, `EduExpose`) + `Social Media & PR Team Lead` at Geek Room · GFG (1,500+ peers).
- **13 Certifications & Credentials:** Featuring `Techstars Startup Weekend Jaipur`, `Botverse`, `Tata Group (Forage)`, `Deloitte Australia (Forage)`, `Google Cloud`, `Scaler`, `HackerRank`, `Udemy`, and internship certificates with custom dark-editorial card artwork and live image preview modal.
- **Zero-Build & Firebase Ready:** Single config file (`data.js`) for instant editing + `firebase.json` configured for Firebase Hosting.

## Structure
```text
ayush-portfolio/
├── index.html          # Main layout & sections
├── styles.css          # Obsidian dark + orange-red design system
├── app.js              # Dynamic renderer, filters, modals & parallax motion
├── data.js             # Single-source config for all profile data
├── firebase.json       # Firebase Hosting configuration
└── assets/
    ├── ayush_portrait.png
    ├── proj_*.jpg / .png
    └── certificates/   # 13 credential card PNGs (drop official scans here)
```

## Deploy Updates (Firebase Hosting)
```powershell
firebase deploy --only hosting
```

## Local Preview
Open `index.html` directly in any browser — no build step required.
