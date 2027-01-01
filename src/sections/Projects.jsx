import { useState } from 'react';
import { Activity, ArrowUpRight, Github, ShieldAlert } from 'lucide-react';
import { soundEngine } from '../utils/sound';

const projectCategories = ['All', 'Web & SaaS', 'AI & Graph', 'Systems'];

const projects = [
  {
    title: 'Krikbuzz Live',
    category: 'Web & SaaS',
    typeLabel: 'REAL-TIME CRICKET MATCH CENTRE & AI • DEC 2026',
    badgeLabel: 'WEBSOCKETS + GEMINI 2.5',
    desc: 'Engineered a real-time cricket match centre with a native ws WebSocket hub (/ws?matchId&since) using pub/sub pre-subscription, DB replay, and seq deduplication. Features live over-by-over predictions, scored leaderboard, Redis sliding-window rate limiting (5 msgs/10s), PWA offline caching, and Gemini 2.5 Flash grounded match Q&A.',
    features: [
      'Native ws Pub/Sub & DB Replay',
      'Redis Rate Limiting (5 msgs/10s)',
      'Gemini 2.5 Flash Match Q&A',
      'PWA Offline Cache & Web Push',
    ],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Node.js', 'Express 5', 'WebSockets (ws)', 'PostgreSQL', 'Drizzle ORM', 'Redis 7', 'Gemini AI'],
    domain: 'krikbuzz-live.vercel.app',
    live: 'https://github.com/grvd5678',
    github: 'https://github.com/grvd5678',
    previewType: 'krikbuzz',
  },
  {
    title: 'Enterprise FastMCP Server',
    category: 'Systems',
    typeLabel: 'ASYNC CLOUD SECURITY & GRAPH CONTROL CENTER • NOV 2026',
    badgeLabel: 'FASTMCP + REACT FLOW',
    desc: 'Architected an async FastMCP server (stdio & SSE) with 13 tools, lifespan Redis/HTTPX connection pools, sub-5ms cache-aside, and pure ASGI Bearer auth & rate limiting. Paired with a Next.js 16 & React Flow Control Center for AWS IAM policy auditing, MITRE ATT&CK correlation, FalkorDB blast-radius graphs, and hybrid RRF RAG guardrails.',
    features: [
      '13 Async MCP Tools (stdio & SSE)',
      'AWS IAM & MITRE ATT&CK Audit',
      'FalkorDB Blast-Radius Graphs',
      'Pure ASGI Auth & Hybrid RRF RAG',
    ],
    tech: ['Python 3.11+', 'FastMCP', 'Pydantic v2', 'Redis 7', 'FalkorDB', 'Boto3', 'Next.js 16', 'React Flow', 'Docker', 'Nginx'],
    domain: 'fastmcp-control-center.vercel.app',
    live: 'https://github.com/grvd5678',
    github: 'https://github.com/grvd5678',
    previewType: 'fastmcp',
  },
  {
    title: 'NexusGraph',
    category: 'AI & Graph',
    typeLabel: 'ENGINEERING INTELLIGENCE & DEPENDENCY GRAPH • OCT–NOV 2026',
    badgeLabel: 'GRAPH INTELLIGENCE',
    desc: 'Built a graph-powered engineering intelligence platform on FalkorDB unifying architectural decisions, microservices, and incident post-mortems into a multi-tenant property graph with <1ms multi-hop Cypher queries (*1..5 hops) and native PageRank/shortestPath algorithms.',
    features: [
      '<1ms Multi-Hop Cypher Queries',
      'PageRank & ShortestPath Analysis',
      '3-Agent Gemini Orchestration',
      'Outage Blast Radius Mapping',
    ],
    tech: ['Python', 'FastAPI', 'Next.js 15', 'FalkorDB', 'Docker', 'Google Gemini API'],
    image: '/projects/nexusgraph.png',
    domain: 'nexusgraph-omega.vercel.app',
    live: 'https://nexusgraph-omega.vercel.app/',
    github: 'https://github.com/grvd5678',
  },
  {
    title: 'FinPulse SaaS',
    category: 'Web & SaaS',
    typeLabel: 'ENTERPRISE MULTI-TENANT FINTECH PLATFORM • AUG–OCT 2026',
    badgeLabel: 'WEB APPLICATION',
    desc: 'Architected a multi-tenant FinTech SaaS platform using Next.js 16 App Router, React 19 Server Actions, and Neon serverless PostgreSQL with Drizzle ORM at $0 idle infrastructure cost, featuring x-tenant edge middleware, Svix-verified Clerk webhooks, immutable audit_logs, and a Monte Carlo market shock simulator.',
    features: [
      'Subdomain Edge Routing (x-tenant)',
      '10,000-Run Monte Carlo Simulator',
      'Svix Cryptographic Webhook Audit',
      'Immutable audit_logs Ledger',
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Neon PostgreSQL', 'Drizzle ORM', 'Clerk', 'Tailwind CSS v4'],
    image: '/projects/finpulse.png',
    domain: 'finpulse-saas-five.vercel.app',
    live: 'https://finpulse-saas-five.vercel.app/',
    github: 'https://github.com/grvd5678',
  },
  {
    title: 'ShopHub',
    category: 'Systems',
    typeLabel: 'REAL-TIME E-COMMERCE & REDIS PLATFORM',
    badgeLabel: 'DISTRIBUTED PLATFORM',
    desc: 'Production MERN e-commerce platform with 40+ RESTful endpoints, Docker multi-container orchestration (Mongo, Redis, API, Nginx), Socket.io group shopping, and sub-5ms Redis 7 cache-aside with automated GitHub Actions CI/CD.',
    features: [
      'Sub-5ms Redis 7 Cache-Aside',
      'Socket.io Multiplayer Cart Sync',
      'Stripe & Razorpay Webhooks',
      'GitHub Actions CI/CD Pipeline',
    ],
    tech: ['React 18', 'Node.js', 'Express.js 5', 'Redis 7', 'MongoDB Atlas', 'Docker', 'Nginx'],
    image: '/projects/shophub.png',
    domain: 'ecommerce-frontend-l3zz.onrender.com',
    live: 'https://ecommerce-frontend-l3zz.onrender.com/',
    github: 'https://github.com/grvd5678/E-Commerce',
  },
];

const CustomProjectPreview = ({ type }) => {
  if (type === 'krikbuzz') {
    return (
      <div className="w-full h-full bg-[#06080c] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#22d3ee] glow-dot" />
            <span className="text-[11px] text-[#22d3ee] font-bold tracking-wider">WS /ws?matchId=IND-AUS&amp;since=142</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#22d3ee]/10 text-[#22d3ee] text-[10px]">LIVE • 5 msgs/10s</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.07]">
            <p className="text-[10px] text-gray-500">SCORE</p>
            <p className="text-lg font-bold text-white mt-0.5">184/3</p>
            <p className="text-[10px] text-[#22d3ee]">18.2 Overs</p>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.07]">
            <p className="text-[10px] text-gray-500">SEQ REPLAY</p>
            <p className="text-lg font-bold text-white mt-0.5">0 Dupes</p>
            <p className="text-[10px] text-gray-400">Pub/Sub + DB</p>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.07]">
            <p className="text-[10px] text-gray-500">GEMINI 2.5</p>
            <p className="text-lg font-bold text-white mt-0.5">Grounded</p>
            <p className="text-[10px] text-gray-400">Match Q&amp;A</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-gray-400 border-t border-white/[0.08] pt-2.5">
          <Activity size={13} className="text-[#22d3ee]" />
          <span>PWA Offline Scorecard + Web Push Alerts Active</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#06080c] p-4 sm:p-5 flex flex-col justify-between font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <ShieldAlert size={14} className="text-[#22d3ee]" />
          <span className="text-[11px] text-[#22d3ee] font-bold tracking-wider">FASTMCP • 13 ASYNC TOOLS (STDIO / SSE)</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#22d3ee]/10 text-[#22d3ee] text-[10px]">&lt;5ms CACHE</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-auto py-3">
        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.07]">
          <p className="text-[10px] text-gray-500">AWS IAM AUDIT</p>
          <p className="text-sm font-bold text-white mt-1">Boto3 + MITRE ATT&amp;CK</p>
          <p className="text-[10px] text-[#22d3ee] mt-0.5">React Flow Graph</p>
        </div>
        <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.07]">
          <p className="text-[10px] text-gray-500">BLAST RADIUS</p>
          <p className="text-sm font-bold text-white mt-1">FalkorDB + RRF RAG</p>
          <p className="text-[10px] text-gray-400 mt-0.5">ASGI Bearer Auth</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-gray-400 border-t border-white/[0.08] pt-2.5">
        <span>Lifespan Redis/HTTPX Pools</span>
        <span className="text-[#22d3ee]">Pydantic v2 Validated</span>
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <p className="text-xs font-mono tracking-[0.22em] uppercase text-[#22d3ee] mb-3">
            03 — FEATURED WORK
          </p>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
            FEATURED <span className="text-[#22d3ee]">PROJECTS.</span>
          </h2>
          <p className="text-sm text-gray-400 mt-3 max-w-xl font-light">
            Selected production platforms, async MCP security servers, real-time WebSocket hubs, and AI graph systems.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                  active
                    ? 'border-[#22d3ee] bg-[#22d3ee]/10 text-[#22d3ee]'
                    : 'border-white/[0.1] bg-[#0a0a0a] text-gray-400 hover:text-white hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating Zig-Zag Project Showcases */}
      <div className="space-y-20 sm:space-y-28">
        {filtered.map((project, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={project.title}
              className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Device / Browser Mockup Side */}
              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative group rounded-2xl bg-[#0a0a0a] border border-white/[0.1] hover:border-[#22d3ee]/45 p-3 sm:p-4 transition-all duration-300 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]">
                  {/* Browser Top Bar */}
                  <div className="flex items-center justify-between px-3 py-2 mb-2.5 rounded-lg bg-[#050505] border border-white/[0.06]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee]/70" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 truncate max-w-[200px] sm:max-w-xs">
                      {project.domain}
                    </span>
                    <span className="text-[10px] font-mono text-[#22d3ee]">HTTPS</span>
                  </div>

                  {/* Screenshot or Custom Telemetry Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#050505] border border-white/[0.06]">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <CustomProjectPreview type={project.previewType} />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />

                    {/* Bottom-Right Type Badge */}
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-[#22d3ee]/40 text-[10px] font-mono tracking-[0.16em] uppercase text-[#22d3ee]">
                      {project.badgeLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Details Side */}
              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'} space-y-5`}>
                <div>
                  <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#22d3ee] mb-2">
                    {project.typeLabel}
                  </p>
                  <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    {project.title}<span className="text-[#22d3ee]">.</span>
                  </h3>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed font-light">
                  {project.desc}
                </p>

                {/* 2-Column Cyan-Bulleted Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {project.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-xs text-gray-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Built With Tech Pills */}
                <div className="pt-2">
                  <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-gray-500 mb-2.5">
                    BUILT WITH
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-[#0a0a0a] border border-white/[0.1] text-[11px] font-mono text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Pill Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a0a0a] border border-white/[0.14] hover:border-[#22d3ee]/60 text-xs font-mono tracking-wider uppercase text-white transition-all hover:-translate-y-0.5"
                  >
                    <Github size={14} />
                    <span>VIEW ON GITHUB</span>
                    <ArrowUpRight size={14} className="text-[#22d3ee]" />
                  </a>

                  {project.live && project.live !== project.github && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#22d3ee] hover:bg-cyan-300 text-black text-xs font-mono font-bold tracking-wider uppercase transition-all hover:-translate-y-0.5 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                    >
                      <span>LIVE PROJECT</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
