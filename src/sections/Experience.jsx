import { useState } from 'react';
import { ArrowUpRight, Eye, ShieldCheck } from 'lucide-react';
import CertificateModal from '../components/CertificateModal';
import { soundEngine } from '../utils/sound';

const filterTabs = ['All', 'Open Source', 'Experience & Training', 'Certifications'];

const items = [
  {
    recordLabel: '01 — CREDENTIAL',
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Amazon Web Services (AWS)',
    type: 'Certifications',
    statusPill: 'SCORE: 1000 / 1000',
    duration: 'OCT 2026 — OCT 2029',
    desc: 'Achieved a perfect 1000/1000 score demonstrating mastery of AWS Cloud architecture, security, compliance, core services (ECS, EC2, S3, VPC, RDS, IAM, CloudWatch), and billing models.',
    skills: ['AWS Cloud Architecture', 'ECS & Compute', 'VPC & Networking', 'IAM & Security'],
    validationNumber: '85072ebc063548f0b29c688c19317a06',
    verificationUrl: 'https://aws.amazon.com/verification',
    certificatePdf: '/AWS_Certified_Cloud_Practitioner.pdf',
    issueDate: 'October 6, 2026',
    expirationDate: 'October 6, 2029',
    featured: true,
  },
  {
    recordLabel: '02 — OPEN SOURCE',
    title: 'Flint (flint-fyi/flint) — PR #4105',
    organization: 'Open Source Contributor',
    type: 'Open Source',
    statusPill: 'MERGED',
    duration: 'OPEN SOURCE',
    desc: 'Centralized OSC 8 terminal hyperlink formatting into a shared formatUrl helper in @flint.fyi/cli, removing duplicate ANSI escape sequences across CLI and reporter modules with vitest-ansi-serializer snapshot tests.',
    skills: ['TypeScript', 'Node.js', 'Vitest', 'CLI Formatting'],
    prUrl: 'https://github.com/flint-fyi/flint/pull/4105',
  },
  {
    recordLabel: '03 — OPEN SOURCE',
    title: 'Clipy (clipy-recorder/clipy) — PR #60',
    organization: 'Open Source Contributor',
    type: 'Open Source',
    statusPill: 'MERGED',
    duration: 'OPEN SOURCE',
    desc: 'Improved HTTP 404 error handling in ProviderError (@clipy/transcribe) to guide users without exposing API keys or response bodies, backed by stub-server Vitest unit tests.',
    skills: ['TypeScript', 'Node.js', 'Vitest', 'Security'],
    prUrl: 'https://github.com/clipy-recorder/clipy/pull/60',
  },
  {
    recordLabel: '04 — OPEN SOURCE',
    title: 'District Social — PR #30',
    organization: 'distronode-corporation/district-social',
    type: 'Open Source',
    statusPill: 'MERGED',
    duration: 'OPEN SOURCE',
    desc: 'Re-enabled @typescript-eslint/restrict-template-expressions for test files and fixed unsafe FormDataEntryValue template interpolation in cli.test.ts, passing 3,111 tests at 100% coverage.',
    skills: ['TypeScript', 'ESLint', 'Vitest', '100% Coverage'],
    prUrl: 'https://github.com/distronode-corporation/district-social/pull/30',
  },
  {
    recordLabel: '05 — OPEN SOURCE',
    title: 'Optics Framework (mozarkai/optics-framework) — PR #1057',
    organization: 'Open Source Contributor',
    type: 'Open Source',
    statusPill: 'MERGED',
    duration: 'OPEN SOURCE',
    desc: 'perf(templatematch): cached decoded templates and derived features to eliminate redundant image decoding and feature extraction overhead.',
    skills: ['Python', 'Performance', 'Template Matching'],
    prUrl: 'https://github.com/mozarkai/optics-framework/pull/1057',
  },
  {
    recordLabel: '06 — OPEN SOURCE',
    title: 'openIMIS FHIR R4 API (openimis/openimis-be-api_fhir_r4_py) — PR #235',
    organization: 'Open Source Contributor',
    type: 'Open Source',
    statusPill: 'MERGED',
    duration: 'OPEN SOURCE',
    desc: 'feat(filters): added generic typed FHIR query parameter filters to standardize and validate R4 API search parameters.',
    skills: ['Python', 'Django', 'FHIR R4', 'API Filters'],
    prUrl: 'https://github.com/openimis/openimis-be-api_fhir_r4_py/pull/235',
  },
  {
    recordLabel: '07 — OPEN SOURCE',
    title: 'Buttress (v3ravani/buttress) — PR #227',
    organization: 'Open Source Contributor',
    type: 'Open Source',
    statusPill: 'MERGED',
    duration: 'OPEN SOURCE',
    desc: 'fix(contracts): scoped ignore matching to contract-relevant edges to prevent unintended rule suppression across unrelated boundaries.',
    skills: ['Python', 'Architecture Rules', 'Testing'],
    prUrl: 'https://github.com/v3ravani/buttress/pull/227',
  },
  {
    recordLabel: '08 — OPEN SOURCE',
    title: 'Buttress (v3ravani/buttress) — PR #219',
    organization: 'Open Source Contributor',
    type: 'Open Source',
    statusPill: 'MERGED',
    duration: 'OPEN SOURCE',
    desc: 'fix(domain): switched module, policy, and suppression matching to case-sensitive fnmatchcase for accurate cross-platform enforcement.',
    skills: ['Python', 'fnmatchcase', 'Static Analysis'],
    prUrl: 'https://github.com/v3ravani/buttress/pull/219',
  },
  {
    recordLabel: '09 — OPEN SOURCE',
    title: 'Smart Link Intelligence (Kuldeeep18/Smart-Link-Intelligence) — PR #231',
    organization: 'Open Source Contributor',
    type: 'Open Source',
    statusPill: 'MERGED',
    duration: 'OPEN SOURCE',
    desc: 'fix: prevented STATE_DECAY_DAYS from auto-disabling active links unexpectedly.',
    skills: ['TypeScript', 'Node.js', 'Bug Fix'],
    prUrl: 'https://github.com/Kuldeeep18/Smart-Link-Intelligence/pull/231',
  },
  {
    recordLabel: '10 — TRAINING',
    title: 'Full Stack Web Development Trainee',
    organization: 'Teknowgrade Pvt. Ltd (Remote)',
    type: 'Experience & Training',
    statusPill: 'COMPLETED',
    duration: 'FEB 2026 — APR 2026',
    desc: 'Built dynamic web applications using Python (Django), REST APIs, and relational schemas (PostgreSQL/MySQL) with CRUD operations, role-based access control (RBAC), and automated testing suites.',
    skills: ['Django', 'Python', 'REST APIs', 'PostgreSQL', 'RBAC'],
  },
  {
    recordLabel: '11 — CLOUD TRAINING',
    title: 'AWS re/Start Cloud Trainee',
    organization: 'Tata Strive (Dwarka, Delhi)',
    type: 'Experience & Training',
    statusPill: 'COMPLETED',
    duration: 'JUN 2026 — OCT 2026',
    desc: 'Provisioned and configured core AWS cloud services (VPC, EC2, S3, IAM, Security Groups), Linux system administration, and network routing in a project-driven curriculum.',
    skills: ['AWS (VPC, EC2, S3)', 'Linux Admin', 'IAM', 'Cloud Networking'],
  },
  {
    recordLabel: '12 — BOOTCAMP',
    title: 'Big Data Analytics Trainee',
    organization: 'NIELIT Kolkata (Govt. of India)',
    type: 'Experience & Training',
    statusPill: '90 HOURS',
    duration: 'FEB 2026',
    desc: 'Completed a 90-hour government-sponsored bootcamp covering distributed Big Data systems (Hadoop, HDFS, Apache Spark, Hive) and Linux storage operations.',
    skills: ['Hadoop', 'HDFS', 'Apache Spark', 'Apache Hive', 'Linux'],
  },
  {
    recordLabel: '13 — HACKATHON & SQL',
    title: 'Environmental Hacks (Bharat Builds) & Oracle SQL',
    organization: 'WeMakeDevs × AWS & Udemy',
    type: 'Certifications',
    statusPill: 'VERIFIED',
    duration: '2024 — 2026',
    desc: 'Engineered cloud-native full-stack solutions during the nationwide Bharat Builds Tour Hackathon (WeMakeDevs & AWS) and completed The Complete Oracle SQL Certification (16.5 hrs).',
    skills: ['AWS Solutions', 'Oracle SQL', 'Schema Normalization', 'Query Optimization'],
  },
];

const Experience = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredItems =
    activeTab === 'All' ? items : items.filter((item) => item.type === activeTab);

  const handleOpenCertModal = (cert) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs font-mono tracking-[0.22em] uppercase text-[#22d3ee] mb-3">
            04 — EXPERIENCE &amp; CREDENTIALS
          </p>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
            MY <span className="text-[#22d3ee]">JOURNEY.</span>
          </h2>
          <p className="text-sm text-gray-400 mt-3 max-w-xl font-light">
            Verified AWS credentials, merged open-source contributions, and hands-on cloud &amp; full-stack engineering training.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab(tab);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                  active
                    ? 'border-[#22d3ee] bg-[#22d3ee]/10 text-[#22d3ee]'
                    : 'border-white/[0.1] bg-[#0a0a0a] text-gray-400 hover:text-white hover:border-white/25'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Timeline + Full-Width Cards */}
      <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-6 before:w-[1px] before:bg-gradient-to-b before:from-[#22d3ee]/70 before:via-white/15 before:to-transparent">
        {filteredItems.map((item) => (
          <div key={item.title} className="relative">
            {/* Timeline Node */}
            <span
              className={`absolute -left-[21px] sm:-left-[33px] top-7 w-3 h-3 rounded-full border-2 ${
                item.featured
                  ? 'bg-[#22d3ee] border-[#22d3ee] glow-dot'
                  : 'bg-[#050505] border-white/30'
              }`}
            />

            {/* Record Card */}
            <div
              className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 ${
                item.featured
                  ? 'bg-[#0a0a0a] border-[#22d3ee]/45 shadow-[0_0_35px_-12px_rgba(34,211,238,0.22)]'
                  : 'bg-[#0a0a0a] border-white/[0.08] hover:border-[#22d3ee]/35'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#22d3ee]">
                      {item.recordLabel}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">•</span>
                    <span className="text-[10px] font-mono tracking-[0.16em] uppercase text-gray-400">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex flex-wrap items-center gap-2.5">
                    <span>{item.title}</span>
                    {item.featured && <ShieldCheck size={18} className="text-[#22d3ee]" />}
                  </h3>
                  <p className="text-xs font-medium text-gray-400 mt-1">{item.organization}</p>
                </div>

                <span
                  className={`self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-[0.15em] uppercase border shrink-0 ${
                    item.featured
                      ? 'bg-[#22d3ee]/10 text-[#22d3ee] border-[#22d3ee]/40'
                      : 'bg-white/[0.03] text-gray-400 border-white/[0.1]'
                  }`}
                >
                  {item.featured && <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />}
                  {item.statusPill}
                </span>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed font-light mb-5">
                {item.desc}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.07]">
                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {item.certificatePdf && (
                    <button
                      onClick={() => handleOpenCertModal(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#22d3ee] hover:bg-cyan-300 text-black text-xs font-mono font-bold uppercase tracking-wider transition-all"
                    >
                      <Eye size={13} />
                      <span>View Certificate</span>
                    </button>
                  )}

                  {item.prUrl && (
                    <a
                      href={item.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#050505] border border-white/[0.14] hover:border-[#22d3ee]/60 text-xs font-mono uppercase tracking-wider text-white transition-all"
                    >
                      <span>View PR</span>
                      <ArrowUpRight size={13} className="text-[#22d3ee]" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Bottom Timeline Cap */}
        <div className="relative pt-2">
          <span className="absolute -left-[21px] sm:-left-[33px] top-3.5 w-3 h-3 rounded-full bg-[#22d3ee]/30 border border-[#22d3ee]" />
          <p className="text-[11px] font-mono tracking-[0.24em] uppercase text-[#22d3ee]">
            CONTINUOUSLY LEARNING &amp; SHIPPING •
          </p>
        </div>
      </div>

      <CertificateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        certificate={selectedCert}
      />
    </div>
  );
};

export default Experience;
