// src/data/portfolio.ts
// Single source of truth for all portfolio data

export const personalInfo = {
  name: "Dogga Pavan Sekhar",
  shortName: "Pavan",
  initials: "DPS",
  title: "AI Engineer",
  email: "doggapavansekhar@gmail.com",
  phone: "+91-79891 78201",
  location: "India",
  github: "https://github.com/dpavansekhar",
  linkedin: "https://linkedin.com/in/dogga-pavan-sekhar",
  portfolio: "https://portfolio-dogga-pavan-sekhar.vercel.app",
  tagline: "Building intelligent systems that matter.",
  summary:
    "AI & ML Engineer with hands-on experience designing deep learning pipelines, NLP systems, and computer vision models. Currently working as an Associate Solutions Engineer at Indus Valley Partners. Passionate about Generative AI, LLMs, and building production-ready intelligent applications.",
  typingRoles: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Python Developer",
    "Deep Learning Enthusiast",
    "Generative AI Developer",
    "Data Science Enthusiast",
  ],
};

export const skills = [
  {
    category: "Programming",
    icon: "Code2",
    color: "#818cf8",
    items: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 80 },
      { name: "Java", level: 70 },
      { name: "C / C++", level: 68 },
    ],
  },
  {
    category: "AI & Machine Learning",
    icon: "Brain",
    color: "#a78bfa",
    items: [
      { name: "Machine Learning", level: 90 },
      { name: "Deep Learning", level: 88 },
      { name: "NLP", level: 85 },
      { name: "Computer Vision", level: 82 },
      { name: "TensorFlow / Keras", level: 85 },
      { name: "Scikit-learn", level: 87 },
      { name: "Generative AI / LLMs", level: 80 },
    ],
  },
  {
    category: "Data Engineering",
    icon: "Database",
    color: "#38bdf8",
    items: [
      { name: "NumPy / Pandas", level: 92 },
      { name: "Data Pipelines", level: 82 },
      { name: "Power BI", level: 72 },
      { name: "Data Visualization", level: 80 },
      { name: "PostgreSQL", level: 75 },
    ],
  },
  {
    category: "Backend & APIs",
    icon: "Server",
    color: "#34d399",
    items: [
      { name: "REST APIs", level: 83 },
      { name: "FastAPI / Flask", level: 78 },
      { name: "Data Extraction & ETL", level: 80 },
      { name: "Web Scraping", level: 78 },
    ],
  },
  {
    category: "Tools & Cloud",
    icon: "Wrench",
    color: "#fb923c",
    items: [
      { name: "Git / GitHub", level: 88 },
      { name: "Linux", level: 75 },
      { name: "Docker", level: 65 },
      { name: "Google Colab", level: 90 },
      { name: "Jupyter Notebook", level: 92 },
      { name: "VS Code", level: 90 },
    ],
  },
];

export const experience = [
  {
    id: "ivp",
    company: "Indus Valley Partners",
    role: "Associate Solutions Engineer",
    type: "Full-time",
    duration: "Dec 2025 – Present",
    location: "Hybrid",
    color: "#818cf8",
    description:
      "Working with IVP's flagship fintech products and enterprise clients, diagnosing complex technical challenges and architecting solutions across portfolio management and analytics domains.",
    responsibilities: [
      "Collaborating with clients to understand technical requirements and pain points",
      "Supporting IVP product deployment and integration workflows",
      "Diagnosing and resolving client-side technical issues",
      "Bridging engineering and client success teams",
    ],
    tech: ["Python", "SQL", "REST APIs", "Financial Analytics"],
  },
  {
    id: "arinova",
    company: "Arinova Studio",
    role: "Machine Learning Engineer",
    type: "Remote Contract",
    duration: "Nov 2025 – Dec 2025",
    location: "Remote",
    color: "#a78bfa",
    description:
      "Designed and developed intelligent NLP-powered chatbots and automated web-scraping pipelines integrated with neural networks for data extraction and analysis.",
    responsibilities: [
      "Built advanced NLP chatbots with contextual understanding",
      "Engineered web-scraping pipelines feeding neural network models",
      "Automated data extraction and transformation workflows",
      "Optimized model inference for production deployment",
    ],
    tech: ["Python", "NLP", "Neural Networks", "Web Scraping", "REST APIs"],
  },
  {
    id: "chi-dl",
    company: "Centre of Health and Innovations",
    role: "Deep Learning Engineer",
    type: "Offline",
    duration: "Sept 2025 – Nov 2025",
    location: "On-site",
    color: "#38bdf8",
    description:
      "Designed and optimized deep learning data pipelines for respiratory image analysis, handling large-scale preprocessing, model training, and structured data storage.",
    responsibilities: [
      "Designed end-to-end data pipelines for medical image analysis",
      "Implemented large-scale data preprocessing for respiratory scans",
      "Trained and evaluated deep learning models for clinical use",
      "Structured and stored analytics data in PostgreSQL",
    ],
    tech: ["Python", "TensorFlow", "Keras", "PostgreSQL", "Computer Vision", "Data Pipelines"],
  },
  {
    id: "guni",
    company: "Ganpat University (GUNI)",
    role: "Summer Research Intern",
    type: "Online – Research Center",
    duration: "May 2025 – July 2025",
    location: "Remote",
    color: "#34d399",
    description:
      "Conducted research on AI-driven medical imaging and developed automated data preparation workflows. Won 1st Prize in Final Presentations for innovative research and communication.",
    responsibilities: [
      "Researched AI applications in medical imaging",
      "Developed automated data preparation and augmentation workflows",
      "Collaborated on dataset integration and performance evaluation",
      "Presented research findings — awarded 1st Prize",
    ],
    tech: ["Python", "AI/ML", "Medical Imaging", "Data Preparation", "Research"],
  },
  {
    id: "chi-ml",
    company: "Centre of Health and Innovations",
    role: "Project Associate Intern",
    type: "Offline",
    duration: "Feb 2025 – Apr 2025",
    location: "On-site",
    color: "#fb923c",
    description:
      "Built and optimized machine learning pipelines for sepsis and osteoporosis prediction, implementing structured data transformations for model training and validation.",
    responsibilities: [
      "Built ML pipelines for sepsis prediction models",
      "Developed osteoporosis classification workflows",
      "Implemented structured data transformations for model training",
      "Validated model performance across clinical datasets",
    ],
    tech: ["Python", "Scikit-learn", "Data Transformation", "ML Pipelines", "Healthcare AI"],
  },
];

export const projects = [
  {
    id: "food-freshness",
    title: "Food Freshness Detection",
    subtitle: "Using ML & Computer Vision",
    description:
      "A deep learning system that detects fruit freshness using clustering algorithms and convolutional neural networks including AlexNet, VGG16, and ResNet50, achieving 84% classification accuracy.",
    tags: ["Computer Vision", "Deep Learning", "CNN", "Python"],
    category: ["AI", "ML", "Computer Vision"],
    tech: ["Python", "TensorFlow", "Keras", "AlexNet", "VGG16", "ResNet50", "OpenCV", "NumPy"],
    metrics: { accuracy: "84%", models: "3 CNN architectures", type: "Classification" },
    gradient: "from-violet-500/20 to-indigo-500/20",
    icon: "🍎",
    github: "https://github.com/dpavansekhar",
    features: [
      "Multi-model CNN comparison (AlexNet, VGG16, ResNet50)",
      "K-means clustering for freshness grouping",
      "Real-time image classification",
      "84% accuracy on test dataset",
    ],
  },
  {
    id: "osteoporosis",
    title: "Osteoporosis Detection",
    subtitle: "Bone X-Ray Classification System",
    description:
      "Custom CNN and ensemble models for classifying bone X-rays into Normal, Osteopenia, and Osteoporosis categories with 89% accuracy, supporting clinical diagnostics.",
    tags: ["Medical AI", "Computer Vision", "CNN", "Healthcare"],
    category: ["AI", "ML", "Computer Vision"],
    tech: ["Python", "TensorFlow", "Keras", "Custom CNN", "Ensemble Models", "NumPy", "Pandas"],
    metrics: { accuracy: "89%", classes: "3 categories", domain: "Medical AI" },
    gradient: "from-blue-500/20 to-cyan-500/20",
    icon: "🦴",
    github: "https://github.com/dpavansekhar/Osteoporosis-Detection-using-Machine-Learning",
    stars: 7,
    featured: true,
    features: [
      "Custom CNN architecture for bone analysis",
      "Ensemble model voting for accuracy boost",
      "3-class classification: Normal / Osteopenia / Osteoporosis",
      "Clinical-grade preprocessing pipeline",
    ],
  },
  {
    id: "voice-assistant",
    title: "Voice Assistant for Rural India",
    subtitle: "Semantic FAQ Retrieval System",
    description:
      "A voice-enabled semantic FAQ assistant using Word2Vec and GloVe embeddings to retrieve relevant voice-based responses for rural users, bridging the digital literacy gap.",
    tags: ["NLP", "Voice AI", "Word2Vec", "GloVe"],
    category: ["AI", "NLP"],
    tech: ["Python", "Word2Vec", "GloVe", "NLP", "Speech Processing", "Semantic Search"],
    metrics: { type: "Semantic Retrieval", target: "Rural India", tech: "Word Embeddings" },
    gradient: "from-emerald-500/20 to-teal-500/20",
    icon: "🎙️",
    github: "https://github.com/dpavansekhar",
    features: [
      "Word2Vec and GloVe semantic embeddings",
      "Voice input → text → semantic matching",
      "Multi-language FAQ knowledge base",
      "Low-resource deployment optimization",
    ],
  },
  {
    id: "az-helper",
    title: "AZ Helper Chrome Extension",
    subtitle: "AI Coding Assistant",
    description:
      "A Chrome extension with an integrated AI chatbot to manage competitive programming queries, save code snippets, and maintain conversation history for developers.",
    tags: ["Chrome Extension", "AI Chatbot", "JavaScript", "LLM"],
    category: ["AI", "Web"],
    tech: ["JavaScript", "Chrome APIs", "AI/LLM", "HTML/CSS", "Local Storage"],
    metrics: { type: "Browser Extension", platform: "Chrome", use: "Dev Productivity" },
    gradient: "from-orange-500/20 to-amber-500/20",
    icon: "🧩",
    github: "https://github.com/dpavansekhar",
    features: [
      "AI chatbot for competitive coding queries",
      "Snippet manager with search",
      "Persistent conversation history",
      "One-click query from any webpage",
    ],
  },
  // ── GitHub Projects ──────────────────────────────────────────────────────────
  {
    id: "ai-travel-planner",
    title: "AI-Powered Travel Planner",
    subtitle: "Gemini AI + Streamlit Web App",
    description:
      "A web-based travel planning app built with Streamlit and Google Gemini AI that generates personalized day-by-day itineraries based on user preferences — destination, budget, duration, and interests.",
    tags: ["Generative AI", "Gemini", "Streamlit", "Python"],
    category: ["AI", "Web"],
    tech: ["Python", "Streamlit", "Google Gemini AI", "Google AI Studio API"],
    metrics: { type: "Live Web App", ai: "Gemini AI", ui: "Streamlit" },
    gradient: "from-sky-500/20 to-blue-500/20",
    icon: "✈️",
    github: "https://github.com/dpavansekhar/AI-Powered-Travel-Planner",
    demo: "https://ai-powered-travel-planner-4ovwedhmtnnguoczingkhz.streamlit.app/",
    featured: true,
    features: [
      "Personalized itineraries via Google Gemini AI",
      "User inputs: destination, budget, duration, interests",
      "Top attractions, dining spots, and daily cost estimates",
      "Deployed live on Streamlit Cloud",
    ],
  },
  {
    id: "face-recognition-attendance",
    title: "Real-Time Face Recognition Attendance",
    subtitle: "Automated Attendance System",
    description:
      "A real-time face recognition system that automates attendance tracking by identifying faces from a webcam feed, logging entries with timestamps — eliminating manual attendance processes.",
    tags: ["Computer Vision", "Face Recognition", "OpenCV", "Python"],
    category: ["AI", "ML", "Computer Vision"],
    tech: ["Python", "OpenCV", "Face Recognition", "Jupyter Notebook", "NumPy", "Pandas"],
    metrics: { type: "Real-Time CV", stars: "1 ⭐", interface: "Webcam" },
    gradient: "from-pink-500/20 to-rose-500/20",
    icon: "📸",
    github: "https://github.com/dpavansekhar/Real-Time-Face-Recognition-Attendance-System",
    stars: 1,
    features: [
      "Real-time face detection and recognition from webcam",
      "Automatic attendance logging with timestamps",
      "Face encoding storage for known individuals",
      "CSV export for attendance records",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech – Computer Science & Engineering (AI & ML)",
    institution: "Manav Rachna University",
    location: "Faridabad",
    duration: "2022 – 2026",
    score: "CGPA: 9.13",
    icon: "🎓",
    highlight: true,
  },
  {
    degree: "Board of Intermediate Education",
    institution: "Sri Chaitanya Junior College",
    location: "Vijayawada, Andhra Pradesh",
    duration: "2020 – 2022",
    score: "96.2%",
    icon: "📚",
    highlight: false,
  },
  {
    degree: "Board of Secondary Education",
    institution: "Viswabharati High School (EM)",
    location: "Rajendranagar, Gudivada, AP",
    duration: "2019 – 2020",
    score: "100%",
    icon: "🏫",
    highlight: false,
  },
];

export const achievements = [
  {
    title: "1st Prize – GUNI SSRP Final Presentations",
    description:
      "Awarded 1st Prize during the research internship at Ganpat University for innovative AI research presentation and communication skills.",
    icon: "🥇",
    color: "#fbbf24",
    year: "2025",
  },
  {
    title: "120 Days of Coding – Certificate of Appreciation",
    description:
      "Received a Certificate of Appreciation from Manav Rachna University Coding Club for completing 120 consecutive days of coding, demonstrating consistency and problem-solving.",
    icon: "💻",
    color: "#818cf8",
    year: "2024",
  },
  {
    title: "Newsletter Editor – CST, Sciences & IQAC",
    description:
      "Served as Newsletter Editor for multiple university departments, designing and delivering 10+ newsletters, magazines, and flyers while maintaining university branding.",
    icon: "📰",
    color: "#34d399",
    year: "2023–2024",
  },
];

export const certifications = [
  {
    title: "Data Analysis with Python",
    issuer: "IBM",
    icon: "🐍",
    color: "#818cf8",
    verified: true,
  },
  {
    title: "Python Fundamentals",
    issuer: "Infosys",
    icon: "📘",
    color: "#38bdf8",
    verified: true,
  },
  {
    title: "Neural Networks and Deep Learning",
    issuer: "IBM",
    icon: "🧠",
    color: "#a78bfa",
    verified: true,
  },
];

export const stats = [
  { label: "Projects Built", value: 7, suffix: "+" },
  { label: "Internships", value: 5, suffix: "" },
  { label: "CGPA", value: 9.13, suffix: "" },
  { label: "Board Score", value: 100, suffix: "%" },
];