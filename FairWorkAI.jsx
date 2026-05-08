import { useState, useEffect, useRef } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid
} from "recharts";

// ─── DATA ────────────────────────────────────────────────────────────────────
const salaryData = [
  { dept: "Engineering", male: 112000, female: 94000 },
  { dept: "Marketing",   male: 87000,  female: 82000 },
  { dept: "Management",  male: 145000, female: 118000 },
  { dept: "Design",      male: 91000,  female: 89000 },
  { dept: "Sales",       male: 96000,  female: 88000 },
];

const promotionData = [
  { quarter: "Q1 2023", male: 68, female: 52 },
  { quarter: "Q2 2023", male: 72, female: 55 },
  { quarter: "Q3 2023", male: 65, female: 49 },
  { quarter: "Q4 2023", male: 78, female: 58 },
  { quarter: "Q1 2024", male: 74, female: 61 },
  { quarter: "Q2 2024", male: 80, female: 63 },
];

const diversityData = [
  { name: "Male", value: 58, color: "#3b82f6" },
  { name: "Female", value: 34, color: "#a855f7" },
  { name: "Non-binary", value: 5, color: "#10b981" },
  { name: "Other", value: 3, color: "#f59e0b" },
];

const leadershipData = [
  { role: "CEO", male: 80, female: 20 },
  { role: "VP", male: 72, female: 28 },
  { role: "Director", male: 61, female: 39 },
  { role: "Manager", male: 55, female: 45 },
  { role: "Senior IC", male: 52, female: 48 },
];

const radarData = [
  { metric: "Pay Equity", score: 64 },
  { metric: "Promotions", score: 71 },
  { metric: "Leadership", score: 48 },
  { metric: "Feedback", score: 76 },
  { metric: "Hiring", score: 82 },
  { metric: "Retention", score: 69 },
];

const deptBiasData = [
  { dept: "Engineering", bias: 82 },
  { dept: "Marketing",   bias: 34 },
  { dept: "Management",  bias: 91 },
  { dept: "Design",      bias: 18 },
  { dept: "Sales",       bias: 57 },
  { dept: "HR",          bias: 22 },
];

const insights = [
  { icon: "⚠️", color: "#ef4444", title: "High Risk", text: "Women promoted 18% less frequently in Engineering dept." },
  { icon: "🔍", color: "#f59e0b", title: "Detected", text: "Salary gap of $27,000 detected in Management (Male vs Female)." },
  { icon: "📊", color: "#a855f7", title: "Pattern", text: "Leadership representation imbalance: only 20% female at C-suite level." },
  { icon: "💬", color: "#3b82f6", title: "NLP Alert", text: "Biased language patterns found in 34% of Engineering performance reviews." },
  { icon: "✅", color: "#10b981", title: "Positive", text: "Design dept shows near-equal pay parity (97.8% equity score)." },
  { icon: "🤖", color: "#06b6d4", title: "AI Prediction", text: "Retention risk 2.4× higher for women in Management if gap persists." },
];

const feedbackKeywords = [
  { word: "aggressive", bias: true, count: 47 },
  { word: "emotional", bias: true, count: 38 },
  { word: "leader", bias: false, count: 91 },
  { word: "bossy", bias: true, count: 29 },
  { word: "supportive", bias: false, count: 84 },
  { word: "abrasive", bias: true, count: 22 },
  { word: "analytical", bias: false, count: 76 },
  { word: "collaborative", bias: false, count: 103 },
  { word: "assertive", bias: true, count: 55 },
  { word: "ambitious", bias: false, count: 67 },
];

const teamMembers = [
  { name: "Arjun Mehta", role: "ML Engineer", icon: "🤖", color: "#a855f7", skills: ["PyTorch", "Scikit-learn", "XGBoost"] },
  { name: "Priya Sharma", role: "Frontend Developer", icon: "⚡", color: "#3b82f6", skills: ["React", "Tailwind", "Framer"] },
  { name: "Rahul Verma", role: "Backend Developer", icon: "🔧", color: "#10b981", skills: ["FastAPI", "PostgreSQL", "Docker"] },
  { name: "Sneha Iyer", role: "Research & Docs", icon: "📚", color: "#f59e0b", skills: ["Data Analysis", "Ethics AI", "Research"] },
];

const features = [
  { icon: "🧠", title: "Bias Detection Engine", desc: "ML algorithms identify statistical disparities across gender, age, and ethnicity in real-time.", color: "#a855f7" },
  { icon: "📈", title: "Promotion Fairness", desc: "Track promotion rates across demographics and surface hidden patterns blocking advancement.", color: "#3b82f6" },
  { icon: "💰", title: "Salary Equality", desc: "Automated pay gap analysis controlling for role, seniority, and performance metrics.", color: "#10b981" },
  { icon: "🏢", title: "Department Compare", desc: "Side-by-side equity scoring across all departments with drill-down capabilities.", color: "#f59e0b" },
  { icon: "🔮", title: "AI Predictions", desc: "Predictive models forecast future inequality trends and retention risks.", color: "#ef4444" },
  { icon: "💬", title: "NLP Feedback Analysis", desc: "Natural language processing detects biased language in performance reviews.", color: "#06b6d4" },
  { icon: "🌍", title: "Diversity Analytics", desc: "Comprehensive diversity metrics with industry benchmarking and trend tracking.", color: "#8b5cf6" },
  { icon: "📋", title: "Explainable AI Reports", desc: "Human-readable AI explanations with actionable recommendations for HR teams.", color: "#ec4899" },
];

const workflowSteps = [
  { step: "01", title: "Employee Dataset", desc: "Upload CSV with salary, promotion, and review data", icon: "📁" },
  { step: "02", title: "Data Cleaning", desc: "Automated preprocessing, normalization & anomaly detection", icon: "🧹" },
  { step: "03", title: "ML Analysis", desc: "Multi-model ensemble runs bias detection algorithms", icon: "🤖" },
  { step: "04", title: "Bias Detection", desc: "Statistical significance testing across all demographic groups", icon: "🔍" },
  { step: "05", title: "Dashboard & Reports", desc: "Interactive visualizations with PDF export and recommendations", icon: "📊" },
];

const futureScope = [
  { icon: "🤖", title: "AI HR Assistant", desc: "Conversational AI that answers bias-related HR queries instantly." },
  { icon: "⚡", title: "Real-time Analytics", desc: "Live streaming bias detection as HR decisions are made." },
  { icon: "🎯", title: "Hiring Fairness", desc: "Resume screening and interview process bias detection." },
  { icon: "🔬", title: "Explainable AI", desc: "Full SHAP/LIME explanations for every model decision." },
  { icon: "🌐", title: "Org Diversity Score", desc: "Global diversity benchmark against Fortune 500 standards." },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 2rem",
      background: scrolled ? "rgba(5,5,15,0.9)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(168,85,247,0.2)" : "none",
      transition: "all 0.3s ease",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "68px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }} onClick={() => setPage("home")}>
        <div style={{
          width: 38, height: 38, borderRadius: "10px",
          background: "linear-gradient(135deg, #a855f7, #3b82f6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px", boxShadow: "0 0 20px rgba(168,85,247,0.5)"
        }}>⚖</div>
        <span style={{
          fontFamily: "'Courier New', monospace",
          fontWeight: 800, fontSize: "1.2rem",
          background: "linear-gradient(90deg, #a855f7, #3b82f6, #10b981)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>FairWork AI</span>
      </div>
      <div style={{ display: "flex", gap: "0.2rem", alignItems: "center" }}>
        {["Features", "How It Works", "Team"].map(item => (
          <a key={item} href={`#${item.toLowerCase().replace(/ /g, "-")}`}
            style={{
              color: "#94a3b8", padding: "6px 14px", borderRadius: "8px",
              fontSize: "0.85rem", fontFamily: "'Courier New', monospace",
              cursor: "pointer", textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.target.style.color = "#fff"; e.target.style.background = "rgba(168,85,247,0.15)"; }}
            onMouseLeave={e => { e.target.style.color = "#94a3b8"; e.target.style.background = "transparent"; }}
          >{item}</a>
        ))}
        <button onClick={() => setPage("dashboard")} style={{
          marginLeft: "0.5rem",
          padding: "8px 20px", borderRadius: "8px",
          background: "linear-gradient(135deg, #a855f7, #3b82f6)",
          color: "#fff", border: "none", cursor: "pointer",
          fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: "0.85rem",
          boxShadow: "0 0 20px rgba(168,85,247,0.4)",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        >Dashboard →</button>
      </div>
    </nav>
  );
}

function AnimatedBg() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{
        position: "absolute", width: "600px", height: "600px",
        borderRadius: "50%", top: "-200px", left: "-100px",
        background: "radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)",
        animation: "float1 8s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", width: "500px", height: "500px",
        borderRadius: "50%", top: "30%", right: "-150px",
        background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
        animation: "float2 10s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", width: "400px", height: "400px",
        borderRadius: "50%", bottom: "10%", left: "20%",
        background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)",
        animation: "float3 12s ease-in-out infinite",
      }} />
      {/* Grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(168,85,247,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(168,85,247,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }} />
      <style>{`
        @keyframes float1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(40px,30px) scale(1.05)} }
        @keyframes float2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-30px,40px) scale(1.08)} }
        @keyframes float3 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-25px) scale(1.03)} }
        @keyframes glow { 0%,100%{opacity:0.7} 50%{opacity:1} }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-20px)} to{opacity:1;transform:translateX(0)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes scanLine { 0%{transform:translateY(-100%)} 100%{transform:translateY(400%)} }
      `}</style>
    </div>
  );
}

function GlassCard({ children, style = {}, hover = true }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "16px",
        backdropFilter: "blur(20px)",
        transition: "all 0.3s ease",
        ...(hover && hov ? {
          border: "1px solid rgba(168,85,247,0.4)",
          boxShadow: "0 0 30px rgba(168,85,247,0.15)",
          transform: "translateY(-3px)",
        } : {}),
        ...style,
      }}
    >{children}</div>
  );
}

function MetricCard({ label, value, sub, color, icon }) {
  return (
    <GlassCard style={{ padding: "1.4rem", flex: 1, minWidth: "140px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ color: "#94a3b8", fontSize: "0.75rem", fontFamily: "'Courier New', monospace", marginBottom: "0.4rem", textTransform: "uppercase", letterSpacing: "1px" }}>{label}</div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff", lineHeight: 1 }}>{value}</div>
          <div style={{ color: color || "#10b981", fontSize: "0.75rem", marginTop: "0.3rem", fontFamily: "'Courier New', monospace" }}>{sub}</div>
        </div>
        <div style={{
          width: 42, height: 42, borderRadius: "12px",
          background: `${color || "#10b981"}22`,
          border: `1px solid ${color || "#10b981"}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.2rem"
        }}>{icon}</div>
      </div>
    </GlassCard>
  );
}

function BiasGauge({ score }) {
  const color = score > 70 ? "#ef4444" : score > 40 ? "#f59e0b" : "#10b981";
  const label = score > 70 ? "HIGH RISK" : score > 40 ? "MODERATE" : "LOW RISK";
  return (
    <div style={{ textAlign: "center", padding: "1rem 0" }}>
      <div style={{ position: "relative", width: 160, height: 160, margin: "0 auto" }}>
        <svg viewBox="0 0 160 160" style={{ width: "100%", transform: "rotate(-90deg)" }}>
          <circle cx="80" cy="80" r="65" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
          <circle cx="80" cy="80" r="65" fill="none" stroke={color}
            strokeWidth="12" strokeLinecap="round"
            strokeDasharray={`${(score / 100) * 408} 408`}
            style={{ filter: `drop-shadow(0 0 8px ${color})`, transition: "stroke-dasharray 1s ease" }}
          />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: "2rem", fontWeight: 900, color, fontFamily: "'Courier New', monospace" }}>{score}</div>
          <div style={{ fontSize: "0.6rem", color: "#94a3b8", letterSpacing: "2px" }}>BIAS SCORE</div>
        </div>
      </div>
      <div style={{
        marginTop: "0.8rem", display: "inline-block",
        padding: "4px 16px", borderRadius: "20px",
        background: `${color}22`, border: `1px solid ${color}44`,
        color, fontSize: "0.7rem", fontFamily: "'Courier New', monospace", letterSpacing: "2px"
      }}>{label}</div>
    </div>
  );
}

function UploadPanel({ onUpload }) {
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState(null);
  const [progress, setProgress] = useState(0);
  const [rows, setRows] = useState(null);
  const fileRef = useRef();

  const simulate = (file) => {
    setStatus("processing");
    setProgress(0);
    const steps = [
      { p: 20, msg: "📁 Reading dataset..." },
      { p: 45, msg: "🧹 Cleaning & normalizing..." },
      { p: 68, msg: "🤖 Running ML analysis..." },
      { p: 85, msg: "🔍 Detecting bias patterns..." },
      { p: 100, msg: "✅ Analysis complete!" },
    ];
    let i = 0;
    const iv = setInterval(() => {
      if (i < steps.length) {
        setProgress(steps[i].p);
        setStatus(steps[i].msg);
        i++;
      } else {
        clearInterval(iv);
        setStatus("done");
        setRows([
          { name: "Alice", dept: "Engineering", salary: "$94,000", gender: "F", promoted: "No" },
          { name: "Bob", dept: "Engineering", salary: "$112,000", gender: "M", promoted: "Yes" },
          { name: "Carol", dept: "Management", salary: "$118,000", gender: "F", promoted: "No" },
          { name: "David", dept: "Management", salary: "$145,000", gender: "M", promoted: "Yes" },
          { name: "Eve", dept: "Design", salary: "$89,000", gender: "F", promoted: "Yes" },
        ]);
        onUpload && onUpload();
      }
    }, 700);
  };

  return (
    <GlassCard style={{ padding: "1.5rem" }}>
      <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.9rem" }}>
        📁 Upload Employee Dataset
      </div>
      <div
        onClick={() => fileRef.current.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); simulate(e.dataTransfer.files[0]); }}
        style={{
          border: `2px dashed ${dragging ? "#a855f7" : "rgba(168,85,247,0.3)"}`,
          borderRadius: "12px", padding: "2rem", textAlign: "center",
          cursor: "pointer", transition: "all 0.3s",
          background: dragging ? "rgba(168,85,247,0.08)" : "transparent",
        }}
      >
        <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📊</div>
        <div style={{ color: "#94a3b8", fontSize: "0.8rem", fontFamily: "'Courier New', monospace" }}>
          Drop CSV file here or <span style={{ color: "#a855f7" }}>click to browse</span>
        </div>
        <div style={{ color: "#475569", fontSize: "0.7rem", marginTop: "0.3rem" }}>Supports .csv, .xlsx files</div>
        <input ref={fileRef} type="file" accept=".csv,.xlsx" style={{ display: "none" }} onChange={e => simulate(e.target.files[0])} />
      </div>

      {status && status !== "done" && (
        <div style={{ marginTop: "1rem" }}>
          <div style={{ color: "#94a3b8", fontSize: "0.75rem", fontFamily: "'Courier New', monospace", marginBottom: "0.4rem" }}>{status}</div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: "4px",
              background: "linear-gradient(90deg, #a855f7, #3b82f6)",
              width: `${progress}%`, transition: "width 0.6s ease",
              boxShadow: "0 0 10px rgba(168,85,247,0.6)"
            }} />
          </div>
        </div>
      )}

      {rows && (
        <div style={{ marginTop: "1rem", overflow: "auto" }}>
          <div style={{ color: "#10b981", fontSize: "0.75rem", fontFamily: "'Courier New', monospace", marginBottom: "0.5rem" }}>✅ Dataset Preview (5 rows)</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.75rem", fontFamily: "'Courier New', monospace" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                {["Name", "Dept", "Salary", "Gender", "Promoted"].map(h => (
                  <th key={h} style={{ padding: "6px 10px", color: "#94a3b8", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  {Object.values(r).map((v, j) => (
                    <td key={j} style={{
                      padding: "6px 10px", color: j === 4 ? (v === "Yes" ? "#10b981" : "#ef4444") : "#e2e8f0"
                    }}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button
        onClick={() => simulate(null)}
        style={{
          marginTop: "1rem", width: "100%", padding: "10px",
          borderRadius: "8px", border: "1px solid rgba(168,85,247,0.4)",
          background: "rgba(168,85,247,0.1)", color: "#a855f7",
          fontFamily: "'Courier New', monospace", fontSize: "0.8rem",
          cursor: "pointer", transition: "all 0.2s",
        }}
        onMouseEnter={e => e.target.style.background = "rgba(168,85,247,0.2)"}
        onMouseLeave={e => e.target.style.background = "rgba(168,85,247,0.1)"}
      >🔄 Run Sample Dataset Analysis</button>
    </GlassCard>
  );
}

function NLPPanel() {
  const [text, setText] = useState("David is an aggressive leader who pushes the team hard. Sarah is emotional and bossy but gets results.");
  const [analyzed, setAnalyzed] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const analyze = () => {
    setAnalyzing(true);
    setTimeout(() => { setAnalyzing(false); setAnalyzed(true); }, 1500);
  };

  const biasedWords = ["aggressive", "emotional", "bossy"];
  const highlight = (t) => {
    const parts = t.split(/(\s+)/);
    return parts.map((w, i) => {
      const clean = w.toLowerCase().replace(/[^a-z]/g, "");
      const isBias = biasedWords.includes(clean);
      return <span key={i} style={{ color: isBias ? "#ef4444" : "#e2e8f0", background: isBias ? "rgba(239,68,68,0.15)" : "transparent", borderRadius: "3px", padding: isBias ? "0 2px" : "0" }}>{w}</span>;
    });
  };

  return (
    <GlassCard style={{ padding: "1.5rem" }}>
      <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.9rem" }}>
        💬 NLP Feedback Analyzer
      </div>
      <textarea
        value={text}
        onChange={e => { setText(e.target.value); setAnalyzed(false); }}
        rows={4}
        style={{
          width: "100%", borderRadius: "8px", padding: "12px",
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          color: "#e2e8f0", fontFamily: "'Courier New', monospace", fontSize: "0.78rem",
          resize: "vertical", boxSizing: "border-box", outline: "none",
        }}
      />
      <button onClick={analyze} style={{
        marginTop: "0.8rem", padding: "8px 20px", borderRadius: "8px",
        background: "linear-gradient(135deg, #a855f7, #3b82f6)", color: "#fff",
        border: "none", cursor: "pointer", fontFamily: "'Courier New', monospace",
        fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "6px"
      }}>
        {analyzing ? "⏳ Analyzing..." : "🔍 Analyze Bias"}
      </button>

      {analyzed && (
        <div style={{ marginTop: "1rem", animation: "fadeUp 0.4s ease" }}>
          <div style={{ color: "#94a3b8", fontSize: "0.72rem", fontFamily: "'Courier New', monospace", marginBottom: "0.4rem" }}>HIGHLIGHTED TEXT (🔴 = biased)</div>
          <div style={{
            background: "rgba(0,0,0,0.3)", borderRadius: "8px", padding: "12px",
            fontSize: "0.8rem", fontFamily: "'Courier New', monospace", lineHeight: 1.8,
            border: "1px solid rgba(255,255,255,0.08)"
          }}>{highlight(text)}</div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8rem", marginTop: "1rem" }}>
            {[
              { label: "Bias Words", value: "3", color: "#ef4444" },
              { label: "Sentiment", value: "Mixed", color: "#f59e0b" },
              { label: "Risk Level", value: "HIGH", color: "#ef4444" },
            ].map(m => (
              <div key={m.label} style={{
                textAlign: "center", padding: "10px",
                background: `${m.color}11`, border: `1px solid ${m.color}33`, borderRadius: "8px"
              }}>
                <div style={{ color: m.color, fontWeight: 700, fontSize: "1.1rem", fontFamily: "'Courier New', monospace" }}>{m.value}</div>
                <div style={{ color: "#94a3b8", fontSize: "0.65rem", marginTop: "2px" }}>{m.label}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "1rem" }}>
            <div style={{ color: "#94a3b8", fontSize: "0.72rem", fontFamily: "'Courier New', monospace", marginBottom: "0.5rem" }}>KEYWORD FREQUENCY</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {feedbackKeywords.map(k => (
                <span key={k.word} style={{
                  padding: "3px 10px", borderRadius: "12px", fontSize: "0.72rem",
                  fontFamily: "'Courier New', monospace",
                  background: k.bias ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)",
                  border: `1px solid ${k.bias ? "rgba(239,68,68,0.4)" : "rgba(16,185,129,0.4)"}`,
                  color: k.bias ? "#ef4444" : "#10b981",
                }}>
                  {k.word} <span style={{ opacity: 0.7 }}>×{k.count}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </GlassCard>
  );
}

// ─── PAGES ───────────────────────────────────────────────────────────────────

function LandingPage({ setPage }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 80);
    return () => clearInterval(iv);
  }, []);
  const chars = "FAIRWORKAIDATABI ASDETECT10N";

  return (
    <div style={{ minHeight: "100vh", color: "#fff" }}>
      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "6rem 2rem 4rem", textAlign: "center", position: "relative"
      }}>
        {/* Orbiting ring */}
        <div style={{
          position: "absolute", width: "500px", height: "500px",
          borderRadius: "50%", border: "1px solid rgba(168,85,247,0.15)",
          top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          animation: "spin 20s linear infinite",
        }}>
          <div style={{
            position: "absolute", width: "10px", height: "10px", borderRadius: "50%",
            background: "#a855f7", top: "-5px", left: "50%",
            boxShadow: "0 0 20px #a855f7"
          }} />
        </div>
        <div style={{
          position: "absolute", width: "350px", height: "350px",
          borderRadius: "50%", border: "1px solid rgba(59,130,246,0.1)",
          top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          animation: "spin 14s linear infinite reverse",
        }}>
          <div style={{
            position: "absolute", width: "8px", height: "8px", borderRadius: "50%",
            background: "#3b82f6", bottom: "-4px", right: "30%",
            boxShadow: "0 0 15px #3b82f6"
          }} />
        </div>

        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "6px 18px", borderRadius: "20px",
          background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.3)",
          color: "#a855f7", fontSize: "0.75rem", fontFamily: "'Courier New', monospace",
          marginBottom: "2rem", letterSpacing: "2px",
          animation: "fadeUp 0.6s ease",
        }}>
          <span style={{ animation: "blink 1s infinite" }}>●</span>
          LIVE AI SYSTEM ACTIVE · HACKATHON 2025
        </div>

        <h1 style={{
          fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 900,
          fontFamily: "'Courier New', monospace", lineHeight: 1.05,
          marginBottom: "1.5rem",
          animation: "fadeUp 0.8s ease",
        }}>
          <span style={{
            background: "linear-gradient(135deg, #fff 30%, #a855f7 70%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>FairWork</span>
          <br />
          <span style={{
            background: "linear-gradient(135deg, #3b82f6, #10b981)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>AI</span>
        </h1>

        <p style={{
          fontSize: "1.1rem", color: "#94a3b8", maxWidth: "600px",
          fontFamily: "'Courier New', monospace", lineHeight: 1.8,
          marginBottom: "0.8rem", animation: "fadeUp 1s ease",
        }}>AI-Powered Workplace Bias Detection System</p>

        <p style={{
          fontSize: "0.88rem", color: "#64748b", maxWidth: "520px",
          lineHeight: 1.8, marginBottom: "2.5rem", animation: "fadeUp 1.1s ease",
        }}>
          Detect hidden inequality in promotions, salaries, leadership opportunities, and workplace evaluations using Machine Learning and Data Analytics.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 1.2s ease" }}>
          <button onClick={() => setPage("dashboard")} style={{
            padding: "14px 32px", borderRadius: "12px",
            background: "linear-gradient(135deg, #a855f7, #3b82f6)",
            color: "#fff", border: "none", cursor: "pointer",
            fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: "0.9rem",
            boxShadow: "0 0 40px rgba(168,85,247,0.5)",
            transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.target.style.transform = "scale(1.05)"; e.target.style.boxShadow = "0 0 60px rgba(168,85,247,0.7)"; }}
            onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 0 40px rgba(168,85,247,0.5)"; }}
          >🚀 Launch Dashboard</button>
          <button onClick={() => setPage("dashboard")} style={{
            padding: "14px 32px", borderRadius: "12px",
            background: "transparent", color: "#a855f7",
            border: "1px solid rgba(168,85,247,0.5)", cursor: "pointer",
            fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: "0.9rem",
            transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.target.style.background = "rgba(168,85,247,0.1)"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; }}
          >📁 Upload Dataset</button>
        </div>

        {/* Live stats bar */}
        <div style={{
          marginTop: "3rem", display: "flex", gap: "2rem", flexWrap: "wrap", justifyContent: "center",
          animation: "fadeUp 1.4s ease",
        }}>
          {[
            { val: "2.4M+", label: "Employees Analyzed" },
            { val: "94.7%", label: "Detection Accuracy" },
            { val: "18+", label: "Bias Metrics" },
            { val: "500+", label: "Companies" },
          ].map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{
                fontSize: "1.6rem", fontWeight: 900, fontFamily: "'Courier New', monospace",
                background: "linear-gradient(135deg, #a855f7, #3b82f6)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
              }}>{s.val}</div>
              <div style={{ color: "#64748b", fontSize: "0.72rem", marginTop: "2px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: "5rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ color: "#a855f7", fontSize: "0.75rem", fontFamily: "'Courier New', monospace", letterSpacing: "3px", marginBottom: "0.8rem" }}>CAPABILITIES</div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, fontFamily: "'Courier New', monospace", color: "#fff" }}>
            Built for Fairness at Scale
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.2rem" }}>
          {features.map((f, i) => (
            <GlassCard key={f.title} style={{ padding: "1.5rem" }}>
              <div style={{
                width: 48, height: 48, borderRadius: "12px",
                background: `${f.color}22`, border: `1px solid ${f.color}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.5rem", marginBottom: "1rem",
              }}>{f.icon}</div>
              <div style={{ fontWeight: 700, color: "#fff", fontFamily: "'Courier New', monospace", marginBottom: "0.5rem", fontSize: "0.9rem" }}>{f.title}</div>
              <div style={{ color: "#64748b", fontSize: "0.8rem", lineHeight: 1.6 }}>{f.desc}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ padding: "5rem 2rem", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ color: "#3b82f6", fontSize: "0.75rem", fontFamily: "'Courier New', monospace", letterSpacing: "3px", marginBottom: "0.8rem" }}>PIPELINE</div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, fontFamily: "'Courier New', monospace", color: "#fff" }}>How It Works</h2>
        </div>
        <div style={{ position: "relative" }}>
          {workflowSteps.map((s, i) => (
            <div key={s.step} style={{ display: "flex", gap: "1.5rem", marginBottom: "1rem", alignItems: "flex-start" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{
                  width: 50, height: 50, borderRadius: "50%",
                  background: "linear-gradient(135deg, #a855f7, #3b82f6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.2rem", flexShrink: 0,
                  boxShadow: "0 0 20px rgba(168,85,247,0.4)"
                }}>{s.icon}</div>
                {i < workflowSteps.length - 1 && (
                  <div style={{ width: "2px", height: "40px", background: "linear-gradient(180deg, #a855f7, transparent)", marginTop: "4px" }} />
                )}
              </div>
              <GlassCard style={{ padding: "1.2rem", flex: 1, marginBottom: "0.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                  <span style={{ color: "#a855f7", fontFamily: "'Courier New', monospace", fontSize: "0.7rem" }}>{s.step}</span>
                  <span style={{ fontWeight: 700, color: "#fff", fontFamily: "'Courier New', monospace", fontSize: "0.9rem" }}>{s.title}</span>
                </div>
                <div style={{ color: "#64748b", fontSize: "0.8rem", marginTop: "0.3rem" }}>{s.desc}</div>
              </GlassCard>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section id="team" style={{ padding: "5rem 2rem", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ color: "#10b981", fontSize: "0.75rem", fontFamily: "'Courier New', monospace", letterSpacing: "3px", marginBottom: "0.8rem" }}>TEAM</div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, fontFamily: "'Courier New', monospace", color: "#fff" }}>The Builders</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1.2rem" }}>
          {teamMembers.map(m => (
            <GlassCard key={m.name} style={{ padding: "1.5rem", textAlign: "center" }}>
              <div style={{
                width: 64, height: 64, borderRadius: "50%", margin: "0 auto 1rem",
                background: `${m.color}22`, border: `2px solid ${m.color}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.8rem", boxShadow: `0 0 20px ${m.color}33`
              }}>{m.icon}</div>
              <div style={{ fontWeight: 700, color: "#fff", fontFamily: "'Courier New', monospace", fontSize: "0.9rem" }}>{m.name}</div>
              <div style={{ color: m.color, fontSize: "0.72rem", marginTop: "0.3rem", fontFamily: "'Courier New', monospace" }}>{m.role}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginTop: "0.8rem", justifyContent: "center" }}>
                {m.skills.map(sk => (
                  <span key={sk} style={{
                    padding: "2px 8px", borderRadius: "6px", fontSize: "0.65rem",
                    background: `${m.color}15`, border: `1px solid ${m.color}30`, color: m.color
                  }}>{sk}</span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* FUTURE SCOPE */}
      <section style={{ padding: "5rem 2rem", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ color: "#f59e0b", fontSize: "0.75rem", fontFamily: "'Courier New', monospace", letterSpacing: "3px", marginBottom: "0.8rem" }}>ROADMAP</div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, fontFamily: "'Courier New', monospace", color: "#fff" }}>Future Scope</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1rem" }}>
          {futureScope.map(f => (
            <GlassCard key={f.title} style={{ padding: "1.2rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <div style={{ fontSize: "1.5rem" }}>{f.icon}</div>
              <div>
                <div style={{ fontWeight: 700, color: "#fff", fontFamily: "'Courier New', monospace", fontSize: "0.85rem" }}>{f.title}</div>
                <div style={{ color: "#64748b", fontSize: "0.78rem", marginTop: "0.2rem" }}>{f.desc}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "2rem", textAlign: "center", color: "#475569",
        fontFamily: "'Courier New', monospace", fontSize: "0.8rem"
      }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "1rem"
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: "8px",
            background: "linear-gradient(135deg, #a855f7, #3b82f6)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px"
          }}>⚖</div>
          <span style={{ color: "#fff", fontWeight: 700 }}>FairWork AI</span>
        </div>
        <p>Built with ❤️ for Hackathon 2025 · Team FairWork · MIT License</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "0.8rem" }}>
          {["GitHub", "LinkedIn", "Twitter", "Contact"].map(l => (
            <span key={l} style={{ color: "#a855f7", cursor: "pointer" }}>{l}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}

function DashboardPage({ setPage }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [uploadDone, setUploadDone] = useState(false);
  const [aiProcessing, setAiProcessing] = useState(false);
  const [processMsg, setProcessMsg] = useState("");

  const fakeProcess = () => {
    setAiProcessing(true);
    const msgs = ["🤖 Loading model weights...", "📊 Scanning dataset...", "🔍 Running bias checks...", "✅ Analysis complete!"];
    let i = 0;
    const iv = setInterval(() => {
      setProcessMsg(msgs[i]);
      i++;
      if (i >= msgs.length) { clearInterval(iv); setTimeout(() => setAiProcessing(false), 1000); }
    }, 700);
  };

  useEffect(() => { fakeProcess(); }, []);

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "salary", label: "Salary Analysis", icon: "💰" },
    { id: "promotions", label: "Promotions", icon: "📈" },
    { id: "diversity", label: "Diversity", icon: "🌍" },
    { id: "nlp", label: "NLP Analysis", icon: "💬" },
    { id: "upload", label: "Upload Data", icon: "📁" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", color: "#fff" }}>
      {/* SIDEBAR */}
      <aside style={{
        width: "220px", flexShrink: 0,
        background: "rgba(255,255,255,0.03)",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        padding: "1.5rem 1rem", display: "flex", flexDirection: "column",
        position: "sticky", top: 0, height: "100vh", overflowY: "auto",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2rem", cursor: "pointer" }}
          onClick={() => setPage("home")}>
          <div style={{
            width: 32, height: 32, borderRadius: "8px",
            background: "linear-gradient(135deg, #a855f7, #3b82f6)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px"
          }}>⚖</div>
          <span style={{ fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: "0.9rem",
            background: "linear-gradient(90deg, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>FairWork AI</span>
        </div>

        {aiProcessing && (
          <div style={{
            padding: "8px 10px", borderRadius: "8px", marginBottom: "1rem",
            background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.3)",
            fontSize: "0.7rem", fontFamily: "'Courier New', monospace", color: "#a855f7",
            animation: "glow 1s infinite"
          }}>{processMsg}</div>
        )}

        <nav style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "9px 12px", borderRadius: "8px", border: "none", cursor: "pointer",
              background: activeTab === t.id ? "rgba(168,85,247,0.2)" : "transparent",
              color: activeTab === t.id ? "#a855f7" : "#94a3b8",
              fontFamily: "'Courier New', monospace", fontSize: "0.8rem",
              borderLeft: activeTab === t.id ? "2px solid #a855f7" : "2px solid transparent",
              transition: "all 0.2s", textAlign: "left",
            }}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: "auto", padding: "12px", borderRadius: "8px",
          background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
          <div style={{ color: "#10b981", fontSize: "0.65rem", fontFamily: "'Courier New', monospace", letterSpacing: "1px" }}>SYSTEM STATUS</div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "4px" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", animation: "glow 1.5s infinite" }} />
            <span style={{ color: "#64748b", fontSize: "0.7rem" }}>All systems online</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: "2rem", overflowY: "auto", maxHeight: "100vh" }}>
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <div>
            <h1 style={{ fontFamily: "'Courier New', monospace", fontWeight: 900, fontSize: "1.4rem", color: "#fff" }}>
              {tabs.find(t => t.id === activeTab)?.icon} {tabs.find(t => t.id === activeTab)?.label}
            </h1>
            <div style={{ color: "#64748b", fontSize: "0.75rem", fontFamily: "'Courier New', monospace" }}>
              Last updated: {new Date().toLocaleString()} · Demo Data · 1,247 employees
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {["📥 PDF", "📤 Export", "🔄 Refresh"].map(b => (
              <button key={b} style={{
                padding: "7px 14px", borderRadius: "8px",
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                color: "#94a3b8", fontFamily: "'Courier New', monospace", fontSize: "0.75rem", cursor: "pointer",
              }}>{b}</button>
            ))}
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            {/* Metrics row */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              <MetricCard label="Bias Risk Score" value="67" sub="↑ High" color="#ef4444" icon="⚠️" />
              <MetricCard label="Pay Equity %" value="83%" sub="↑ 2% this quarter" color="#f59e0b" icon="💰" />
              <MetricCard label="Diversity Index" value="0.71" sub="↑ Improving" color="#10b981" icon="🌍" />
              <MetricCard label="Promotion Gap" value="18%" sub="Female vs Male" color="#a855f7" icon="📈" />
              <MetricCard label="Employees" value="1,247" sub="Across 6 depts" color="#3b82f6" icon="👥" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
              {/* Bias Gauge */}
              <GlassCard style={{ padding: "1.5rem" }}>
                <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "0.5rem", fontSize: "0.85rem" }}>
                  Overall Bias Risk Score
                </div>
                <BiasGauge score={67} />
              </GlassCard>

              {/* Radar */}
              <GlassCard style={{ padding: "1.5rem" }}>
                <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.85rem" }}>
                  Equity Radar
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="metric" tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "Courier New" }} />
                    <Radar name="Score" dataKey="score" stroke="#a855f7" fill="#a855f7" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </GlassCard>
            </div>

            {/* AI Insights */}
            <GlassCard style={{ padding: "1.5rem", marginBottom: "1rem" }}>
              <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.85rem" }}>
                🤖 AI Insights
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "0.8rem" }}>
                {insights.map((ins, i) => (
                  <div key={i} style={{
                    padding: "12px 14px", borderRadius: "10px",
                    background: `${ins.color}0f`, border: `1px solid ${ins.color}33`,
                    display: "flex", gap: "10px", alignItems: "flex-start",
                    transition: "all 0.2s",
                  }}>
                    <span style={{ fontSize: "1.2rem" }}>{ins.icon}</span>
                    <div>
                      <div style={{ color: ins.color, fontFamily: "'Courier New', monospace", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "1px" }}>{ins.title}</div>
                      <div style={{ color: "#cbd5e1", fontSize: "0.78rem", marginTop: "2px", lineHeight: 1.5 }}>{ins.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Dept Bias Bar */}
            <GlassCard style={{ padding: "1.5rem" }}>
              <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.85rem" }}>
                Department Bias Risk Level
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={deptBiasData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="dept" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "#fff" }} />
                  <Bar dataKey="bias" radius={[4, 4, 0, 0]}>
                    {deptBiasData.map((d, i) => (
                      <Cell key={i} fill={d.bias > 70 ? "#ef4444" : d.bias > 40 ? "#f59e0b" : "#10b981"}
                        style={{ filter: `drop-shadow(0 0 4px ${d.bias > 70 ? "#ef4444" : d.bias > 40 ? "#f59e0b" : "#10b981"})` }} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        )}

        {/* SALARY TAB */}
        {activeTab === "salary" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
              <MetricCard label="Avg Pay Gap" value="$18,400" sub="Male > Female" color="#ef4444" icon="💸" />
              <MetricCard label="Worst Dept" value="Mgmt" sub="$27K gap detected" color="#f59e0b" icon="⚠️" />
              <MetricCard label="Best Dept" value="Design" sub="97.8% equity" color="#10b981" icon="✅" />
            </div>
            <GlassCard style={{ padding: "1.5rem", marginBottom: "1rem" }}>
              <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.85rem" }}>
                Gender Salary Comparison by Department
              </div>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={salaryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="dept" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "#fff" }}
                    formatter={(v) => [`$${v.toLocaleString()}`, ""]} />
                  <Legend />
                  <Bar dataKey="male" name="Male" fill="#3b82f6" radius={[4,4,0,0]} style={{ filter: "drop-shadow(0 0 6px rgba(59,130,246,0.5))" }} />
                  <Bar dataKey="female" name="Female" fill="#a855f7" radius={[4,4,0,0]} style={{ filter: "drop-shadow(0 0 6px rgba(168,85,247,0.5))" }} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        )}

        {/* PROMOTIONS TAB */}
        {activeTab === "promotions" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
              <MetricCard label="Male Promo Rate" value="74%" sub="Avg last 6 quarters" color="#3b82f6" icon="👨" />
              <MetricCard label="Female Promo Rate" value="56%" sub="↓ 18% gap" color="#a855f7" icon="👩" />
              <MetricCard label="Leadership Gap" value="2.4×" sub="Male more likely" color="#ef4444" icon="🎯" />
            </div>
            <GlassCard style={{ padding: "1.5rem", marginBottom: "1rem" }}>
              <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.85rem" }}>
                Promotion Rate Over Time — Gender Comparison
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={promotionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="quarter" tick={{ fill: "#94a3b8", fontSize: 10 }} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} tickFormatter={v => `${v}%`} />
                  <Tooltip contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "#fff" }} />
                  <Legend />
                  <Line type="monotone" dataKey="male" name="Male" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6", strokeWidth: 2 }} />
                  <Line type="monotone" dataKey="female" name="Female" stroke="#a855f7" strokeWidth={2} dot={{ fill: "#a855f7", strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </GlassCard>
            <GlassCard style={{ padding: "1.5rem" }}>
              <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.85rem" }}>
                Leadership Representation by Level
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={leadershipData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 11 }} tickFormatter={v => `${v}%`} />
                  <YAxis type="category" dataKey="role" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "#fff" }} />
                  <Legend />
                  <Bar dataKey="male" name="Male" fill="#3b82f6" radius={[0,4,4,0]} />
                  <Bar dataKey="female" name="Female" fill="#a855f7" radius={[0,4,4,0]} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        )}

        {/* DIVERSITY TAB */}
        {activeTab === "diversity" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
              <MetricCard label="Diversity Score" value="0.71" sub="Industry avg: 0.65" color="#10b981" icon="🌍" />
              <MetricCard label="Inclusion Index" value="74%" sub="↑ 5% YoY" color="#3b82f6" icon="🤝" />
              <MetricCard label="Gender Ratio" value="58:34" sub="M:F (non-binary 8%)" color="#a855f7" icon="⚖️" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <GlassCard style={{ padding: "1.5rem" }}>
                <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.85rem" }}>
                  Workforce Gender Distribution
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={diversityData} cx="50%" cy="50%" outerRadius={90} innerRadius={50} dataKey="value" label={({ name, value }) => `${name} ${value}%`} labelLine={false}>
                      {diversityData.map((d, i) => (
                        <Cell key={i} fill={d.color} style={{ filter: `drop-shadow(0 0 8px ${d.color})` }} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "#fff" }} />
                  </PieChart>
                </ResponsiveContainer>
              </GlassCard>
              <GlassCard style={{ padding: "1.5rem" }}>
                <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", marginBottom: "1rem", fontSize: "0.85rem" }}>
                  Diversity Breakdown
                </div>
                {diversityData.map(d => (
                  <div key={d.name} style={{ marginBottom: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                      <span style={{ color: "#94a3b8", fontFamily: "'Courier New', monospace", fontSize: "0.8rem" }}>{d.name}</span>
                      <span style={{ color: d.color, fontFamily: "'Courier New', monospace", fontSize: "0.8rem" }}>{d.value}%</span>
                    </div>
                    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "4px", height: "8px" }}>
                      <div style={{
                        width: `${d.value}%`, height: "100%", borderRadius: "4px",
                        background: d.color, transition: "width 1s ease",
                        boxShadow: `0 0 8px ${d.color}`
                      }} />
                    </div>
                  </div>
                ))}
              </GlassCard>
            </div>
          </div>
        )}

        {/* NLP TAB */}
        {activeTab === "nlp" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <NLPPanel />
          </div>
        )}

        {/* UPLOAD TAB */}
        {activeTab === "upload" && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <UploadPanel onUpload={() => setUploadDone(true)} />
            {uploadDone && (
              <div style={{ marginTop: "1rem" }}>
                <div style={{ color: "#10b981", fontFamily: "'Courier New', monospace", fontSize: "0.8rem", marginBottom: "0.5rem" }}>
                  ✅ Analysis complete — AI Insights generated
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "0.8rem" }}>
                  {insights.slice(0, 3).map((ins, i) => (
                    <div key={i} style={{
                      padding: "12px 14px", borderRadius: "10px",
                      background: `${ins.color}0f`, border: `1px solid ${ins.color}33`,
                      display: "flex", gap: "10px",
                    }}>
                      <span style={{ fontSize: "1.2rem" }}>{ins.icon}</span>
                      <div>
                        <div style={{ color: ins.color, fontFamily: "'Courier New', monospace", fontSize: "0.7rem", fontWeight: 700 }}>{ins.title}</div>
                        <div style={{ color: "#cbd5e1", fontSize: "0.78rem", marginTop: "2px" }}>{ins.text}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

// ─── AI ASSISTANT BUTTON ──────────────────────────────────────────────────────
function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "ai", text: "Hi! I'm FairWork AI Assistant. Ask me about bias detection, pay equity, or diversity insights." }
  ]);
  const [input, setInput] = useState("");

  const quickReplies = {
    "What is the biggest bias risk?": "⚠️ Management department shows the highest bias risk score of 91, mainly due to a $27K gender pay gap and only 28% female VPs.",
    "Show pay gap summary": "💰 Average gender pay gap: $18,400 across all departments. Worst: Management ($27K), Best: Design ($2K).",
    "How accurate is the AI?": "🤖 Our ensemble model (XGBoost + SHAP) achieves 94.7% accuracy on bias detection benchmarks.",
  };

  const send = () => {
    if (!input.trim()) return;
    const q = input.trim();
    setMsgs(m => [...m, { role: "user", text: q }]);
    setInput("");
    setTimeout(() => {
      const reply = quickReplies[q] || "📊 Great question! Based on current dataset analysis, I recommend reviewing the Department Comparison chart for detailed insights. Try uploading your own dataset for personalized analysis.";
      setMsgs(m => [...m, { role: "ai", text: reply }]);
    }, 800);
  };

  return (
    <div style={{ position: "fixed", bottom: "2rem", right: "2rem", zIndex: 200 }}>
      {open && (
        <div style={{
          position: "absolute", bottom: "70px", right: 0, width: "320px",
          background: "rgba(5,5,20,0.95)", border: "1px solid rgba(168,85,247,0.4)",
          borderRadius: "16px", boxShadow: "0 0 40px rgba(168,85,247,0.3)",
          backdropFilter: "blur(20px)", animation: "fadeUp 0.3s ease",
          overflow: "hidden",
        }}>
          <div style={{
            padding: "14px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)",
            background: "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(59,130,246,0.1))",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontFamily: "'Courier New', monospace", fontSize: "0.85rem" }}>🤖 AI Assistant</div>
              <div style={{ color: "#10b981", fontSize: "0.65rem", display: "flex", alignItems: "center", gap: "4px" }}>
                <span style={{ animation: "glow 1s infinite" }}>●</span> Online
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "1.1rem" }}>✕</button>
          </div>
          <div style={{ height: "220px", overflow: "auto", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {msgs.map((m, i) => (
              <div key={i} style={{
                padding: "8px 12px", borderRadius: "10px", fontSize: "0.78rem",
                maxWidth: "90%", lineHeight: 1.5,
                alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                background: m.role === "user" ? "linear-gradient(135deg, #a855f7, #3b82f6)" : "rgba(255,255,255,0.07)",
                color: m.role === "user" ? "#fff" : "#cbd5e1",
                fontFamily: "'Courier New', monospace",
              }}>{m.text}</div>
            ))}
          </div>
          <div style={{ padding: "8px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ display: "flex", gap: "4px", marginBottom: "6px", flexWrap: "wrap" }}>
              {Object.keys(quickReplies).map(q => (
                <button key={q} onClick={() => { setInput(q); }} style={{
                  padding: "3px 8px", borderRadius: "10px", fontSize: "0.62rem",
                  background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.3)",
                  color: "#a855f7", cursor: "pointer", fontFamily: "'Courier New', monospace"
                }}>{q}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && send()}
                placeholder="Ask about bias..." style={{
                  flex: 1, padding: "8px 10px", borderRadius: "8px",
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "#fff", fontFamily: "'Courier New', monospace", fontSize: "0.75rem", outline: "none",
                }} />
              <button onClick={send} style={{
                padding: "8px 12px", borderRadius: "8px",
                background: "linear-gradient(135deg, #a855f7, #3b82f6)",
                border: "none", color: "#fff", cursor: "pointer", fontSize: "0.8rem"
              }}>↑</button>
            </div>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(o => !o)} style={{
        width: 56, height: 56, borderRadius: "50%",
        background: "linear-gradient(135deg, #a855f7, #3b82f6)",
        border: "none", cursor: "pointer", fontSize: "1.4rem",
        boxShadow: "0 0 30px rgba(168,85,247,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center",
        animation: "pulse 2s infinite",
      }}>🤖</button>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={{ background: "#050510", minHeight: "100vh", fontFamily: "system-ui, sans-serif" }}>
      <AnimatedBg />
      <Navbar page={page} setPage={setPage} />
      <div style={{ position: "relative", zIndex: 1 }}>
        {page === "home" ? <LandingPage setPage={setPage} /> : <DashboardPage setPage={setPage} />}
      </div>
      <AIAssistant />
    </div>
  );
}
