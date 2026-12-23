import { useState } from 'react';
import { ArrowUpRight, Cpu, Layers, Network, ShieldCheck, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import {
  SiDjango,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiFastapi,
  SiGithubactions,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Cloud & DevOps', 'Core CS'];

const skillsList = [
  { name: 'Next.js 16', Icon: SiNextdotjs, color: '#ffffff', category: 'Frontend', project: 'FinPulse SaaS & NexusGraph', impact: 'Multi-tenant edge middleware, Server Components & Actions with zero cold bloat.' },
  { name: 'React 19', Icon: SiReact, color: '#61DAFB', category: 'Frontend', project: 'FinPulse, ShopHub & VoiceSprint', impact: 'Real-time drag-and-drop Kanban, collaborative carts & Server Actions.' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6', category: 'Frontend', project: 'Open Source & FinPulse', impact: '3 merged OSS PRs (100% test coverage across 3,111 tests) and strict type safety.' },
  { name: 'Tailwind v4', Icon: SiTailwindcss, color: '#06B6D4', category: 'Frontend', project: 'All Web Platforms', impact: 'Responsive design systems, dark-mode glassmorphism & zero-runtime CSS.' },
  { name: 'HTML5 / CSS3', Icon: SiHtml5, color: '#E34F26', category: 'Frontend', project: 'Web Core', impact: 'Semantic accessibility, custom keyframe animations & modern grid layouts.' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', category: 'Frontend', project: 'ShopHub & VoiceSprint', impact: 'ES6+ async patterns, Web Speech API & event-driven client state.' },

  { name: 'Node.js', Icon: SiNodedotjs, color: '#339933', category: 'Backend', project: 'ShopHub & Open Source', impact: '40+ RESTful endpoints, Socket.io event buses & merged Vitest CLI/API PRs.' },
  { name: 'Express.js 5', Icon: SiExpress, color: '#ffffff', category: 'Backend', project: 'ShopHub & VoiceSprint', impact: 'Layered MVC architecture with JWT auth, rate limiting & Stripe/Razorpay webhooks.' },
  { name: 'FastAPI', Icon: SiFastapi, color: '#009688', category: 'Backend', project: 'NexusGraph', impact: 'High-speed async Python APIs orchestrating FalkorDB traversals & Gemini.' },
  { name: 'Django', Icon: SiDjango, color: '#44B78B', category: 'Backend', project: 'Teknowgrade Training', impact: 'Dynamic web apps, REST APIs, relational schemas & role-based access control.' },
  { name: 'Socket.io', Icon: SiSocketdotio, color: '#ffffff', category: 'Backend', project: 'ShopHub & VoiceSprint', impact: 'Bi-directional room sync for multiplayer carts & zero-refresh Kanban boards.' },
  { name: 'REST & JWT', Icon: ShieldCheck, color: '#22d3ee', category: 'Backend', project: 'ShopHub & FinPulse', impact: '40+ validated endpoints with Clerk/Svix cryptographic webhooks & RBAC.' },

  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1', category: 'Database', project: 'FinPulse SaaS', impact: 'Neon serverless Postgres with Drizzle ORM migrations & tenant isolation.' },
  { name: 'Redis 7', Icon: SiRedis, color: '#DC382D', category: 'Database', project: 'ShopHub E-Commerce', impact: 'Cache-aside layer delivering sub-5ms read latencies with auto-invalidation.' },
  { name: 'FalkorDB', Icon: Network, color: '#22d3ee', category: 'Database', project: 'NexusGraph', impact: 'Multi-hop Cypher queries (*1..5 hops) in <1ms for microservice blast radius.' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248', category: 'Database', project: 'ShopHub & VoiceSprint', impact: '8 Mongoose schemas with TLS auto-detection & compound indexing.' },
  { name: 'Drizzle ORM', Icon: SiDrizzle, color: '#C5F74F', category: 'Database', project: 'FinPulse SaaS', impact: 'Type-safe SQL schemas with zero runtime overhead & automated migrations.' },
  { name: 'MySQL', Icon: SiMysql, color: '#4479A1', category: 'Database', project: 'Relational Systems', impact: 'Normalized relational schemas, ACID transactions & foreign-key validation.' },

  { name: 'AWS CCP', Icon: FaAws, color: '#FF9900', category: 'Cloud & DevOps', project: 'AWS Credential (1000/1000)', impact: 'Perfect 1000/1000 score. Core VPC, IAM, S3, EC2 & ECS Fargate mastery.' },
  { name: 'Docker', Icon: SiDocker, color: '#2496ED', category: 'Cloud & DevOps', project: 'ShopHub & NexusGraph', impact: 'Multi-container Compose orchestration linking Mongo, Redis, Node & Nginx.' },
  { name: 'Nginx', Icon: SiNginx, color: '#009639', category: 'Cloud & DevOps', project: 'ShopHub E-Commerce', impact: 'Reverse proxy, SSL termination, payload limits & static edge caching.' },
  { name: 'GitHub CI/CD', Icon: SiGithubactions, color: '#2088FF', category: 'Cloud & DevOps', project: 'ShopHub & Open Source', impact: 'Automated linting, Vitest coverage gates & zero-downtime deployments.' },
  { name: 'Vercel/Render', Icon: SiVercel, color: '#ffffff', category: 'Cloud & DevOps', project: 'FinPulse & ShopHub', impact: 'Edge-hosted Next.js apps with automated previews & production SSL.' },

  { name: 'Python', Icon: SiPython, color: '#3776AB', category: 'Core CS', project: 'NexusGraph & Django', impact: 'Async backend services, graph algorithm orchestration & REST APIs.' },
  { name: 'SQL & Cypher', Icon: SiGraphql, color: '#E10098', category: 'Core CS', project: 'FinPulse & NexusGraph', impact: 'Relational optimization & multi-hop graph traversals (PageRank, shortestPath).' },
  { name: 'System Design', Icon: Layers, color: '#22d3ee', category: 'Core CS', project: 'Distributed Platforms', impact: 'Cache-aside patterns, multi-tenancy, event buses & fault-tolerant pipelines.' },
  { name: 'DSA & OOP', Icon: Cpu, color: '#38bdf8', category: 'Core CS', project: 'Core Engineering', impact: 'Strong algorithmic problem solving, DBMS & clean modular architecture.' },
];

const Skills = ({ onNavigateSlide }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(skillsList[0]);

  const filteredSkills =
    activeCategory === 'All'
      ? skillsList
      : skillsList.filter((s) => s.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-mono tracking-[0.22em] uppercase text-[#22d3ee] mb-3">
            02 — MY SKILLS
          </p>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
            TECHNICAL <span className="text-[#22d3ee]">SKILLS.</span>
          </h2>
          <p className="text-sm text-gray-400 mt-3 max-w-xl font-light">
            Technologies and tools I use to architect scalable full-stack platforms, cloud infrastructure, and real-time systems.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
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

      {/* Responsive Square-Rounded Tech Logo Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-3">
        {filteredSkills.map((skill) => {
          const isSelected = selectedSkill?.name === skill.name;
          const IconComponent = skill.Icon;
          return (
            <button
              key={skill.name}
              onClick={() => {
                soundEngine.playClick();
                setSelectedSkill(skill);
              }}
              onMouseEnter={() => {
                soundEngine.playHover();
                setSelectedSkill(skill);
              }}
              className={`group p-3.5 rounded-xl bg-[#0a0a0a] border transition-all duration-200 flex flex-col items-center justify-center gap-2.5 aspect-square text-center ${
                isSelected
                  ? 'border-[#22d3ee]/70 bg-[#22d3ee]/[0.06] shadow-[0_0_20px_rgba(34,211,238,0.12)]'
                  : 'border-white/[0.08] hover:border-[#22d3ee]/40 hover:bg-white/[0.03]'
              }`}
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/[0.03] border border-white/[0.06] group-hover:scale-110 transition-transform duration-200">
                <IconComponent
                  size={20}
                  style={{ color: skill.color }}
                  aria-hidden="true"
                />
              </div>
              <span className="text-[11px] font-medium text-gray-300 group-hover:text-white leading-tight line-clamp-1">
                {skill.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Skill Proof Bar */}
      {selectedSkill && (
        <div className="mt-8 p-5 rounded-xl bg-[#0a0a0a] border border-white/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="p-2.5 rounded-lg bg-[#22d3ee]/10 border border-[#22d3ee]/30 text-[#22d3ee] shrink-0">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-white">{selectedSkill.name}</span>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.05] text-[#22d3ee] border border-white/10">
                  {selectedSkill.project}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">{selectedSkill.impact}</p>
            </div>
          </div>

          <button
            onClick={() => onNavigateSlide && onNavigateSlide(3)}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#22d3ee] hover:underline shrink-0 self-start sm:self-center"
          >
            <span>See in Projects</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Skills;
