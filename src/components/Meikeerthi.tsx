import { meikeerthiMetrics } from "../data";

export default function Meikeerthi() {
  return (
    <section id="meikeerthi" className="section-block">
      <div className="container">
        <div className="section-header reveal">
          <span className="tamil-subtitle">மெய்க்கீர்த்தி</span>
          <h2 className="section-title">Meikeerthi</h2>
          <p className="section-meta">01 // Architectural Preface &amp; Epigraph</p>
        </div>

        <div className="plinth plinth-corners meikeerthi-slab reveal">
          <div className="meikeerthi-bio">
            <p className="meikeerthi-lead">
              Building machine intelligence from the ground up—without hiding behind opaque
              wrappers.
            </p>
            <p className="meikeerthi-text">
              I am pursuing a B.Tech in Computer Science &amp; Engineering at{" "}
              <strong>VIT Vellore (2024–2028)</strong>, focused on{" "}
              <strong>Computer Vision</strong>, <strong>Vision Transformers</strong>, and{" "}
              <strong>Edge AI compression</strong>. My work spans attribute-aware Person
              Re-Identification, 4-bit quantization for constrained hardware, and multi-threaded
              offline inference pipelines.
            </p>
            <p className="meikeerthi-text">
              Whether profiling layer-wise quantization sensitivity in PyTorch, architecting a
              semantic retrieval backend in FastAPI and pgvector, or deploying real-time ONNX and
              Vosk pipelines onto an 8&nbsp;GB Raspberry&nbsp;Pi, I value transparent mathematics,
              measurable ablations, and systems built to endure.
            </p>
          </div>

          <div className="metrics-grid">
            {meikeerthiMetrics.map((m) => (
              <div className="metric-plinth" key={m.label}>
                <span className="metric-value">{m.value}</span>
                <span className="metric-label">{m.label}</span>
                {m.sub && <span className="metric-sub">{m.sub}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
