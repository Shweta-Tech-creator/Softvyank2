"use client";

import React, { useState, useEffect } from "react";
import { Zap, ShieldCheck, Cpu, Terminal, Layers, Activity, Server, RefreshCw, CheckCircle2, Play } from "lucide-react";

export default function InteractiveTechStudio() {
  const [activeTab, setActiveTab] = useState<"web" | "mobile" | "cloud" | "ai">("web");
  const [isSimulating, setIsSimulating] = useState(false);
  const [simMetrics, setSimMetrics] = useState({ latency: 14, reqPerSec: 84200, memory: 38 });

  // Simulate real-time metric jitter when running simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setSimMetrics((prev) => ({
        latency: Math.floor(11 + Math.random() * 6),
        reqPerSec: Math.floor(82000 + Math.random() * 5000),
        memory: Math.floor(34 + Math.random() * 8),
      }));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const triggerSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 2000);
  };

  const tabData = {
    web: {
      badge: "Sub-Second Web Engines",
      title: "Headless Next.js & GraphQL Ecosystems",
      description: "Custom enterprise portals engineered with server-side rendering, strict TypeScript schemas, and global CDN edge caching.",
      gradient: "from-[#FF7625] via-[#FF9A5C] to-[#3A3A3A]",
      color: "#FF7625",
      tech: ["Next.js 16", "React 19", "GraphQL", "Tailwind CSS", "Vercel Edge"],
      codeSnippet: `// Softvyank High-Scale Web Route Handler
export async function GET(request: Request) {
  const edgeCache = await redis.get("portal_schema");
  if (edgeCache) return Response.json(edgeCache, { status: 200 });
  
  const payload = await db.query.enterprises.findMany();
  await redis.setex("portal_schema", 3600, JSON.stringify(payload));
  return Response.json(payload, { status: 200 });
}`,
      stats: [
        { label: "Lighthouse Score", value: "99 / 100", color: "#10B981" },
        { label: "TTFB Latency", value: "<14ms", color: "#FF7625" },
        { label: "Bundle Overhead", value: "28kb Gzip", color: "#6366F1" },
      ],
    },
    mobile: {
      badge: "Cross-Platform Parity",
      title: "Native iOS & Android React Ecosystems",
      description: "Local-first mobile applications featuring biometric encryption, offline SQLite database sync, and 120Hz micro-interactions.",
      gradient: "from-[#8B5CF6] via-[#EC4899] to-[#3A3A3A]",
      color: "#8B5CF6",
      tech: ["React Native", "Swift Native", "Kotlin", "SQLite", "Firebase"],
      codeSnippet: `// Local-First Biometric Encryption Vault
export const authenticateUserSession = async () => {
  const isAvailable = await LocalAuthentication.hasHardwareAsync();
  if (!isAvailable) throw new Error("Hardware unavailable");

  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: "Softvyank Secure Vault Login",
  });
  return result.success;
};`,
      stats: [
        { label: "FPS Render Target", value: "120 FPS", color: "#8B5CF6" },
        { label: "Offline Storage", value: "SQLite Parity", color: "#EC4899" },
        { label: "Crash-Free Rate", value: "99.98%", color: "#10B981" },
      ],
    },
    cloud: {
      badge: "Multi-Region Distributed Cloud",
      title: "Containerized Kubernetes Cluster Infra",
      description: "Infrastructure as Code configurations automating load balancing, multi-region database replication, and zero-downtime CI/CD pipelines.",
      gradient: "from-[#3B82F6] via-[#06B6D4] to-[#3A3A3A]",
      color: "#3B82F6",
      tech: ["AWS EKS", "Terraform", "Docker", "PostgreSQL HA", "Kubernetes"],
      codeSnippet: `# Terraform Multi-Region Cluster Provisioning
resource "aws_eks_cluster" "softvyank_cluster" {
  name     = "softvyank-prod-us-east"
  role_arn = aws_iam_role.cluster_role.arn

  vpc_config {
    subnet_ids = aws_subnet.prod_subnets[*].id
    endpoint_private_access = true
  }
}`,
      stats: [
        { label: "Uptime SLA", value: "99.999%", color: "#3B82F6" },
        { label: "Global Nodes", value: "48 Regions", color: "#06B6D4" },
        { label: "Deploy Time", value: "< 4 Mins", color: "#10B981" },
      ],
    },
    ai: {
      badge: "Automated ML & AI Pipelines",
      title: "FastAPI Vector Search & LLM Relays",
      description: "Custom machine learning route optimization engines and retrieval-augmented generation pipelines tailored to operational data.",
      gradient: "from-[#F59E0B] via-[#EF4444] to-[#3A3A3A]",
      color: "#F59E0B",
      tech: ["Python 3.12", "FastAPI", "Pinecone", "PyTorch", "Docker"],
      codeSnippet: `# FastAPI Vector Embedding Stream Relay
@app.post("/api/v1/predict-route")
async def calculate_route_optimization(payload: RouteRequest):
    embeddings = await model_pipeline.encode(payload.coordinates)
    match = await vector_db.query(vector=embeddings, top_k=5)
    return {"optimized_route": match, "efficiency_gain": "34.2%"}`,
      stats: [
        { label: "Route Efficiency", value: "+34.2%", color: "#F59E0B" },
        { label: "Model Latency", value: "< 85ms", color: "#EF4444" },
        { label: "Daily Inferences", value: "2.4M+", color: "#10B981" },
      ],
    },
  };

  const current = tabData[activeTab];

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
      {/* ── Section Header ───────────────────────────────────── */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm"
          style={{
            color: "#3A3A3A",
            background: "rgba(255, 118, 37, 0.12)",
            border: "1px solid rgba(255, 118, 37, 0.28)",
          }}
        >
          <Activity className="w-3.5 h-3.5 text-[#FF7625] animate-pulse" />
          Interactive Architecture Studio
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
          Test our live engineering performance parameters
        </h2>
        <p className="text-sm md:text-base font-inter text-[#6B6B6B]">
          Click across tech stacks to inspect real-time metrics, code architecture, and high-scale benchmarks.
        </p>
      </div>

      {/* ── Animated Tab Switcher Band ───────────────────────── */}
      <div className="flex items-center justify-center p-1.5 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 shadow-soft max-w-2xl mx-auto flex-wrap gap-1">
        {(["web", "mobile", "cloud", "ai"] as const).map((tabKey) => {
          const isSelected = activeTab === tabKey;
          const labels = {
            web: "Web Portals",
            mobile: "Mobile Ecosystems",
            cloud: "Cloud Infra",
            ai: "AI Pipelines",
          };
          return (
            <button
              key={tabKey}
              onClick={() => setActiveTab(tabKey)}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold font-poppins transition-all duration-300 flex items-center gap-2 ${
                isSelected
                  ? "bg-[#3A3A3A] text-white shadow-md scale-[1.02]"
                  : "text-[#6B6B6B] hover:text-[#3A3A3A] hover:bg-slate-100/80"
              }`}
            >
              {isSelected && (
                <span className="w-2 h-2 rounded-full bg-[#FF7625] animate-ping" />
              )}
              {labels[tabKey]}
            </button>
          );
        })}
      </div>

      {/* ── Main Interactive Studio Workspace ─────────────────── */}
      <div
        className="rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden text-white transition-all duration-500 border border-cyan-500/20"
        style={{
          background: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 60%, #003554 100%)",
        }}
      >
        {/* Dynamic Glow Blob matching active tab */}
        <div
          className="absolute w-96 h-96 rounded-full blur-[140px] pointer-events-none transition-all duration-700 -top-20 -right-20"
          style={{ background: `${current.color}25` }}
        />

        {/* Dynamic Animated Band Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8 flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <span
              className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{
                color: current.color,
                background: `${current.color}1E`,
                border: `1px solid ${current.color}40`,
              }}
            >
              {current.badge}
            </span>
            <div className="flex items-center space-x-2 text-xs text-slate-300 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Status: Live Relay</span>
            </div>
          </div>

          {/* Interactive Simulation Button */}
          <button
            onClick={triggerSimulation}
            disabled={isSimulating}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all duration-300 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-cyan-400 shadow-md active:scale-95"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#FF7625] ${isSimulating ? "animate-spin" : ""}`} />
            {isSimulating ? "Simulating Traffic..." : "Run Stress Benchmark"}
          </button>
        </div>

        {/* Studio Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Details */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl md:text-4xl font-extrabold font-poppins leading-tight">
              {current.title}
            </h3>
            <p className="text-sm md:text-base text-slate-300 font-inter leading-relaxed">
              {current.description}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {current.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono font-semibold px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-cyan-200"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Live Metrics Band */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              {current.stats.map((st) => (
                <div key={st.label} className="space-y-1">
                  <span className="text-[11px] font-mono text-slate-400 block">{st.label}</span>
                  <span
                    className="text-lg md:text-xl font-bold font-poppins block"
                    style={{ color: st.color }}
                  >
                    {st.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Code / Schema Box */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-slate-950/80 border border-cyan-500/30 p-5 font-mono text-xs shadow-2xl relative overflow-hidden group">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] text-cyan-400/80 tracking-widest uppercase">
                  softvyank-engine-v2.ts
                </span>
              </div>

              {/* Code Snippet with Syntax Highlight */}
              <pre className="text-slate-300 overflow-x-auto leading-relaxed font-mono">
                <code>{current.codeSnippet}</code>
              </pre>

              {/* Real-time Telemetry Bar */}
              <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-[#FF7625]" />
                  Active Latency: <strong className="text-cyan-300">{simMetrics.latency}ms</strong>
                </span>
                <span className="text-emerald-400 font-bold">
                  {simMetrics.reqPerSec.toLocaleString()} Req/s
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
