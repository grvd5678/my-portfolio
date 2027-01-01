import { Code2, Cloud, Network } from 'lucide-react';
import CountUp from '../components/CountUp';

const stats = [
  { target: 1000, suffix: '/1000', label: 'AWS CCP Score' },
  { target: 8, suffix: ' PRs', label: 'Merged Open Source' },
  { target: 40, suffix: '+', label: 'RESTful Endpoints' },
  { target: 1, suffix: 'ms', label: 'Graph Query Latency' },
];

const focusCards = [
  {
    num: '01',
    label: 'FOCUS',
    title: 'FULL-STACK SAAS',
    desc: 'Next.js 16, React 19, TypeScript, Node.js & multi-tenant PostgreSQL architectures.',
    icon: <Code2 size={18} className="text-[#22d3ee]" />,
  },
  {
    num: '02',
    label: 'FOCUS',
    title: 'CLOUD & DEVOPS',
    desc: 'AWS (ECS, EC2, S3, VPC, IAM), Docker Compose, Nginx & GitHub Actions CI/CD.',
    icon: <Cloud size={18} className="text-[#22d3ee]" />,
  },
  {
    num: '03',
    label: 'FOCUS',
    title: 'AI & GRAPH SYSTEMS',
    desc: 'FastAPI, FalkorDB Cypher graphs, Gemini orchestration & real-time Socket.io.',
    icon: <Network size={18} className="text-[#22d3ee]" />,
  },
];

const About = () => {
  return (
    <div className="max-w-7xl mx-auto w-full">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Eyebrow + Stacked Display Heading + Metrics */}
        <div className="lg:col-span-5 lg:pr-10 lg:border-r lg:border-white/[0.1] flex flex-col justify-between">
          <div>
            <p className="text-xs font-mono tracking-[0.22em] uppercase text-[#22d3ee] mb-4">
              01 — ABOUT ME
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
              GET TO
              <br />
              KNOW <span className="text-[#22d3ee]">ME.</span>
            </h2>
          </div>

          {/* 2x2 Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 mt-10">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-[#0a0a0a] border border-white/[0.08] hover:border-[#22d3ee]/40 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-black text-white font-mono">
                  <CountUp target={stat.target} decimals={0} suffix={stat.suffix} />
                </div>
                <p className="text-[11px] font-mono text-gray-400 mt-1 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href="https://github.com/grvd5678"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0a0a0a] border border-white/[0.08] hover:border-[#22d3ee]/40 text-xs font-mono text-gray-300 hover:text-[#22d3ee] transition-colors"
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
              <span>348+ GitHub Contributions</span>
            </span>
            <span className="text-gray-500">github.com/grvd5678 ↗</span>
          </a>
        </div>

        {/* Right Column: WHO I AM + Bio + 3 Compact Focus Cards */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div>
            <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-[#22d3ee] mb-3">
              WHO I AM
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-4">
              Full-Stack Software Engineer building production cloud apps, real-time engines &amp; graph intelligence.
            </h3>
            <div className="space-y-3.5 text-sm text-gray-300 leading-relaxed font-light">
              <p>
                I specialize in <strong className="text-white font-medium">Next.js 16, React 19, TypeScript, Node.js, and Python (FastAPI, Django)</strong>, with hands-on experience architecting distributed cloud applications, WebSocket collaboration engines, and multi-tenant SaaS platforms.
              </p>
              <p>
                My engineering work spans <strong className="text-white font-medium">Krikbuzz Live</strong> (native <code className="text-[#22d3ee]">ws</code> WebSocket cricket hub with Redis sliding-window rate limiting &amp; Gemini 2.5 Flash), <strong className="text-white font-medium">Enterprise FastMCP Server</strong> (async 13-tool MCP server with Next.js 16 &amp; React Flow IAM/MITRE control center), <strong className="text-white font-medium">NexusGraph</strong> (FalkorDB &lt;1ms Cypher queries), and <strong className="text-white font-medium">FinPulse SaaS</strong> (serverless PostgreSQL &amp; Drizzle ORM).
              </p>
              <p>
                I&apos;m also an active <strong className="text-white font-medium">Open Source Contributor</strong> with 8 merged PRs (including Flint, Clipy, District Social, openIMIS &amp; Optics Framework), and an <strong className="text-white font-medium">AWS Certified Cloud Practitioner (1000/1000)</strong> open to immediate relocation (Bengaluru, Noida, Mumbai, Pune).
              </p>
            </div>
          </div>

          {/* 3-Column Compact Focus Cards */}
          <div className="grid sm:grid-cols-3 gap-3.5 pt-4">
            {focusCards.map((card) => (
              <div
                key={card.num}
                className="p-4 rounded-xl bg-[#0a0a0a] border border-white/[0.08] hover:border-[#22d3ee]/45 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#22d3ee]">
                      {card.num} — {card.label}
                    </span>
                    <div className="p-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] group-hover:border-[#22d3ee]/30 transition-colors">
                      {card.icon}
                    </div>
                  </div>
                  <h4 className="text-xs font-bold tracking-wider uppercase text-white mb-1.5">
                    {card.title}
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
