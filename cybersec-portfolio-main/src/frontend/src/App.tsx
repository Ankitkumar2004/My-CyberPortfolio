import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Award,
  BookOpen,
  ChevronRight,
  Cpu,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  Lock,
  Mail,
  Menu,
  Network,
  Shield,
  Star,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Platforms", href: "#platforms" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Training", href: "#training" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const TECH_SKILLS = [
  { name: "C++", level: 85 },
  { name: "Bash / Shell", level: 80 },
  { name: "Linux Administration", level: 88 },
  { name: "Networking (TCP/IP)", level: 82 },
  { name: "Web App Security", level: 78 },
  { name: "Java", level: 70 },
  { name: "Python", level: 65 },
];

const TOOLS = [
  { name: "Nmap", icon: Network, desc: "Network scanner & port mapper" },
  {
    name: "Wireshark",
    icon: Globe,
    desc: "Packet analysis & network forensics",
  },
  {
    name: "Burp Suite",
    icon: Lock,
    desc: "Web application penetration testing",
  },
  { name: "Metasploit", icon: Shield, desc: "Exploitation framework" },
  { name: "Hydra", icon: Cpu, desc: "Password brute-forcing tool" },
  { name: "John the Ripper", icon: Terminal, desc: "Password cracker" },
];

const PLATFORMS = [
  {
    name: "TryHackMe",
    rank: "Hacker",
    stat: "Top 25%",
    statLabel: "Global Ranking",
    rooms: "25+ Rooms Completed",
    badge: "🏆",
    progress: 78,
    url: "https://tryhackme.com",
  },
  {
    name: "Hack The Box",
    rank: "Pro Hacker",
    stat: "20 Machines",
    statLabel: "Owned",
    rooms: "10 Challenges Solved",
    badge: "💀",
    progress: 65,
    url: "https://hackthebox.com",
  },
  {
    name: "LeetCode",
    rank: "Problem Solver",
    stat: "125+",
    statLabel: "Questions Solved",
    rooms: "125+ Questions Solved",
    badge: "🧠",
    progress: 55,
    url: "https://leetcode.com",
  },
];

const PROJECTS = [
  {
    title: "Phishing Awareness Simulation",
    description:
      "Demonstrates how phishing attacks work in a safe and controlled environment. Includes a simulated login page that captures user input to illustrate how easily sensitive information can be stolen.",
    tags: ["Phishing", "Security", "Awareness", "HTML"],
    icon: Lock,
    stars: 0,
    url: "https://github.com/Ankitkumar2004/Phishing-Awareness-Simulation-",
  },
  {
    title: "Advanced Disk Scheduling Simulator",
    description:
      "Visualizes disk scheduling algorithms — FCFS, SSTF, SCAN, and C-SCAN — with custom disk access request input. Displays seek time minimization animations and performance metrics including average seek time and system throughput.",
    tags: ["OS", "Algorithms", "Simulation", "Python"],
    icon: Cpu,
    stars: 0,
    url: "https://github.com/Ankitkumar2004/-Advanced-Disk-Scheduling-Simulator",
  },
  {
    title: "Bank Management System",
    description:
      "A simple Bank Management System designed to manage basic banking operations. Allows users to create accounts, deposit and withdraw money, and check account details. Helps in understanding how banking processes work and improves programming and problem-solving skills by handling real-world scenarios.",
    tags: ["C++", "Banking", "OOP", "Data Structures"],
    icon: Terminal,
    stars: 0,
    url: "https://github.com/Ankitkumar2004/bank-management-system-",
  },
];

const CERTIFICATIONS = [
  {
    title: "Social Network",
    issuer: "NPTEL - IIT MADRAS",
    year: "2025",
    description:
      "Completed the Social Network course covering graph theory, network analysis, and social media security concepts.",
    image: null,
    certLink: "/assets/uploads/image-1.png",
  },
  {
    title: "Computer Communications Specialization",
    issuer: "Coursera",
    year: "2024",
    description:
      "Completed the Computer Communications Specialization covering network protocols, data communications, and modern networking fundamentals.",
    image: null,
    certLink:
      "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~RWIA5EZZOET8/CERTIFICATE_LANDING_PAGE~RWIA5EZZOET8.jpeg",
  },
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Coursera",
    year: "2024",
    description:
      "Completed The Bits and Bytes of Computer Networking course covering networking fundamentals, TCP/IP, DNS, and practical networking concepts.",
    image: null,
    certLink:
      "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~C4T8MDRGR984/CERTIFICATE_LANDING_PAGE~C4T8MDRGR984.jpeg",
  },
  {
    title: "Cyber Job Simulation",
    issuer: "Deloitte Australia",
    year: "2025",
    description:
      "Completed Deloitte Australia's Cyber Job Simulation, gaining hands-on exposure to real-world cybersecurity tasks including threat analysis and security advisory workflows.",
    image: null,
    certLink:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_KmSCazeNkDFd5ocvJ_1751090842359_completion_certificate.pdf",
  },
];

const TRAININGS = [
  {
    title: "C++ Programming (OOPs & Data Structures)",
    org: "CSE Pathshala",
    period: "Summer Term 2025",
    description:
      "Completed Summer Term Training in C++ Programming (OOPs & Data Structures) at CSE Pathshala.",
    highlights: [
      "Hands-on experience with object-oriented programming",
      "Memory management techniques and best practices",
      "Core data structure implementation",
    ],
    tags: ["C++", "OOPs", "Data Structures", "Memory Management"],
    certLink:
      "https://media.licdn.com/dms/image/v2/D4E22AQEgYD8lIDlHJA/feedshare-shrink_2048_1536/B4EZh1lkojGYAs-/0/1754319443351?e=1775692800&v=beta&t=FRl14lp5tenwsdsRhYSZVOjTGCb8x2Bnzn61GWQxASY",
  },
];

const ACHIEVEMENTS = [
  {
    title: "Hackverse 2024 — Second Round Qualifier",
    event: "Hackverse 2024",
    type: "Hackathon",
    description:
      'Qualified for the second round of the "Hackverse 2024" 24-hour Hackathon, competing against participants nationwide in a high-intensity coding and problem-solving challenge.',
    tags: ["Hackathon", "24-hour", "2024"],
    icon: Trophy,
    link: "https://media.licdn.com/dms/image/v2/D4E22AQHUzGVtl3WwJA/feedshare-shrink_800/feedshare-shrink_800/0/1722069572652?e=1775692800&v=beta&t=Hc1pYLm_tlpgxllEPiV5VhShbQLkcqgwwGurfIk9ir0",
  },
];

// ─── Matrix Rain Canvas ───────────────────────────────────────────────────────

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fontSize = 14;
    const cols = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(cols).fill(1);
    const chars =
      "01アイウエオカキクケコサシスセソタチツテトナニヌネノ$#@%&".split("");

    const draw = () => {
      ctx.fillStyle = "rgba(6,8,6,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00ff41";
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 35);
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="matrix-canvas" />;
}

// ─── Section Wrapper ─────────────────────────────────────────────────────────

function Section({
  id,
  children,
  className = "",
}: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative z-10 py-20 px-4 ${className}`}>
      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
}

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <p className="font-mono text-sm text-cyber-green mb-2 tracking-widest uppercase">
        [ {label} ]
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-white">
        {title}
        <span className="text-cyber-green">.</span>
      </h2>
      <div className="mt-4 section-divider" />
    </motion.div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { threshold: 0.3 },
    );

    for (const { href } of NAV_LINKS) {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-cyber-dark text-white relative">
      <MatrixRain />

      {/* ── Navigation ── */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-cyber-border bg-cyber-dark/90 backdrop-blur-sm">
        <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <a
            href="#about"
            className="font-mono text-cyber-green font-bold text-sm tracking-wider glow-green flicker"
            data-ocid="nav.link"
          >
            &gt;_ root@portfolio:~$
          </a>
          <ul className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  data-ocid="nav.link"
                  className={`font-mono text-xs tracking-wider uppercase transition-colors hover:text-cyber-green ${
                    activeSection === href.slice(1)
                      ? "text-cyber-green"
                      : "text-muted-foreground"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="md:hidden text-cyber-green"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-cyber-border bg-cyber-dark/95 px-4 pb-4"
            >
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 font-mono text-sm text-muted-foreground hover:text-cyber-green transition-colors"
                  data-ocid="nav.link"
                >
                  &gt; {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ── Hero / About ── */}
        <section
          id="about"
          className="relative z-10 min-h-screen flex items-center pt-14 cyber-grid hero-gradient"
        >
          <div className="max-w-5xl mx-auto px-4 py-20 w-full">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative flex-shrink-0"
              >
                <div className="w-44 h-44 rounded-sm border-2 border-cyber-green/60 glow-border overflow-hidden animate-pulse-green">
                  <img
                    src="/assets/uploads/Gemini_Generated_Image_2gnbh92gnbh92gnb-1.png"
                    alt="Profile avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-cyber-green rounded-full animate-pulse" />
                <div className="absolute -top-1 -left-1 w-3 h-3 border border-cyber-green/80" />
                <div className="absolute -top-1 -right-1 w-3 h-3 border border-cyber-green/80" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex-1"
              >
                <p className="font-mono text-cyber-green-dim text-sm mb-2 tracking-widest">
                  INITIALIZING PROFILE...
                </p>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 glow-green terminal-cursor">
                  Ankit Kumar
                </h1>
                <p className="font-mono text-cyber-green text-lg md:text-xl mb-4">
                  &gt; Cybersecurity Researcher &amp; Penetration Tester
                </p>
                <p className="text-muted-foreground leading-relaxed max-w-xl mb-6">
                  Passionate Cyber Security learner with a strong interest in
                  ethical hacking and protecting digital systems. I enjoy
                  understanding how systems work and identifying vulnerabilities
                  to make them more secure. I am continuously improving my
                  skills by practicing on real-world labs and learning new tools
                  and techniques in cyber security.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "Ethical Hacking",
                    "Bug Bounty",
                    "CTF Player",
                    "Red Team",
                  ].map((tag) => (
                    <Badge
                      key={tag}
                      className="font-mono text-xs border-cyber-green/40 text-cyber-green bg-cyber-green/10"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-3 flex-wrap">
                  <a
                    href="#contact"
                    data-ocid="hero.primary_button"
                    className="inline-flex items-center justify-center font-mono font-bold px-4 py-2 bg-cyber-green text-cyber-dark hover:bg-cyber-green/90 transition-colors rounded-sm text-sm"
                  >
                    ESTABLISH CONTACT
                  </a>
                  <a
                    href="#projects"
                    data-ocid="hero.secondary_button"
                    className="inline-flex items-center justify-center font-mono px-4 py-2 border border-cyber-green/50 text-cyber-green hover:bg-cyber-green/10 transition-colors rounded-sm text-sm"
                  >
                    VIEW PROJECTS
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Skills ── */}
        <Section id="skills" className="section-alt">
          <SectionHeader label="01" title="SkillSets" />
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-cyber-card border border-cyber-border rounded-sm p-6 glow-border"
            >
              <h3 className="font-mono text-cyber-green text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
                <Terminal size={14} /> Technical Skills
              </h3>
              <div className="space-y-4">
                {TECH_SKILLS.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono text-sm text-white">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-cyber-green-dim">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-cyber-dark rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.08 + 0.2 }}
                        className="h-full bg-cyber-green rounded-full"
                        style={{
                          boxShadow: "0 0 6px oklch(0.82 0.28 145 / 0.7)",
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-cyber-card border border-cyber-border rounded-sm p-6 glow-border"
            >
              <h3 className="font-mono text-cyber-green text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
                <Cpu size={14} /> Tools &amp; Frameworks
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {TOOLS.map((tool, i) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="bg-cyber-dark border border-cyber-border p-3 rounded-sm glow-border-hover cursor-default transition-all"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <tool.icon size={14} className="text-cyber-green" />
                      <span className="font-mono text-sm font-bold text-white">
                        {tool.name}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-snug">
                      {tool.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </Section>

        {/* ── Platforms ── */}
        <Section id="platforms" className="section-base">
          <SectionHeader label="02" title="Platforms Practiced On" />
          <div className="grid md:grid-cols-3 gap-6">
            {PLATFORMS.map((p, i) => (
              <motion.a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-cyber-card border border-cyber-border rounded-sm p-6 glow-border glow-border-hover transition-all block"
                data-ocid={`platforms.card.${i + 1}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{p.badge}</span>
                  <ExternalLink size={14} className="text-muted-foreground" />
                </div>
                <h3 className="font-bold text-white mb-1">{p.name}</h3>
                <p className="font-mono text-xs text-cyber-green mb-3">
                  {p.rank}
                </p>
                <div className="space-y-1 mb-4">
                  <div className="flex justify-between">
                    <span className="text-xs text-muted-foreground">
                      {p.statLabel}
                    </span>
                    <span className="font-mono text-xs font-bold text-cyber-green">
                      {p.stat}
                    </span>
                  </div>
                  <Progress value={p.progress} className="h-1 cyber-progress" />
                </div>
                <p className="text-xs text-muted-foreground font-mono">
                  {p.rooms}
                </p>
              </motion.a>
            ))}
          </div>
        </Section>

        {/* ── Projects ── */}
        <Section id="projects" className="section-alt">
          <SectionHeader label="03" title="Projects" />
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
            {PROJECTS.map((proj, i) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cyber-card border border-cyber-border rounded-sm p-6 glow-border glow-border-hover transition-all flex flex-col"
                data-ocid={`projects.item.${i + 1}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-cyber-green/10 border border-cyber-green/30 rounded-sm">
                    <proj.icon size={16} className="text-cyber-green" />
                  </div>
                  <h3 className="font-bold text-white text-sm leading-tight flex-1">
                    {proj.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {proj.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="font-mono text-xs bg-cyber-green/10 border-cyber-green/30 text-cyber-green-dim"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">
                    {proj.stars > 0 ? `⭐ ${proj.stars}` : "GitHub"}
                  </span>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="font-mono text-xs border-cyber-green/40 text-cyber-green hover:bg-cyber-green/10 h-7"
                    data-ocid={`projects.link.${i + 1}`}
                  >
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={12} className="mr-1" /> View Code
                    </a>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ── Certifications ── */}
        <Section id="certifications" className="section-base">
          <SectionHeader label="04" title="Certifications" />
          <div className="grid md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cyber-card border border-cyber-border rounded-sm p-6 glow-border glow-border-hover transition-all flex flex-col gap-3"
                data-ocid={`certifications.item.${i + 1}`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyber-green/10 border border-cyber-green/30 rounded-sm">
                    <Award size={16} className="text-cyber-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs text-cyber-green">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="ml-auto font-mono text-xs text-muted-foreground">
                    {cert.year}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cert.description}
                </p>
                {cert.certLink && (
                  <a
                    href={cert.certLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-cyber-green border border-cyber-green/40 hover:bg-cyber-green/10 transition-colors px-3 py-1.5 rounded-sm w-fit"
                    data-ocid={`certifications.link.${i + 1}`}
                  >
                    <ExternalLink size={12} />
                    View Certificate
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ── Training ── */}
        <Section id="training" className="section-alt">
          <SectionHeader label="05" title="Training" />
          <div className="grid md:grid-cols-2 gap-6">
            {TRAININGS.map((training, i) => (
              <motion.div
                key={training.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cyber-card border border-cyber-border rounded-sm p-6 glow-border glow-border-hover transition-all flex flex-col gap-4"
                data-ocid={`training.item.${i + 1}`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-cyber-green/10 border border-cyber-green/30 rounded-sm flex-shrink-0 mt-0.5">
                    <BookOpen size={16} className="text-cyber-green" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white text-sm leading-snug">
                      {training.title}
                    </h3>
                    <p className="font-mono text-xs text-cyber-green mt-0.5">
                      {training.org}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground mt-0.5">
                      {training.period}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {training.description}
                </p>
                <ul className="space-y-1.5">
                  {training.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <ChevronRight
                        size={14}
                        className="text-cyber-green flex-shrink-0 mt-0.5"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1 pt-1">
                  {training.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="font-mono text-xs bg-cyber-green/10 border-cyber-green/30 text-cyber-green-dim"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                {training.certLink && (
                  <a
                    href={training.certLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-cyber-green border border-cyber-green/40 hover:bg-cyber-green/10 transition-colors px-3 py-1.5 rounded-sm w-fit"
                    data-ocid={`training.cert.${i + 1}`}
                  >
                    <ExternalLink size={12} />
                    View Certificate
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ── Achievements ── */}
        <Section id="achievements" className="section-base">
          <SectionHeader label="06" title="Achievements" />
          <div className="grid md:grid-cols-2 gap-6">
            {ACHIEVEMENTS.map((achievement, i) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cyber-card border border-cyber-border rounded-sm p-6 glow-border glow-border-hover transition-all flex flex-col gap-4"
                data-ocid={`achievements.item.${i + 1}`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-cyber-green/10 border border-cyber-green/30 rounded-sm flex-shrink-0 mt-0.5">
                    <achievement.icon size={16} className="text-cyber-green" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white text-sm leading-snug">
                      {achievement.title}
                    </h3>
                    <p className="font-mono text-xs text-cyber-green mt-0.5">
                      {achievement.event}
                    </p>
                  </div>
                  <Badge className="font-mono text-xs bg-cyber-green/10 border-cyber-green/30 text-cyber-green flex-shrink-0">
                    <Star size={10} className="mr-1" />
                    {achievement.type}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {achievement.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="font-mono text-xs bg-cyber-green/10 border-cyber-green/30 text-cyber-green-dim"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                {achievement.link && (
                  <a
                    href={achievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-cyber-green border border-cyber-green/40 hover:bg-cyber-green/10 transition-colors px-3 py-1.5 rounded-sm w-fit"
                    data-ocid={`achievements.link.${i + 1}`}
                  >
                    <ExternalLink size={12} />
                    View Proof
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ── Contact ── */}
        <Section id="contact" className="section-alt">
          <SectionHeader label="07" title="Establish Contact" />
          <div className="max-w-2xl">
            <p className="font-mono text-muted-foreground mb-8 text-sm">
              &gt; Available for freelance engagements, bug bounty
              collaboration, and full-time security roles.
              <span className="terminal-cursor" />
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  href: "https://linkedin.com/in/ankitkumar2027/",
                  icon: Linkedin,
                  label: "LinkedIn",
                  handle: "/in/ankitkumar2027",
                  ocid: "contact.linkedin.link",
                },
                {
                  href: "https://github.com/Ankitkumar2004",
                  icon: Github,
                  label: "GitHub",
                  handle: "@Ankitkumar2004",
                  ocid: "contact.github.link",
                },
                {
                  href: "mailto:Singhankitkumar560@gmail.com",
                  icon: Mail,
                  label: "Email",
                  handle: "Singhankitkumar560@gmail.com",
                  ocid: "contact.email.link",
                },
                {
                  href: "/assets/uploads/cv12319904-019d1bdb-6b6b-711c-813a-9739baa26647-1.pdf",
                  icon: FileText,
                  label: "Curriculum Vitae",
                  handle: "View / Download CV",
                  ocid: "contact.cv.link",
                },
              ].map(({ href, icon: Icon, label, handle, ocid }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center gap-3 bg-cyber-card border border-cyber-border rounded-sm p-6 glow-border-hover transition-all group"
                  data-ocid={ocid}
                >
                  <div className="p-3 bg-cyber-green/10 border border-cyber-green/30 rounded-sm group-hover:bg-cyber-green/20 transition-colors">
                    <Icon size={24} className="text-cyber-green" />
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-white text-sm">{label}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {handle}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}
