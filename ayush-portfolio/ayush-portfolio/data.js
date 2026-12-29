// ============================================================
// AYUSH SRIVASTAVA — PORTFOLIO DATA CONFIG
// Edit any field here to update the entire site automatically.
// Drop real LinkedIn certificate images into ./assets/certificates/
// and set the `image` field (e.g., "assets/certificates/tata-genai.png").
// ============================================================

window.PORTFOLIO_DATA = {
  profile: {
    greeting: "Hello, I'm",
    firstName: "AYUSH",
    lastName: "SRIVASTAVA.",
    megaTitle: "PORTFOLIO",
    role: "DATA SCIENTIST & AI/ML BUILDER",
    shortBio:
      "I turn raw telemetry, banking risk data, and messy business records into production ML pipelines, interactive dashboards, and GenAI workflows that actually ship. B.Tech CSE (Data Science) @ SRMIST with 5 completed internships.",
    location: "GHAZIABAD, INDIA · OPEN TO INTERNSHIPS & ROLES",
    portrait: "assets/ayush_portrait.png",
    portraitAlt: "Ayush Srivastava portrait",
    availability: "Open to Data Science, AI/ML, GenAI & Data Analytics roles",
    email: "ayushsrivastava.4642@gmail.com",
    linkedin: "https://www.linkedin.com/in/ayush-srivastava-94b3b9277/",
    github: "https://github.com/Ayush-4642",
    navBrand: "AS",
  },

  // Top 3 stats in the WORK section header
  workStats: [
    { value: "15.", label: "PUBLIC REPOS" },
    { value: "05.", label: "INTERNSHIPS" },
    { value: "03.", label: "LIVE APPS" },
  ],

  // Big hero metric in the Track Record section (personal career momentum!)
  trackRecordHero: {
    value: "05.",
    unit: "COMPLETED INTERNSHIPS",
    caption:
      "Hands-on industry experience across Data Science, AI/ML, Data Analytics, and Business Intelligence — built alongside a B.Tech CSE (Data Science) degree at SRMIST and a 1,500+ peer tech community.",
    miniStats: [
      { value: "15", label: "PUBLIC REPOS" },
      { value: "03", label: "LIVE APPS" },
      { value: "1,500+", label: "PEER COMMUNITY" },
    ],
  },

  // Flagship Projects (featured in the main 2-column grid matching the video)
  featuredProjects: [
    {
      id: "f1-raceiq",
      index: "01",
      title: "F1 RACEIQ",
      category: "ML & AI",
      meta: "STREAMLIT · ML ENGINE · DEC 2026",
      tagline:
        "End-to-end Formula 1 analytics, predictive ML, and pit-wall race strategy simulation built over 75+ years of Grand Prix telemetry.",
      highlights: [
        "Cleaned 14 historical tables (1950–2024) + modern 2025/2026* extensions: 1,125 races, 589,081 lap times, 4,611 tyre stints, 17,632 weather rows.",
        "Residual target XGBoost for unseen 2024 lap times cut MAE by 10.7% (0.737s → 0.658s, R² = 0.977) with strict chronological zero-leakage splits.",
        "7-page dark broadcast dashboard with Pit-Stop Predictor (BOX! vs STAY OUT), 1-stop vs 2-stop Strategy Simulator, and Model Insights.",
      ],
      metrics: [
        { label: "TEST R²", value: "0.977" },
        { label: "LAP MAE", value: "0.658s" },
        { label: "LAP TIMES", value: "589K+" },
      ],
      stack: ["Python", "XGBoost", "Scikit-learn", "Plotly", "Streamlit", "Pandas"],
      image: "assets/proj_f1_home.jpg",
      secondaryImage: "assets/proj_f1_strategy.jpg",
      liveUrl: "https://f1-raceiq-mblhovvylrylerhyfsiuhg.streamlit.app/",
      githubUrl: "https://github.com/Ayush-4642/F1-RaceIQ",
    },
    {
      id: "novacredit-ai",
      index: "02",
      title: "NOVACREDIT AI",
      category: "ML & AI",
      meta: "FULL-STACK ML · FINTECH · V2.1",
      tagline:
        "AI-powered banking credit risk intelligence platform turning a regularized Random Forest pipeline into an explainable lending app.",
      highlights: [
        "Multi-step loan application form with live input validation, risk probability scoring, plain-language risk factors, and SQLite prediction history.",
        "Benchmarked Logistic Regression, Decision Tree, Gradient Boosting, HistGradientBoosting & Random Forest — achieved 83.2% test accuracy & 0.882 ROC-AUC.",
        "Decision threshold tuner (0.30 → 0.60), admin portfolio dashboard, Chart.js visuals, CSV/PDF ReportLab exports & 13 automated unit tests.",
      ],
      metrics: [
        { label: "ACCURACY", value: "83.2%" },
        { label: "ROC-AUC", value: "0.882" },
        { label: "PRECISION", value: "84.2%" },
      ],
      stack: ["Python", "Flask", "Scikit-learn", "SQLite", "Chart.js", "ReportLab", "Render"],
      image: null,
      visualType: "novacredit",
      liveUrl: "https://nova-credit-ai-updated-2.onrender.com",
      githubUrl: "https://github.com/Ayush-4642/NOVA-CREDIT-AI-UPDATED-",
    },
    {
      id: "retailiq-blinkit",
      index: "03",
      title: "RETAILIQ / BLINKIT",
      category: "BI / POWER BI",
      meta: "BI DASHBOARD · WEB APP · 2026",
      tagline:
        "Enterprise-style quick-commerce BI platform unifying executive KPIs, customer sentiment, delivery SLAs, inventory health & marketing ROAS.",
      highlights: [
        "Integrated 8 datasets across 5,000 orders, 2,500 customers, 5,000 feedback records, inventory movement & marketing campaign spend.",
        "5 interactive modules: Executive, Customer Intelligence, Delivery Performance, Inventory Health, and Marketing ROAS analytics.",
        "Live deployed SaaS dashboard built with dynamic filtering, glassmorphic KPI cards, Chart.js charts, and AI-assisted business insights.",
      ],
      metrics: [
        { label: "ORDERS", value: "5,000" },
        { label: "CUSTOMERS", value: "2,500" },
        { label: "MODULES", value: "05" },
      ],
      stack: ["Power BI", "HTML5", "JavaScript", "Chart.js", "Python", "Excel", "Vercel"],
      image: null,
      visualType: "blinkit",
      liveUrl: "https://blinkit-dashboard-eight.vercel.app",
      githubUrl: "https://github.com/Ayush-4642/Blinkit-Dashboard",
    },
    {
      id: "movie-recommender",
      index: "04",
      title: "MOVIE RECOMMENDER",
      category: "WEB APPS",
      meta: "NLP & FLASK · WEB APP · 2026",
      tagline:
        "Cinematic Flask web application recommending Indian movies using cosine similarity, fuzzy title matching, and genre filtering.",
      highlights: [
        "Built on the IMDb Movies India dataset with instant fuzzy search returning top 5 matching titles alongside genre metadata.",
        "Features real-time autocomplete suggestions, cosine-similarity ranking, and paginated movie catalogue browsing.",
        "Clean, dark cinematic Bootstrap UI wired to a lightweight Python/Flask + Scikit-learn inference backend.",
      ],
      metrics: [
        { label: "TOP-K", value: "05" },
        { label: "ENGINE", value: "COSINE" },
        { label: "STACK", value: "FLASK" },
      ],
      stack: ["Python", "Flask", "Pandas", "NumPy", "Scikit-learn", "Bootstrap"],
      image: null,
      visualType: "movie",
      liveUrl: null,
      githubUrl: "https://github.com/Ayush-4642/Movie-recommender",
    },
  ],

  // Additional GitHub Projects (with real repo images!)
  moreProjects: [
    {
      id: "ecommerce-pbi",
      index: "05",
      title: "E-COMMERCE SALES BI",
      category: "BI / POWER BI",
      meta: "POWER BI · FUTURE_DS_01",
      tagline:
        "Interactive online retail sales dashboard tracking $2.30M revenue, $286.4K profit, 38K units, regional splits & peak month trends.",
      highlights: [
        "Breaks down category contribution (Technology 36.4%, Furniture 32.3%, Office Supplies 31.3%) and regional revenue.",
        "Identifies best-selling products, city-wise purchase volume, and peak YoY growth trajectory (2011–2014).",
      ],
      stack: ["Power BI", "DAX", "Power Query", "Excel"],
      image: "assets/proj_ecommerce.png",
      githubUrl: "https://github.com/Ayush-4642/-E-Commerce-Sales-Dashboard-Power-BI-Project",
    },
    {
      id: "marketing-pbi",
      index: "06",
      title: "MARKETING CAMPAIGN ROI",
      category: "BI / POWER BI",
      meta: "POWER BI · FUTURE_DS_02",
      tagline:
        "Advertising analytics dashboard exploring channel ROI (Billboards, Google Ads, TV, Social Media), spend efficiency & device revenue.",
      highlights: [
        "Desktop (~60%) vs Mobile (~37%) revenue split and engagement efficiency rankings across ad channels.",
        "Pinpoints high-volume channels versus high-ROI social campaigns for budget allocation decisions.",
      ],
      stack: ["Power BI", "DAX", "Advertising Data", "Excel"],
      image: "assets/proj_marketing.png",
      githubUrl: "https://github.com/Ayush-4642/-Marketing-Campaign-Performance-Dashboard",
    },
    {
      id: "campuspulse",
      index: "07",
      title: "CAMPUSPULSE NLP",
      category: "ML & AI",
      meta: "NLP & EDA · FUTURE_DS_03",
      tagline:
        "Student event feedback analytics combining rating EDA with VADER & TextBlob sentiment scoring and WordCloud insights.",
      highlights: [
        "Evaluated feedback across Tech Fests, Workshops, Seminars & Cultural Nights by department and 1–5 rating.",
        "Automated comment sentiment classification to surface actionable event improvements.",
      ],
      stack: ["Python", "VADER", "TextBlob", "WordCloud", "Seaborn", "Colab"],
      image: "assets/proj_campuspulse.png",
      githubUrl: "https://github.com/Ayush-4642/CampusPulse-Student-Event-Feedback-Analytics",
    },
    {
      id: "house-price",
      index: "08",
      title: "HOUSE PRICE PREDICTION",
      category: "EDA",
      meta: "REGRESSION · JUPYTER",
      tagline:
        "Exploratory data analysis and regression workflow forecasting residential property prices from structural features.",
      highlights: [
        "Includes data preprocessing, correlation visualizations, residual checks, and diagnostic plots committed in repo.",
      ],
      stack: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Jupyter"],
      image: "assets/proj_house_price.png",
      githubUrl: "https://github.com/Ayush-4642/HOUSE-PRICE-PRIDICTION",
    },
  ],

  // Marquee tech items
  marquee: [
    "Python",
    "XGBoost",
    "Scikit-learn",
    "Power BI",
    "SQL",
    "Pandas",
    "NumPy",
    "Flask",
    "Streamlit",
    "Plotly",
    "DAX",
    "Generative AI",
    "Matplotlib",
    "Seaborn",
    "SQLite",
    "GitHub",
    "Vercel",
    "Render",
  ],

  // Experience & Milestones Timeline (matches the Track Record right column)
  timeline: [
    {
      role: "Power BI Intern",
      org: "Springer Capital",
      detail: "Interactive dashboards, data cleaning & DAX reporting measures.",
      badge: "2026",
      highlight: true,
    },
    {
      role: "AI & Data Science Intern",
      org: "Xylofy AI",
      detail: "ML modeling, EDA, preprocessing & visualization in Python.",
      badge: "2026",
      highlight: true,
    },
    {
      role: "Social Media & PR Team Lead",
      org: "Geek Room · GFG Community",
      detail: "Engaging a campus tech community of 1,500+ engineering peers.",
      badge: "LEAD",
      highlight: false,
    },
    {
      role: "Data Science Intern",
      org: "SkillCraft Technology",
      detail: "End-to-end Python data science projects & visual storytelling.",
      badge: "2025–26",
      highlight: false,
    },
    {
      role: "Data Analyst Intern",
      org: "Future Interns",
      detail: "Sales forecasting, Power BI dashboards & CampusPulse NLP.",
      badge: "2025–26",
      highlight: false,
    },
    {
      role: "Data Analyst Intern",
      org: "EduExpose",
      detail: "Foundational data cleaning, EDA & analytics internship.",
      badge: "2025",
      highlight: false,
    },
  ],

  // About section
  about: {
    eyebrow: "ABOUT",
    headlineWhite: "NOT JUST MODELS.",
    headlineOrange: "DATA THAT SHIPS.",
    paragraphs: [
      "I'm a B.Tech CSE (Data Science) undergraduate at SRMIST, Delhi-NCR (2024–2028) with five completed internships spanning Data Science, Analytics, AI/ML, and Business Intelligence. I don't stop at Jupyter notebooks — I package pipelines into live web apps and decision-ready dashboards.",
      "Most days that means Python, XGBoost, Scikit-learn, SQL, and Power BI under the hood — deployed via Flask, Streamlit, Render, or Vercel. I'm also actively building in Generative AI (GenAI) and leading PR/community outreach with Geek Room & GeeksforGeeks (1,500+ peers).",
    ],
    education: [
      {
        degree: "B.Tech — CSE (Data Science)",
        school: "SRM Institute of Science & Technology, Ghaziabad",
        meta: "2024 – 2028 · CGPA 7.2 / 10 (up to Sem 4)",
      },
      {
        degree: "Class 12 & Class 10",
        school: "Sunbeam School Lahartara, Varanasi",
        meta: "Higher Secondary & Secondary Education",
      },
    ],
    skills: [
      { category: "LANGUAGES", items: "Python, SQL, Java (Basic), HTML/CSS, JS" },
      { category: "ML & AI", items: "XGBoost, Scikit-learn, NLP (VADER/TextBlob), GenAI" },
      { category: "DATA & BI", items: "Power BI, DAX, Power Query, Pandas, NumPy, Excel" },
      { category: "VISUALS", items: "Plotly, Chart.js, Matplotlib, Seaborn, WordCloud" },
      { category: "WEB & OPS", items: "Flask, Streamlit, SQLite, ReportLab, Render, Vercel" },
      { category: "TOOLS", items: "Git, GitHub, Google Colab, Jupyter Notebook" },
    ],
    principles: [
      {
        num: "01",
        title: "Zero data leakage",
        desc: "Strict chronological splits, causal rolling lags, and train-only fitting before celebrating any metric.",
      },
      {
        num: "02",
        title: "Notebooks → Products",
        desc: "A model only matters when someone can click, filter, test, and act on it in a real browser.",
      },
      {
        num: "03",
        title: "Honest evaluation",
        desc: "Report real R², MAE, ROC-AUC, and threshold trade-offs — never cherry-picked accuracy.",
      },
      {
        num: "04",
        title: "Always shipping",
        desc: "15 public repos, 5 internships, and 3 live apps built iteratively while studying full-time.",
      },
    ],
    quote: {
      text: "DON'T STOP AT A JUPYTER NOTEBOOK. TURN RAW DATA INTO A PRODUCT SOMEONE CAN ACTUALLY USE.",
      author: "— Ayush",
    },
  },

  // Certifications Showcase (13 verified credentials + bespoke poster PNGs)
  // Drop your official LinkedIn certificate scans into ./assets/certificates/
  // using the same filenames to swap them in automatically!
  certifications: [
    {
      id: "startup-weekend-jaipur",
      title: "Techstars Startup Weekend Jaipur",
      issuer: "Techstars · Manipal Univ. Jaipur",
      issued: "2026",
      credentialId: "54-Hour Startup Event",
      tag: "STARTUP",
      accent: "#FF4D1C",
      verifyUrl: null,
      image: "assets/certificates/startup-weekend-jaipur.png",
    },
    {
      id: "botverse",
      title: "Botverse",
      issuer: "AI & Tech Competition",
      issued: "2026",
      credentialId: "Event Credential",
      tag: "HACKATHON",
      accent: "#A855F7",
      verifyUrl: null,
      image: "assets/certificates/botverse.png",
    },
    {
      id: "tata-genai",
      title: "GenAI Powered Data Analytics Job Simulation",
      issuer: "Tata Group · Forage",
      issued: "Oct 2026",
      credentialId: "6ae5d3e34256cb9275caf99f",
      tag: "GENAI",
      accent: "#FF4D1C",
      verifyUrl: null,
      image: "assets/certificates/tata-genai.png",
    },
    {
      id: "scaler-python",
      title: "Python: Mastering the Essentials",
      issuer: "Scaler",
      issued: "Mar 2026",
      credentialId: "OnlGKS_mQL",
      tag: "PYTHON",
      accent: "#3B82F6",
      verifyUrl: "https://moonshot.scaler.com/s/sl/OnlGKS_mQL",
      image: "assets/certificates/scaler-python.png",
    },
    {
      id: "deloitte-da",
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte Australia · Forage",
      issued: "Jul 2025",
      credentialId: "4DkGFfiCR64GcBYGQ",
      tag: "ANALYTICS",
      accent: "#10B981",
      verifyUrl: null,
      image: "assets/certificates/deloitte-da.png",
    },
    {
      id: "tata-viz",
      title: "Data Visualisation: Business Insights",
      issuer: "Tata Group · Forage",
      issued: "Jul 2025",
      credentialId: "uP9ekf5P4fMYMXecw",
      tag: "POWER BI",
      accent: "#F59E0B",
      verifyUrl: null,
      image: "assets/certificates/tata-viz.png",
    },
    {
      id: "gcp-genai",
      title: "Introduction to Generative AI",
      issuer: "Google Cloud Skills Boost",
      issued: "Jul 2025",
      credentialId: "Cloud Skills Boost",
      tag: "GENAI",
      accent: "#8B5CF6",
      verifyUrl: null,
      image: "assets/certificates/gcp-genai.png",
    },
    {
      id: "hackerrank-java",
      title: "Java (Basic)",
      issuer: "HackerRank",
      issued: "Jun 2025",
      credentialId: "dfaa81ffebad",
      tag: "JAVA",
      accent: "#22C55E",
      verifyUrl: "https://www.hackerrank.com/certificates/dfaa81ffebad",
      image: "assets/certificates/hackerrank-java.png",
    },
    {
      id: "scaler-java",
      title: "Java Masterclass Course",
      issuer: "Scaler",
      issued: "Oct 2025",
      credentialId: "Verified Completion",
      tag: "JAVA",
      accent: "#06B6D4",
      verifyUrl: null,
      image: "assets/certificates/scaler-java.png",
    },
    {
      id: "udemy-java",
      title: "Java Masterclass Course",
      issuer: "Udemy",
      issued: "Oct 2025",
      credentialId: "Verified Completion",
      tag: "JAVA",
      accent: "#EC4899",
      verifyUrl: null,
      image: "assets/certificates/udemy-java.png",
    },
    {
      id: "cert-xylofy",
      title: "AI & Data Science Internship Certificate",
      issuer: "Xylofy AI",
      issued: "Jul 2026",
      credentialId: "Internship Verified",
      tag: "INTERNSHIP",
      accent: "#FF4D1C",
      verifyUrl: null,
      image: "assets/certificates/cert-xylofy.png",
    },
    {
      id: "cert-future",
      title: "Data Science & Analytics Internship Certificate",
      issuer: "Future Interns",
      issued: "Jan 2026",
      credentialId: "Internship Verified",
      tag: "INTERNSHIP",
      accent: "#F59E0B",
      verifyUrl: null,
      image: "assets/certificates/cert-future.png",
    },
    {
      id: "cert-eduexpose",
      title: "Data Analyst Internship Certificate",
      issuer: "EduExpose",
      issued: "Aug 2025",
      credentialId: "Internship Verified",
      tag: "INTERNSHIP",
      accent: "#10B981",
      verifyUrl: null,
      image: "assets/certificates/cert-eduexpose.png",
    },
  ],

  // Contact Links
  contact: {
    eyebrow: "CONTACT",
    headlineWhite: "LET'S WORK",
    headlineOrange: "TOGETHER.",
    subtitle:
      "Open to Data Science, AI/ML, GenAI, Data Analytics & Business Intelligence internships or entry-level roles.",
    ctaLabel: "EMAIL ME →",
    rightTop: "SHIP IT",
    rightBottom: "FOR REAL.",
    socials: [
      {
        label: "EMAIL",
        value: "ayushsrivastava.4642@gmail.com",
        href: "mailto:ayushsrivastava.4642@gmail.com",
      },
      {
        label: "LINKEDIN",
        value: "in/ayush-srivastava-94b3b9277",
        href: "https://www.linkedin.com/in/ayush-srivastava-94b3b9277/",
      },
      {
        label: "GITHUB",
        value: "github.com/Ayush-4642",
        href: "https://github.com/Ayush-4642",
      },
    ],
  },

  // 12 Named AI Agents that swarm & build the page live!
  agents: [
    { name: "Layout", color: "#3B82F6" },
    { name: "Type", color: "#F59E0B" },
    { name: "Motion", color: "#A855F7" },
    { name: "ML_Ops", color: "#10B981" },
    { name: "Copy", color: "#EC4899" },
    { name: "Assets", color: "#06B6D4" },
    { name: "Charts", color: "#FF4D1C" },
    { name: "Grid", color: "#84CC16" },
    { name: "Data", color: "#EAB308" },
    { name: "Shader", color: "#6366F1" },
    { name: "QA", color: "#14B8A6" },
    { name: "Deploy", color: "#F97316" },
  ],
};
