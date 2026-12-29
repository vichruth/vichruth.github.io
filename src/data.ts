export interface SocialLink {
  label: string;
  display: string;
  url: string;
}

export interface ResearchItem {
  id: string;
  fig: string;
  institution: string;
  period: string;
  advisor: string;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  metricLabel: string;
  metricValue: string;
  metricNote: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  summary: string;
  tags: readonly string[];
  url?: string;
  note?: string;
  featured?: boolean;
}

export interface IndustryRole {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  metric?: string;
  skills: readonly string[];
}

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export interface PublicationItem {
  citation: string;
  title: string;
  status: string;
}

export interface FieldItem {
  id: string;
  fig: string;
  title: string;
  caption: string;
  category: "Meeting" | "Award" | "Press" | "Milestone";
  src: string;
  alt: string;
  featured?: boolean;
  contain?: boolean;
}

export const PORTFOLIO = {
  name: "Vichruth M",
  monogram: "VM",
  heroLine: "I make big models fit in small places.",
  roleLine: "Computer vision & edge AI student",
  location: "Tamil Nadu, India",
  email: "vichruth.victorious@gmail.com",
  education: [
    {
      school: "VIT Vellore",
      detail: "B.Tech Computer Science",
      period: "2024–2028 (expected)",
    },
    {
      school: "Maharishi International Residential School",
      detail: "Senior Secondary (CBSE) · 85%",
      period: "2024",
    },
  ],
  languages: [
    { name: "English", level: "professional" },
    { name: "Tamil", level: "native" },
    { name: "German", level: "elementary" },
  ],
  links: [
    { label: "GitHub", display: "github.com/vichruth", url: "https://github.com/vichruth" },
    { label: "LinkedIn", display: "linkedin.com/in/vichruth", url: "https://linkedin.com/in/vichruth" },
    { label: "Kaggle", display: "kaggle.com/vichruth", url: "https://kaggle.com/vichruth" },
    { label: "LeetCode", display: "leetcode.com/u/vichruth", url: "https://leetcode.com/u/vichruth" },
  ] satisfies readonly SocialLink[],
  heroFacts: [
    { label: "INSTITUTION", value: "VIT Vellore", sub: "B.Tech CSE · 2024–2028" },
    { label: "MARKET-1501", value: "92%", sub: "Rank-1 · IIIT Kottayam" },
    { label: "CLIENT PIPELINE", value: "5,832", sub: "leads loaded & enriched" },
    { label: "EDGE TARGET", value: "Pi 8 GB", sub: "offline 4-bit LLM + vision" },
  ],
  aboutSentences: [
    "I'm Vichruth M, a B.Tech Computer Science student at VIT Vellore in Tamil Nadu, India.",
    "I work on vision models that survive tight memory budgets—from multi-task person re-identification trained inside 6 GB VRAM to offline multimodal inference on a Raspberry Pi 8 GB.",
    "Outside research, I build production systems with human review gates, ship Android and web apps, and test every pipeline for the quiet bugs that don't raise exceptions.",
  ],
  researchInterests: [
    "Vision Transformers",
    "Person re-identification",
    "Multi-task learning",
    "Model compression and quantization",
    "Edge deployment",
    "Human-in-the-loop LLM systems",
  ],
  research: [
    {
      id: "iiit-kottayam",
      fig: "FIG. 02",
      institution: "IIIT Kottayam",
      period: "May–Jun 2026",
      advisor: "Dr. Sridhar Raj S",
      summary:
        "Extended TransReID (ViT-B/16) into a five-branch multi-task network: a 751-class identity head, three soft-biometric attribute heads, and a domain adversarial head with gradient reversal.",
      highlights: [
        "Trained within 6 GB VRAM using FP16 and gradient accumulation.",
        "Ran ablations across branches and loss terms.",
        "Three silent bugs kept Rank-1 at 0.3% beside a calm loss curve until fixed.",
      ],
      stack: ["ViT", "TransReID", "PyTorch", "FP16/INT8/4-bit quantization", "metric learning"],
      metricLabel: "Rank-1 · Market-1501",
      metricValue: "92%",
      metricNote: "final result on Market-1501",
    },
    {
      id: "nit-trichy",
      fig: "FIG. 03",
      institution: "NIT Tiruchirappalli",
      period: "Jun–Jul 2026",
      advisor: "Dr. B. Janet",
      summary:
        "Built a fully offline classroom engagement detection pipeline on a Raspberry Pi 8 GB paired with a 4-bit local language model.",
      highlights: [
        "Combined YuNet, SFace, YOLO11-pose, and MediaPipe.",
        "Flask admin portal; fixed XSS, CSRF, and session issues found in my own security review.",
        "Overhead camera scans seats on a 10 s interval and aggregates every 60 s.",
      ],
      stack: ["YOLO", "MediaPipe", "ONNX Runtime", "llama.cpp", "Raspberry Pi", "Flask"],
      metricLabel: "Attentive classification",
      metricValue: "~78%",
      metricNote: "on sample footage",
    },
  ] satisfies readonly ResearchItem[],
  silentBugs: [
    {
      id: "shape",
      node: "EVAL",
      short: "[3368, 2] matrix",
      detail: "Evaluation extracted a [3368, 2] feature matrix instead of [3368, 768].",
    },
    {
      id: "bnneck",
      node: "BNNECK",
      short: "Q/G point mismatch",
      detail:
        "Query and gallery embeddings were taken from different points relative to the BNNeck, so cosine similarity couldn't compare them.",
    },
    {
      id: "loss",
      node: "LOSS",
      short: "missing ID term",
      detail: "The primary identity loss term was missing from the total loss.",
    },
  ],
  automationPhases: [
    "01 Ingest",
    "02 Dedupe",
    "03 Enrich",
    "04 Verify",
    "05 Score",
    "06 Draft",
    "07 Human Gate",
    "08 Dispatch",
  ],
  projects: [
    {
      id: "shrinklens",
      name: "ShrinkLens",
      summary:
        "PyPI tool that quantizes ViT classifiers from FP32 to INT4 and measures size, accuracy, and latency.",
      tags: ["vit", "quantization", "pytorch", "onnx"],
      url: "https://github.com/vichruth/ShrinkLens",
      featured: true,
    },
    {
      id: "neurolog",
      name: "NeuroLog",
      summary:
        "Offline video search with CLIP and FAISS, about 0.284 s query latency over 1,414 frames, GPU memory about 1.5 GB to 600 MB.",
      tags: ["vit", "clip", "search", "offline", "pytorch", "quantization"],
      url: "https://github.com/vichruth/NeuroLog",
      featured: true,
    },
    {
      id: "pseudo",
      name: "Pseudo Is All You Need",
      summary: "Pseudocode compiler in C with a bytecode VM and C transpiler.",
      tags: ["c", "compiler"],
      url: "https://github.com/vichruth/Pseudo-Is-All-You-Need",
      featured: true,
    },
    {
      id: "veritas",
      name: "Veritas",
      summary:
        "Human-in-the-loop answer-script grading copilot being designed for rubric-decomposed scoring, blind PII redaction, and teacher override. FastAPI endpoints, SQLAlchemy schema, and pgvector:pg17 Docker stack initialized.",
      note: "In progress — architecture & schema initialized (not yet shipped)",
      tags: ["llm", "fastapi", "postgresql", "docker"],
      featured: true,
    },
    {
      id: "edgeid",
      name: "EdgeID",
      summary: "Sub-6 MB MobileNetV3 person re-ID on Android, offline.",
      tags: ["reid", "edge", "android", "offline", "pytorch"],
    },
    {
      id: "classroom-monitor",
      name: "Classroom Attentiveness Monitor",
      summary: "Multimodal edge AI on Raspberry Pi.",
      tags: ["edge", "vision", "llm", "offline", "onnx"],
      url: "https://github.com/vichruth/classroom_attentiveness",
    },
    {
      id: "inboxiq",
      name: "InboxIQ",
      summary: "Browser extension that triages student email, bring-your-own-key.",
      tags: ["llm", "fastapi", "extension"],
    },
    {
      id: "niki-lauda",
      name: "NIKI-LAUDA-AI",
      summary: "50 Hz UDP race telemetry with an LSTM for tyre degradation.",
      tags: ["pytorch", "realtime", "telemetry"],
    },
    {
      id: "bug-detector",
      name: "Low-Parameter AI Bug Detector",
      summary: "CodeT5 with LoRA, offline, Flask.",
      tags: ["llm", "lora", "offline", "flask", "pytorch"],
    },
    {
      id: "ffcs-buddy",
      name: "FFCS-Buddy",
      summary: "Semantic course search, FastAPI.",
      note: "2nd Prize, Hackademia graVITas '25",
      tags: ["search", "nlp", "fastapi"],
    },
  ] satisfies readonly ProjectItem[],
  featuredIndustry: {
    id: "freelance-automation",
    role: "Freelance AI and Automation Engineer",
    org: "Australian migration-services client",
    period: "2025–present",
    summary:
      "Built an 8-phase B2B lead pipeline on self-hosted n8n with 15+ API integrations and a Next.js review dashboard. Loaded and enriched 5,832 scraped leads. Every phase is decoupled, and no AI output reaches a customer without a person approving it.",
    metric: "5,832 leads · 15+ APIs · 8 phases",
    skills: ["n8n", "Next.js", "TypeScript", "Docker", "PostgreSQL"],
  } satisfies IndustryRole,
  trainingLog: [
    {
      id: "padasalai",
      role: "App Developer",
      org: "Padasalai",
      period: "Nov 2024–Jan 2026",
      summary:
        "Web app, Kotlin Android app, and React admin dashboard on Firebase across 12 releases. Award from Padasalai and Sura Publications leadership.",
      metric: "12 releases",
      skills: ["Kotlin", "React", "TypeScript", "Firebase"],
    },
    {
      id: "kalkini",
      role: "ML Intern",
      org: "KalkiNi AI Surveillance",
      period: "Feb–Sep 2025",
      summary: "Video pipelines cutting preprocessing time by 35%.",
      metric: "-35% preprocessing",
      skills: ["Python", "OpenCV", "YOLO", "Linux"],
    },
    {
      id: "cloudstier",
      role: "AI Intern",
      org: "Cloudstier",
      period: "May–Jun 2025",
      summary: "On-premise chatbot built with Django and Microsoft Phi.",
      skills: ["Python", "Django", "llama.cpp", "Hugging Face"],
    },
    {
      id: "boardly",
      role: "Product Developer",
      org: "Boardly.in",
      period: "Jan–Feb 2025",
      summary: "Node.js backend serving 1,000+ students and 20 partner schools in 37 days.",
      metric: "1,000+ students · 37 days",
      skills: ["Node.js", "Express", "JavaScript", "SQL"],
    },
  ] satisfies readonly IndustryRole[],
  skills: [
    {
      category: "Languages",
      items: ["Python", "C++", "C", "Kotlin", "TypeScript", "JavaScript", "Java", "SQL"],
    },
    {
      category: "ML & Training",
      items: ["PyTorch", "TensorFlow", "Hugging Face", "scikit-learn", "XGBoost", "LoRA/PEFT"],
    },
    {
      category: "Vision & Retrieval",
      items: ["ViT", "TransReID", "CLIP", "metric learning", "OpenCV", "ONNX Runtime", "YOLO", "MediaPipe", "FAISS"],
    },
    {
      category: "Compression & Edge",
      items: ["FP16/INT8/4-bit quantization", "pruning", "TinyML", "llama.cpp", "Raspberry Pi", "Android inference"],
    },
    {
      category: "Backend & Web",
      items: ["FastAPI", "Flask", "Django", "Node.js", "Express", "Next.js", "React", "PostgreSQL", "SQLite", "Firebase"],
    },
    {
      category: "Infra & Workflow",
      items: ["n8n", "Docker", "Git", "Linux"],
    },
  ] satisfies readonly SkillGroup[],
  publications: [
    {
      citation: "Vichruth M, Sridhar Raj S.",
      title: "Person Re-Identification using Multi-Task Vision Transformers with Domain Adversarial Training.",
      status: "Pending publication · IEEE journal · 2026",
    },
    {
      citation: "With Dr. B. Janet (NIT Tiruchirappalli).",
      title: "Edge-deployed multimodal classroom engagement detection.",
      status: "In preparation",
    },
  ] satisfies readonly PublicationItem[],
  awards: [
    "Best Gamification in Education Startup Winner, Indian Education Summit (42nd Edition, Bangalore) — OneZ Quiz",
    "2nd Prize, Hackademia graVITas '25",
    "2nd Runner-Up, National Ideathon 2024 (\"Pre-Cog Brakes\")",
    "Competitor, FREUID Challenge 2026 (IJCAI-ECAI)",
    "Kaggle March Machine Learning Mania 2026 and NeuroGolf 2026 competitor",
  ],
  onezShowcase: {
    title: "OneZ Quiz",
    mascotName: "Yaazhi",
    mascotSrc: "/field/yaazhi.webp",
    summary:
      "Tamil/English quiz and exam-prep Android app for Tamil Nadu school and competitive-exam students, featuring Yaazhi daily streaks, offline support, and teacher classrooms. Featured in Dinakaran and Malaimurasu (27 Dec 2026) following the DIET Kaliyampoondi launch in Kancheepuram District.",
    stats: [
      { label: "GOOGLE PLAY", value: "10K+" },
      { label: "RATING", value: "4.7★" },
      { label: "PRESS", value: "2 dailies" },
    ],
  },
  fieldRecognition: [
    {
      id: "director-formal",
      fig: "F-01",
      category: "Meeting",
      title: "Director of School Education, Tamil Nadu",
      caption: "Presenting the OneZ Quiz Android app and project dossier to the Director of School Education, Tamil Nadu.",
      src: "/field/director-formal.webp",
      alt: "Vichruth M presenting the OneZ Quiz tablet and dossier to the Director of School Education, Tamil Nadu",
      featured: true,
    },
    {
      id: "director-candid",
      fig: "F-02",
      category: "Meeting",
      title: "Appreciation · School Education Directorate",
      caption: "Candid moment with the Director of School Education, Tamil Nadu during the OneZ Quiz presentation.",
      src: "/field/director-candid.webp",
      alt: "Director of School Education, Tamil Nadu smiling and appreciating Vichruth M during the OneZ Quiz presentation",
      featured: true,
    },
    {
      id: "director-review",
      fig: "F-03",
      category: "Meeting",
      title: "Dossier Walkthrough · School Education Directorate",
      caption: "Director of School Education, Tamil Nadu reviewing the OneZ Quiz documentation.",
      src: "/field/director-review.webp",
      alt: "Director of School Education, Tamil Nadu reading the OneZ Quiz dossier alongside Vichruth M",
    },
    {
      id: "collector-tirupattur",
      fig: "F-04",
      category: "Meeting",
      title: "District Collector, Tirupattur District",
      caption: "Presenting OneZ Quiz to the District Collector, Tirupattur District.",
      src: "/field/collector-tirupattur.webp",
      alt: "Vichruth M presenting OneZ Quiz on a tablet to the Tirupattur District Collector",
      contain: true,
    },
    {
      id: "ceo-tirupattur",
      fig: "F-05",
      category: "Meeting",
      title: "Chief Educational Officer, Tirupattur District",
      caption: "Meeting the Chief Educational Officer (CEO), School Education Department, Tirupattur District.",
      src: "/field/ceo-tirupattur.webp",
      alt: "Vichruth M with the Chief Educational Officer of Tirupattur District holding the OneZ Quiz tablet",
      contain: true,
    },
    {
      id: "diet-kancheepuram",
      fig: "F-06",
      category: "Meeting",
      title: "DIET Principal Valarmathi · Kancheepuram",
      caption: "Official district launch of OneZ Quiz with Principal Valarmathi at DIET Kaliyampoondi, Kancheepuram District (27 Dec 2026).",
      src: "/field/diet-kancheepuram.webp",
      alt: "Vichruth M launching OneZ Quiz with Principal Valarmathi at DIET Kaliyampoondi, Kancheepuram District",
      featured: true,
      contain: true,
    },
    {
      id: "onez-10k",
      fig: "F-07",
      category: "Milestone",
      title: "OneZ Quiz · 10K+ Installations",
      caption: "Crossed 10,000+ installations on Google Play across Tamil Nadu — celebrated with Yaazhi (Dec 2026).",
      src: "/field/onez-10k.webp",
      alt: "Editorial milestone graphic celebrating OneZ Quiz crossing 10,000+ installations on Google Play with the Yaazhi mascot",
      featured: true,
    },
    {
      id: "ies-award",
      fig: "F-08",
      category: "Award",
      title: "Indian Education Summit · Bangalore",
      caption: "Best Gamification in Education Startup Winner trophy and certificate — 42nd Edition, Bangalore (OneZ Quiz).",
      src: "/field/ies-award.webp",
      alt: "Trophy and certificate for Best Gamification in Education Startup Winner presented to OneZ Quiz at the 42nd Indian Education Summit in Bangalore",
      featured: true,
      contain: true,
    },
    {
      id: "ies-profile",
      fig: "F-09",
      category: "Award",
      title: "Awardee · 42nd Indian Education Summit",
      caption: "Representing OneZ Quiz at the 42nd Indian Education Summit, Bangalore.",
      src: "/field/ies-profile.webp",
      alt: "Vichruth M wearing the awardee badge at the 42nd Indian Education Summit in Bangalore",
      featured: true,
    },
    {
      id: "press-1",
      fig: "F-10",
      category: "Press",
      title: "Dinakaran & Malaimurasu · 27 Dec 2026",
      caption: "Official launch of OneZ Quiz by Principal Valarmathi, DIET Kaliyampoondi, Kancheepuram District. Tap to zoom and read.",
      src: "/field/press-clip-1.webp",
      alt: "Tamil newspaper article from 27 December 2026 covering the launch of OneZ Quiz by DIET Kaliyampoondi Principal Valarmathi in Kancheepuram",
      contain: true,
    },
    {
      id: "press-2",
      fig: "F-11",
      category: "Press",
      title: "Dinakaran & Malaimurasu · 27 Dec 2026",
      caption: "Press report on the Kancheepuram DIET launch highlighting OneZ Quiz for public exam preparation. Tap to zoom and read.",
      src: "/field/press-clip-2.webp",
      alt: "Tamil newspaper column dated 27-12-2026 featuring Vichruth M and DIET Kaliyampoondi Principal Valarmathi launching OneZ Quiz",
      contain: true,
    },
    {
      id: "onez-playstore",
      fig: "F-12",
      category: "Milestone",
      title: "Google Play · Earlier 5K+ Snapshot",
      caption: "Earlier Play Store snapshot showing 5K+ downloads and a 4.7★ rating across 14 reviews (now 10K+ installations).",
      src: "/field/onez-playstore.webp",
      alt: "Google Play Store screenshot showing OneZ Quiz with 5K+ downloads and a 4.7 star rating",
      contain: true,
    },
  ] satisfies readonly FieldItem[],
  certifications: [
    "Machine Learning Specialization (DeepLearning.AI / Stanford Online)",
    "IIIT Kottayam research internship and AI to Vision",
    "NIT Trichy summer internship",
    "Generative AI Bootcamp, VIT",
    "App Development Workshop, IIT Madras",
  ],
  leadership: [
    "Junior Core Member, Electronics Club VIT",
    "AI Campus Ambassador, Masters' Union",
    "Founding technical contributor, Aazhi Dynamics (underwater ROV perception)",
  ],
} as const;
