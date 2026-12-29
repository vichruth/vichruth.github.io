import type {
  Award,
  Education,
  Experience,
  MetricItem,
  Profile,
  Project,
  Publication,
  SkillDomain,
} from "./types";

export const profile: Profile = {
  name: "VICHRUTH M",
  tagline: "Computer Vision • Vision Transformers • Edge AI & Systems",
  manifesto:
    "Engineering lean, first-principles intelligence with the precision and durability of carved granite—bridging research-grade Vision Transformers with offline Edge AI and systems architecture.",
  availability: "Open to ML / CV Research, Edge AI & Systems Roles",
  email: "vichruth.victorious@gmail.com",
  secondaryEmail: "vichruth.m2024@vitstudent.ac.in",
  location: "Vellore, Tamil Nadu, India",
  resumeUrl: "/resume.pdf",
  links: {
    github: "https://github.com/vichruth",
    // Matches public/resume.pdf (Aug 2026); swap to vichruthm9099 if that is the active handle.
    linkedin: "https://linkedin.com/in/vichruth",
    kaggle: "https://kaggle.com/vichruth",
    leetcode: "https://leetcode.com/u/vichruth",
  },
};

export const meikeerthiMetrics: MetricItem[] = [
  {
    value: "92.4%",
    label: "Market-1501 Rank-1",
    sub: "ViT-MTL Re-ID (90.1% mAP)",
  },
  {
    value: "4-BIT",
    label: "Edge Quantization",
    sub: "ShrinkLens (PyPI) & ONNX",
  },
  {
    value: "2024–28",
    label: "B.Tech CSE",
    sub: "VIT Vellore",
  },
  {
    value: "NIT / IIIT",
    label: "Research Internships",
    sub: "Trichy & Kottayam",
  },
];

export const projects: Project[] = [
  {
    id: "vit-mtl-reid",
    title: "ViT-MTL Person Re-Identification",
    subtitle: "ACQM Attribute-Conditioned Attention & Multi-Task ViT",
    tag: "Computer Vision",
    categories: ["cv"],
    featured: true,
    summary:
      "Attribute-aware Vision Transformer with multi-task learning, multi-seed paired ablations, and k-reciprocal re-ranking achieving 92.4% Rank-1 / 90.1% mAP on Market-1501.",
    breakdown:
      "Extended TransReID (ViT-B/16) with attribute-conditioned query modulation (ACQM) and a five-branch multi-task setup including domain-adversarial training (GRL). Evaluated with multi-seed paired ablations, orthogonal part pooling, triplet + BNNeck loss, and k-reciprocal re-ranking across cross-camera benchmarks.",
    points: [
      "Injected soft-biometric attribute predictions directly into late-block attention queries in a single forward pass.",
      "Reached 92.4% Rank-1 / 90.1% mAP on Market-1501 and 64.7% Rank-1 on CUHK03 with k-reciprocal re-ranking (pre-rerank single-seed ACQM baseline: 92.0% Rank-1 / 80.5 mAP).",
      "Built the full Torchreid-based research pipeline—attribute loaders, multi-task + triplet + BNNeck engine, and publication figures—inside a 6 GB VRAM budget.",
    ],
    metrics: [
      { value: "92.4%", label: "Market-1501 Rank-1" },
      { value: "90.1%", label: "Market-1501 mAP" },
      { value: "64.7%", label: "CUHK03 Rank-1" },
    ],
    techStack: ["PyTorch", "Vision Transformers", "TransReID", "Multi-Task Learning", "LaTeX"],
    codeHighlight: {
      filename: "vit_adapter.py",
      language: "python",
      code: `# ACQM: inject predicted attributes into the attention Query
# of the late transformer blocks — one forward pass, no re-ranking.

class AttributeConditionedBlock(nn.Module):
    def __init__(self, dim, num_attrs):
        super().__init__()
        self.attr_proj = nn.Linear(num_attrs, dim)
        self.gate = nn.Parameter(torch.zeros(1))  # learn how much to trust attrs

    def modulate_query(self, q, attr_logits):
        # soft-biometric predictions (gender, bag, sleeve...) -> query space
        attr_embed = self.attr_proj(attr_logits.softmax(dim=-1))
        # gated residual: starts at identity, learns modulation strength
        return q + torch.tanh(self.gate) * attr_embed.unsqueeze(1)

# Pre-rerank ablation on Market-1501 (single seed):
#   Baseline ViT-MTL : Rank-1 91.2 | mAP 79.8
#   + ACQM (ours)    : Rank-1 92.0 | mAP 80.5`,
    },
  },
  {
    id: "shrinklens",
    title: "ShrinkLens",
    subtitle: "Model Compression Toolkit — Published on PyPI",
    tag: "Edge AI",
    categories: ["edge"],
    featured: true,
    summary:
      "Open-source Python package and CLI that quantizes vision models across FP32 → FP16 → INT8 → INT4 with layer-wise sensitivity profiling and live hardware benchmarks.",
    breakdown:
      "One command walks a Vision Transformer image classifier through four precision levels and prints measured model size on disk, top-1 accuracy, and inference latency directly on the user's own hardware—no estimates, no mocks.",
    points: [
      "Profiles layer-wise quantization sensitivity before committing weights to compact 4-bit representations.",
      "Every metric—size on disk, accuracy, latency—is measured live at runtime on the target machine.",
      "Packaged and published on PyPI; installable via `pip install shrinklens`.",
    ],
    metrics: [
      { value: "FP32→INT4", label: "Precision Sweep" },
      { value: "Measured", label: "Live Hardware Stats" },
      { value: "PyPI", label: "Published Package" },
    ],
    techStack: ["Python", "PyTorch", "ONNX", "4-bit Quantization", "ViT"],
    githubUrl: "https://github.com/vichruth/ShrinkLens",
  },
  {
    id: "edge-classroom",
    title: "Offline Edge Classroom Pipeline",
    subtitle: "Multi-Threaded Vision & Audio AI on Raspberry Pi",
    tag: "Edge AI",
    categories: ["edge", "cv"],
    featured: true,
    summary:
      "Multi-threaded, 100% offline classroom attentiveness and teacher speech analysis architecture (VisionAgent with ONNX Runtime + AudioAgent with Vosk) on an 8 GB Raspberry Pi.",
    breakdown:
      "Developed at NIT Tiruchirappalli to run entirely offline on ARM CPU with zero cloud calls. Decouples visual detection/engagement (YuNet, SFace, YOLO11-pose, MediaPipe via ONNX Runtime) from continuous speech transcription (Vosk), paired with a Flask admin portal and automated end-of-period HTML email reports.",
    points: [
      "Built dual-agent multi-threaded execution: VisionAgent (YuNet → SFace → attentiveness classification) alongside AudioAgent (Vosk).",
      "Automated attendance every 5 s, aggregate snapshots every 5 min, and scheduled HTML email reports with charts.",
      "Delivered Flask admin portal for bulk Excel + photo-ZIP enrollment, timetable import, live monitoring, and SQLite/Excel export.",
    ],
    metrics: [
      { value: "Pi 4 (8 GB)", label: "ARM CPU Target" },
      { value: "100%", label: "Offline Execution" },
      { value: "2 Agents", label: "Vision + Audio" },
    ],
    techStack: ["ONNX Runtime", "Vosk", "OpenCV", "YuNet / SFace", "Flask", "Raspberry Pi", "SQLite"],
    githubUrl: "https://github.com/vichruth/classroom_attentiveness",
  },
  {
    id: "veritas",
    title: "Veritas Grading Copilot",
    subtitle: "AI-Assisted Grading & Semantic Retrieval Backend",
    tag: "Systems",
    categories: ["systems"],
    featured: true,
    summary:
      "Full-stack AI-assisted grading engine and semantic retrieval backend with structured PDF parsing, pgvector indexing, and containerized deployment.",
    breakdown:
      "Parses structured academic PDFs via PyMuPDF, persists dense vector embeddings in PostgreSQL with pgvector, and exposes an async FastAPI service wired through SQLAlchemy and Docker for reproducible deployment.",
    points: [
      "Structured academic PDF ingestion pipeline powered by PyMuPDF.",
      "Semantic retrieval backed by PostgreSQL + pgvector indexing.",
      "Clean async FastAPI backend with SQLAlchemy ORM and Docker packaging.",
    ],
    metrics: [
      { value: "pgvector", label: "Semantic Retrieval" },
      { value: "FastAPI", label: "Async Backend" },
      { value: "Docker", label: "Reproducible Deploy" },
    ],
    techStack: ["FastAPI", "SQLAlchemy", "PyMuPDF", "PostgreSQL", "pgvector", "Docker"],
  },
  {
    id: "semantic-ranker",
    title: "5-Stage Semantic Ranking Engine",
    subtitle: "Retrieve-to-Explain Candidate Matching Pipeline",
    tag: "CV / Systems",
    categories: ["cv", "systems"],
    featured: true,
    summary:
      "High-throughput candidate-to-job matching pipeline combining Bi-Encoders, FAISS vector retrieval, Cross-Encoder reranking, XGBoost, and SHAP explainability.",
    breakdown:
      "Separates recall from precision across five stages: dense Bi-Encoder embeddings feed a FAISS approximate nearest-neighbor index, narrowed candidates pass through Cross-Encoder reranking, tabular signals enter XGBoost, and SHAP exposes transparent feature attributions for every score.",
    points: [
      "5-stage retrieve-to-explain architecture balancing latency and ranking fidelity.",
      "Pairs dense neural retrieval (FAISS + Bi-Encoders) with Cross-Encoder precision reranking.",
      "Surfaces auditable decision factors via XGBoost scoring and SHAP explanations.",
    ],
    metrics: [
      { value: "5 Stages", label: "Retrieve-to-Explain" },
      { value: "FAISS", label: "Vector Search" },
      { value: "SHAP", label: "Explainable Scoring" },
    ],
    techStack: ["FAISS", "Transformers", "Bi-Encoders", "Cross-Encoders", "XGBoost", "SHAP"],
  },
  {
    id: "rov-rd",
    title: "Underwater ROV R&D Architecture",
    subtitle: "Marine Robotics Phase 2 Systems Engineering",
    tag: "Systems",
    categories: ["systems"],
    featured: true,
    summary:
      "Phase 2 marine robotics R&D covering hydrostatic pressure modeling, hull and thruster subsystem specifications, and full CAPEX/OPEX bill-of-materials auditing.",
    breakdown:
      "Directed Phase 2 systems engineering and technical due diligence for an underwater Remotely Operated Vehicle startup—translating depth and payload constraints into verifiable pressure hull geometry, propulsion specs, and full lifecycle cost breakdowns.",
    points: [
      "Authored hydrostatic pressure calculations and structural margin checks for target depth.",
      "Specified hull, buoyancy, and thruster subsystems for modular assembly.",
      "Delivered comprehensive CAPEX/OPEX bill-of-materials audit for deployment planning.",
    ],
    metrics: [
      { value: "Phase 2", label: "Systems Architecture" },
      { value: "Hydrostatic", label: "Pressure Modeling" },
      { value: "CAPEX/OPEX", label: "Full BOM Audit" },
    ],
    techStack: ["Hydrostatic Analysis", "Systems R&D", "Embedded Specs", "BOM Auditing"],
  },
  {
    id: "edge-id",
    title: "EdgeID",
    subtitle: "Offline Person Re-ID on Android",
    tag: "Edge AI",
    categories: ["edge", "cv"],
    summary:
      "Two-stage person detection + 256-D re-identification pipeline running completely offline on an Android phone with a sub-6 MB model budget.",
    breakdown:
      "Trained a MobileNetV3-Large embedding network with batch-hard triplet loss on Market-1501, then shipped a Kotlin Android app that registers a group once and matches people live across a camera feed with zero network calls.",
    points: [
      "Sub-6 MB MobileNetV3-Large embedding network trained with batch-hard triplet loss.",
      "Live two-stage pipeline: on-device detector → 256-D embedding → nearest-neighbor match.",
      "No photos ever leave the device—zero cloud inference or telemetry.",
    ],
    metrics: [
      { value: "256-D", label: "Embedding Size" },
      { value: "<6 MB", label: "Model Budget" },
      { value: "Zero", label: "Network Calls" },
    ],
    techStack: ["Kotlin", "Android", "MobileNetV3", "Triplet Loss", "PyTorch"],
  },
  {
    id: "neuro-log",
    title: "NeuroLog",
    subtitle: "Edge-Native Semantic Video Search",
    tag: "Computer Vision",
    categories: ["cv", "edge"],
    summary:
      "Fully offline, zero-shot video search engine powered by FP16 CLIP and FAISS—query raw footage in natural language inside a 6 GB laptop GPU.",
    breakdown:
      "Casts CLIP (ViT-B/32) and input tensors to FP16 to fit inside 6 GB VRAM without noticeable retrieval loss. L2-normalized 512-D embeddings sit inside a local FAISS inner-product index for fast cosine-similarity lookup.",
    points: [
      "Open-vocabulary retrieval with CLIP ViT-B/32—search anything with zero task-specific training.",
      "Manual FP16 weight casting slashed GPU footprint to fit a 6 GB VRAM budget.",
      "0.284 s query latency across a 1,414-frame index measured on an RTX 4050.",
    ],
    metrics: [
      { value: "0.284 s", label: "Query Latency" },
      { value: "6 GB", label: "VRAM Budget" },
      { value: "Zero-Shot", label: "Open Vocabulary" },
    ],
    techStack: ["PyTorch", "CLIP", "FAISS", "OpenCV", "Streamlit", "NumPy"],
    githubUrl: "https://github.com/vichruth/NeuroLog",
    codeHighlight: {
      filename: "search_engine.py",
      language: "python",
      code: `# FP16 CLIP + normalized FAISS inner-product index.
# Normalized vectors => inner product == cosine similarity.

model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
model = model.half().to("cuda").eval()   # fit the 6GB VRAM budget

index = faiss.IndexFlatIP(512)

def ingest(video_path, fps=1):
    for ts, frame in sample_frames(video_path, fps):     # OpenCV temporal loop
        pixel = preprocess(frame).unsqueeze(0).half().cuda()
        with torch.no_grad():
            v = model.get_image_features(pixel_values=pixel)
        v = torch.nn.functional.normalize(v, dim=-1)
        index.add(v.cpu().float().numpy())

def search(query, k=3):
    t = tokenizer(query, return_tensors="pt").to("cuda")
    q = normalize(model.get_text_features(**t))
    return index.search(q.cpu().float().numpy(), k)  # 0.284s over 1,414 frames`,
    },
  },
  {
    id: "niki-lauda",
    title: "NIKI-LAUDA-AI",
    subtitle: "Real-Time AI Race Engineer",
    tag: "Systems",
    categories: ["systems"],
    summary:
      "Intercepts 60 Hz binary UDP racing telemetry, predicts tyre degradation and lap-time delta with a ~54k-param LSTM, and streams to a live Pit Wall dashboard.",
    breakdown:
      "Unpacks high-frequency C-struct UDP packets into a canonical frame format (with CSV replay mode for offline demos), runs a 2-layer PyTorch LSTM over a 30-frame window, and falls back transparently to a physics heuristic reporting active mode: LSTM / HEURISTIC.",
    points: [
      "Decodes 60 Hz binary C-struct UDP telemetry with CSV replay fallback.",
      "~54k-parameter 2-layer PyTorch LSTM over a rolling 30-frame window.",
      "Node + Socket.IO Pit Wall dashboard with shift lights, tyre grid, and MoTeC-style traces.",
    ],
    metrics: [
      { value: "60 Hz", label: "UDP Telemetry" },
      { value: "~54k", label: "LSTM Params" },
      { value: "30 Frames", label: "Rolling Window" },
    ],
    techStack: ["PyTorch", "LSTM", "Python Struct", "UDP Sockets", "Node.js", "Socket.IO"],
    githubUrl: "https://github.com/vichruth/pit-window-predictor",
    codeHighlight: {
      filename: "telemetry_client.py",
      language: "python",
      code: `# 60Hz binary C-struct UDP interceptor -> canonical frames
sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
sock.bind(("0.0.0.0", 20777))

def live_udp_frames():
    while True:
        data, _ = sock.recvfrom(2048)
        header = struct.unpack_from("<HBBBBQfIBB", data)
        if header[5] == PACKET_CAR_TELEMETRY:
            yield decode_telemetry(data)   # speeds, tyre temps, wear

# Rolling 30-frame window -> 2-layer LSTM (~54k params)
# outputs: [lap_delta, wear_FL, wear_FR, wear_RL, wear_RR]
window = deque(maxlen=30)
for frame in live_udp_frames():
    window.append(featurize(frame))
    if len(window) == 30:
        pred = race_lstm(torch.tensor([list(window)]))
        socketio.emit("prediction", pred.tolist())  # -> Pit Wall`,
    },
  },
  {
    id: "inboxiq",
    title: "InboxIQ",
    subtitle: "Student Email Copilot (Manifest V3 + FastAPI)",
    tag: "Systems",
    categories: ["systems"],
    summary:
      "Bring-your-own-key browser extension and FastAPI backend for LLM email triage, deadline reminders, and deterministic + LLM scam detection.",
    breakdown:
      "Scores emails against user-declared interests, extracts deadlines into scheduled browser notifications, and pairs unit-tested red-flag rules with LLM reasoning. Swaps between Groq and local Ollama via one environment variable while storing zero credentials on the server.",
    points: [
      "Bring-your-own-key design: server stores zero API credentials.",
      "Combines deterministic red-flag rules with LLM reasoning on opportunity emails.",
      "Swappable cloud (Groq) or local (Ollama) provider behind a single env variable.",
    ],
    metrics: [
      { value: "Zero", label: "Stored Credentials" },
      { value: "Groq/Ollama", label: "Swappable LLM" },
      { value: "MV3", label: "Chrome & Firefox" },
    ],
    techStack: ["Python", "FastAPI", "Manifest V3", "Groq", "Ollama"],
  },
  {
    id: "pseudo-compiler",
    title: "Pseudo Is All You Need",
    subtitle: "Dual-Backend Pseudocode Compiler with ML Input Layer",
    tag: "Systems",
    categories: ["systems"],
    summary:
      "Classical lexer/parser/IR compiler targeting both a bytecode VM and ahead-of-time C codegen, paired with an ML layer that adapts to user typing habits.",
    breakdown:
      "Engineered around a single shared intermediate representation so both execution backends reuse every phase above code generation, while the adaptive input layer distinguishes genuine syntax errors from personal shorthand and typos.",
    points: [
      "Shared IR feeding both a bytecode VM (fast iteration) and AOT→C compilation.",
      "Adaptive ML layer learning per-user typos and habitual shorthand.",
      "Full classical front-end: lexer, parser, and IR lowering.",
    ],
    metrics: [
      { value: "VM + C", label: "Dual Backends" },
      { value: "Shared IR", label: "Unified Front-End" },
      { value: "ML-Adaptive", label: "Error Correction" },
    ],
    techStack: ["Compilers", "Bytecode VM", "C Codegen", "Python", "ML Correction"],
  },
  {
    id: "eelam-flame",
    title: "Project Eelam Flame",
    subtitle: "Offline GenAI Pipeline for Sensitive Testimonies",
    tag: "Edge AI",
    categories: ["edge", "systems"],
    summary:
      "Zero-trust, fully offline local Gemma RAG pipeline over an encrypted vector database designed to preserve sensitive Eelam Tamil testimonies privately.",
    breakdown:
      "Blocks all outbound network access so testimony records never leave local hardware. Runs a local Gemma model with Fernet-encrypted vector payloads and extracts structured semantic metadata offline.",
    points: [
      "Strict offline environment with zero external API calls.",
      "Local RAG agent operating against an encrypted vector store.",
      "Preserves linguistic nuances of Eelam Tamil testimonies confidentially.",
    ],
    metrics: [
      { value: "0%", label: "Network Activity" },
      { value: "Gemma", label: "Local Model" },
      { value: "Encrypted", label: "Vector Store" },
    ],
    techStack: ["Gemma", "FAISS", "Cryptography", "Sentence-Transformers", "Python"],
    githubUrl: "https://github.com/vichruth/Eelam-Flame",
    codeHighlight: {
      filename: "secure_rag.py",
      language: "python",
      code: `# Encrypted, fully-offline vector store for a local RAG agent
from cryptography.fernet import Fernet

class ZeroTrustRAG:
    def __init__(self, key: bytes):
        self.fernet = Fernet(key)
        self.llm = load_local("gemma-2b-it")   # no API, no network

    def decrypt_search(self, encrypted_vec: bytes):
        raw = self.fernet.decrypt(encrypted_vec)
        vector = np.frombuffer(raw, dtype=np.float32)
        return torch.from_numpy(vector.copy()).half()`,
    },
  },
  {
    id: "ffcs-buddy",
    title: "FFCS-Buddy",
    subtitle: "Hybrid Lexical + Semantic Course Search",
    tag: "Systems",
    categories: ["systems"],
    summary:
      "2nd Prize winner at Hackademia (graVITas'25): sub-15 ms FastAPI search fusing TF-IDF lexical matching with 384-D MiniLM embeddings.",
    breakdown:
      "Designed for VIT course registration to handle exact course codes via TF-IDF and fuzzy natural-language queries via all-MiniLM-L6-v2 dense embeddings behind a low-latency FastAPI router.",
    points: [
      "Hybrid TF-IDF + 384-D all-MiniLM-L6-v2 scoring.",
      "Sub-15 ms query latency on FastAPI + Uvicorn.",
      "Awarded 2nd Prize at Hackademia (graVITas'25).",
    ],
    metrics: [
      { value: "<15 ms", label: "Query Latency" },
      { value: "384-D", label: "MiniLM Embeddings" },
      { value: "2nd Prize", label: "Hackademia '25" },
    ],
    techStack: ["FastAPI", "Sentence-Transformers", "TF-IDF", "Uvicorn", "Python"],
    githubUrl: "https://github.com/vichruth/FFCS_Buddy",
  },
];

// Strictly sorted newest start date first (reverse chronological order).
export const experiences: Experience[] = [
  {
    id: "rov-startup",
    period: "OCT 2026",
    role: "R&D Analyst",
    company: "Underwater ROV Startup",
    location: "Remote",
    type: "R&D",
    featured: true,
    summary:
      "Led Phase 2 hydrostatic pressure calculations, hull and thruster subsystem specifications, and comprehensive CAPEX/OPEX bill-of-materials auditing for marine robotics deployment.",
    points: [
      "Modeled hydrostatic pressure loads and structural margins for target operating depth.",
      "Authored hull and thruster subsystem specs for modular marine deployment.",
      "Completed full CAPEX/OPEX bill-of-materials audit.",
    ],
    highlightMetric: { value: "Phase 2", label: "Marine Robotics R&D" },
    technologies: ["Hydrostatics", "Systems R&D", "BOM Auditing"],
  },
  {
    id: "nit-trichy",
    period: "JUN – JUL 2026",
    role: "Summer Research Intern — LLM & Multimodal AI",
    company: "NIT Tiruchirappalli",
    location: "Tiruchirappalli, India · On-site",
    type: "Research",
    featured: true,
    summary:
      "Architected an offline, multi-threaded Edge AI classroom vision and speech analysis pipeline (ONNX Runtime VisionAgent + Vosk AudioAgent) under Dr. B. Janet on an 8 GB Raspberry Pi.",
    points: [
      "Built YuNet + SFace 128-D face recognition and YOLO11-pose + MediaPipe engagement pipeline (~78% attentive-classification accuracy) plus Vosk AudioAgent.",
      "Shipped Flask admin portal, automated SMTP reporting, and fixed stored XSS, CSRF, and session issues.",
      "Benchmarked edge deployment against a cloud VLM baseline; findings feeding a journal paper in preparation.",
    ],
    highlightMetric: { value: "100% Offline", label: "Raspberry Pi 8 GB" },
    technologies: ["ONNX Runtime", "Vosk", "OpenCV", "YOLO11-pose", "MediaPipe", "Flask"],
  },
  {
    id: "iiit-kottayam",
    period: "MAY – JUN 2026",
    role: "Summer Research Intern — CV & Model Compression",
    company: "IIIT Kottayam",
    location: "Kottayam, India · Hybrid",
    type: "Research",
    featured: true,
    summary:
      "Extended TransReID (ViT-B/16) under Dr. Sridhar Raj S into a five-branch multi-task model with domain-adversarial training (GRL) and ACQM attention, inside a 6 GB VRAM budget.",
    points: [
      "Diagnosed and fixed three silent evaluation/supervision bugs suppressing Rank-1 to 0.3% without crashes by inspecting intermediate tensors directly.",
      "Ran ablations across multi-task attribute learning, orthogonal part pooling, and triplet + BNNeck with FP16 mixed precision.",
      "First-author paper pending publication in an IEEE journal.",
    ],
    highlightMetric: { value: "IEEE Paper", label: "First Author · Pending" },
    technologies: ["PyTorch", "TransReID", "ViT", "GRL", "Torchreid"],
  },
  {
    id: "masters-union",
    period: "APR 2026 – PRESENT",
    role: "AI Campus Ambassador",
    company: "Masters' Union",
    location: "India · Hybrid",
    type: "Ambassador",
    summary:
      "Leading campus-wide outreach, community initiatives, and participation drives for Masters' Union AI seminars and education programs.",
    points: [
      "Coordinates campus AI seminars, student outreach, and community engagement.",
    ],
    technologies: ["Community Management", "Outreach"],
  },
  {
    id: "electronics-club",
    period: "JAN 2026 – PRESENT",
    role: "Junior Core Member",
    company: "The Electronics Club, VIT",
    location: "Vellore, India",
    type: "Leadership",
    summary:
      "Directing TinyML projects pairing microcontrollers with compressed neural networks and mentoring peers on embedded C++ deployment.",
    points: [
      "Mentors peers on flashing optimized C++ tensor code onto microcontrollers for offline automation.",
    ],
    highlightMetric: { value: "TinyML", label: "Embedded AI" },
    technologies: ["C++", "TinyML", "Microcontrollers"],
  },
  {
    id: "freelance",
    period: "2025 – PRESENT",
    role: "Freelance AI & Automation Engineer",
    company: "Independent Client Projects",
    location: "Remote",
    type: "Production",
    featured: true,
    summary:
      "Built an 8-phase event-driven B2B lead-generation and enrichment pipeline for an Australian migration-services client on self-hosted n8n + PostgreSQL with 15+ API integrations.",
    points: [
      "Automated scraping, GPT-4o-mini audits, personalized outreach, sentiment classification, proposals, Stripe payments, and onboarding.",
      "Decoupled phases with a Telegram human-approval gate on every AI-generated message plus a Next.js monitoring dashboard.",
      "5,832 leads scraped and enriched in production.",
    ],
    highlightMetric: { value: "5,832 Leads", label: "Enriched in Production" },
    technologies: ["n8n", "PostgreSQL", "GPT-4o-mini", "Next.js", "Stripe", "Telegram"],
  },
  {
    id: "cloudstier",
    period: "MAY – JUN 2025",
    role: "AI Intern",
    company: "Cloudstier Solutions Pvt. Ltd.",
    location: "Tiruppatur, India",
    type: "Internship",
    summary:
      "Built and deployed an on-premises NLP chatbot on Django running lightweight Microsoft Phi models locally with structured outputs.",
    points: [
      "Owned supervised fine-tuning, prompt alignment, structured formatting, and Postman endpoint verification.",
    ],
    technologies: ["Django", "Phi", "Prompt Engineering", "Postman"],
  },
  {
    id: "kalkini",
    period: "FEB – SEP 2025",
    role: "Machine Learning Intern",
    company: "KalkiNi AI Surveillance",
    location: "Vellore, India",
    type: "Internship",
    featured: true,
    summary:
      "Built multi-threaded video preprocessing pipelines and fine-tuned real-time threat-profiling classifiers for automated CCTV surveillance.",
    points: [
      "NumPy/Pandas multi-threaded video pipelines delivered a 35% preprocessing speedup.",
      "Applied multi-task transfer learning with shared feature extraction to improve precision while cutting compute.",
    ],
    highlightMetric: { value: "35% Faster", label: "Video Pipeline" },
    technologies: ["PyTorch", "OpenCV", "Transfer Learning", "Pandas", "NumPy"],
  },
  {
    id: "boardly",
    period: "JAN – FEB 2025",
    role: "Product Developer",
    company: "Boardly.in",
    location: "Vellore, India",
    type: "Product",
    summary:
      "Co-designed the Node.js/Express backend for a CBSE ed-tech platform scaling past 10,000 records, onboarding 1,000+ students and 20+ schools in 37 days.",
    points: [
      "Designed database schema and APIs supporting rapid school/student onboarding.",
    ],
    highlightMetric: { value: "1,000+ Users", label: "In 37 Days" },
    technologies: ["Node.js", "Express", "Database Modeling"],
  },
  {
    id: "padasalai",
    period: "NOV 2024 – JAN 2026",
    role: "App Developer",
    company: "Padasalai",
    location: "Remote",
    type: "Part-Time",
    featured: true,
    summary:
      "Shipped the web, Kotlin/Jetpack Compose Android app, and React + TypeScript admin dashboard on Firebase across 12 signed, R8-obfuscated releases for Tamil Nadu 10th/12th students.",
    points: [
      "Modeled Firestore so a subject's full chapter tree costs a single read, enforced via Security Rules.",
      "Built an AI import pipeline turning PDF/DOCX question papers into human-reviewed questions.",
      "Recognized with an award from Padasalai and Sura Publications leadership.",
    ],
    highlightMetric: { value: "12 Releases", label: "Android + Admin" },
    technologies: ["Kotlin", "Jetpack Compose", "React", "TypeScript", "Firebase"],
  },
];

export const skillDomains: SkillDomain[] = [
  {
    id: "vision",
    index: "01",
    title: "Vision & Deep Learning",
    tags: [
      "PyTorch",
      "Vision Transformers (ViT)",
      "TransReID",
      "Hugging Face",
      "ONNX Runtime",
      "OpenCV",
      "YOLO11-pose",
      "CLIP",
    ],
  },
  {
    id: "edge",
    index: "02",
    title: "Edge AI & Compression",
    tags: [
      "4-bit / INT8 / FP16 Quantization",
      "llama.cpp",
      "C++",
      "Raspberry Pi",
      "TinyML",
      "Multi-Threading",
      "Vosk",
      "Kotlin / Android",
    ],
  },
  {
    id: "systems",
    index: "03",
    title: "Systems & Backend",
    tags: [
      "Python",
      "FastAPI",
      "Flask",
      "Django",
      "Node.js / Socket.IO",
      "PostgreSQL (pgvector)",
      "Docker",
      "FAISS",
      "Linux (Pop!_OS / Ubuntu)",
      "Git",
    ],
  },
  {
    id: "tabular",
    index: "04",
    title: "Tabular ML & Automation",
    tags: [
      "LightGBM",
      "CatBoost",
      "XGBoost",
      "SHAP",
      "SQLAlchemy",
      "PyMuPDF",
      "n8n",
      "Firebase",
      "Stripe & Telegram APIs",
    ],
  },
];

export const publications: Publication[] = [
  {
    id: "ieee-reid",
    status: "Pending Publication · First Author",
    title:
      "Person Re-Identification using Multi-Task Vision Transformers with Domain Adversarial Training",
    authors: "Vichruth M, Dr. Sridhar Raj S",
    venue: "IEEE Journal · IIIT Kottayam",
    year: "2026",
    description:
      "Multi-task ViT architecture, domain-adversarial training, and a systematic silent-failure diagnosis methodology under constrained VRAM.",
  },
  {
    id: "nit-classroom",
    status: "In Preparation",
    title: "Edge Multimodal Classroom Engagement Detection on Constrained ARM Hardware",
    authors: "Vichruth M, Dr. B. Janet",
    venue: "Journal Paper · NIT Tiruchirappalli",
    year: "2026",
    description:
      "Quantifies accuracy–latency trade-offs between an offline Raspberry Pi vision/audio stack and a high-compute cloud VLM baseline.",
  },
];

export const educations: Education[] = [
  {
    id: "vit",
    institution: "Vellore Institute of Technology (VIT)",
    degree: "B.Tech in Computer Science and Engineering",
    period: "Jul 2024 – Jul 2028 (Expected)",
    location: "Vellore, India",
    details: [
      "Research internships at NIT Tiruchirappalli and IIIT Kottayam alongside coursework.",
      "Certifications: Machine Learning Specialization (DeepLearning.AI), NIT Trichy & IIIT Kottayam research certificates, VIT GenAI Bootcamp, AI to Vision (IIIT Kottayam), App Development Workshop (IIT Madras).",
      "Core coursework: DSA, AI, DBMS, Computer Architecture, Theory of Computation, Probability & Statistics, Digital Systems, Microprocessors.",
    ],
  },
  {
    id: "mirs",
    institution: "Maharishi International Residential School",
    degree: "Senior Secondary (CBSE)",
    period: "Apr 2020 – May 2024",
    location: "Chennai, India",
    grade: "85%",
    gradeLabel: "Grade",
    details: [
      "Physics, Chemistry, and Advanced Mathematics.",
      "Early numerical computing and matrix geometry projects.",
    ],
  },
];

export const awards: Award[] = [
  {
    id: "neurogolf-badge",
    title: "Kaggle Research Competitor",
    sub: "NeuroGolf 2026 · IJCAI-ECAI Competitions Track",
    description:
      "Earned the Research Competitor badge designing minimal, exact ONNX networks for ARC-AGI reasoning tasks.",
    date: "Jul 2026",
    badge: "Kaggle",
  },
  {
    id: "hackademia",
    title: "2nd Prize",
    sub: "Hackademia (graVITas'25)",
    description:
      "Awarded for FFCS-Buddy's hybrid TF-IDF + sentence-transformers course search backend.",
    date: "Feb 2025",
    badge: "VIT",
  },
  {
    id: "ideathon",
    title: "2nd Runner-Up",
    sub: "National Ideathon (Team V-RACING)",
    description:
      'Architected "Pre-Cog Brakes", a prospective torque-vectoring system modeled on driver telemetry.',
    date: "Oct 2024",
    badge: "National",
  },
  {
    id: "freuid",
    title: "Active Competitor",
    sub: "FREUID Challenge 2026 · IJCAI-ECAI",
    description:
      "Identity-document fraud detection (Microblink / 35th IJCAI): physical tampering, GenAI edits, and print-and-capture forgeries.",
    date: "2026",
    badge: "Ongoing",
  },
];
