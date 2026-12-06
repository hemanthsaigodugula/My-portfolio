import { FormEvent, MouseEvent, useEffect, useMemo, useRef, useState } from "react";

const links = [
  ["HOME", "home"],
  ["ABOUT", "about"],
  ["SKILLS", "skills"],
  ["PROJECTS", "projects"],
  ["CERTIFICATIONS", "certifications"],
  ["ACHIEVEMENTS", "achievements"],
  ["CONTACT", "contact"],
];

const socials = {
  github: "https://github.com/hemanthsaigodugula",
  linkedin: "https://www.linkedin.com/in/hemanth-sai-godugula-9329aa335/",
  x: "https://x.com/HemanthG37176",
  kaggle: "https://www.kaggle.com/hemanthsaigodugula",
  tryhackme: "https://tryhackme.com/p/mrhemanthsai1438",
  credly: "https://www.credly.com/users/hemanth-sai-godugula.388e629b",
};
const email = "godugulahemanthsai@gmail.com";
const resumeUrl = "https://drive.google.com/file/d/11rhCInGPhHE5VvPsl8PXjoQWXM0kaUG3/view?usp=sharing";

const skillGroups = {
  OFFENSIVE: ["Ethical Hacking", "Penetration Testing", "Vulnerability Assessment", "Network Scanning", "Web Application Security", "Red Team Fundamentals"],
  DEFENSIVE: ["SOC Operations", "Security Monitoring", "Threat Detection", "SIEM", "Incident Response", "Blue Team Fundamentals"],
  FORENSICS: ["Digital Forensics", "Evidence Analysis", "Disk Forensics", "Network Forensics", "Malware Analysis Fundamentals"],
  TOOLS: ["Kali Linux", "Nmap", "Burp Suite", "Wireshark", "Metasploit", "John the Ripper", "Hydra", "SQLmap", "OWASP ZAP", "Wazuh", "Splunk", "Autopsy", "FTK Imager", "Ghidra"],
  PROGRAMMING: ["Python", "Git", "GitHub"],
};

const projects = [
  {
    n: "01",
    title: "AI-POWERED AUTONOMOUS SOC",
    tag: "SECURITY OPERATIONS",
    text: "An AI-driven Security Operations Center concept designed to monitor security events, identify suspicious activity, correlate alerts, prioritize threats and support incident response.",
    stack: ["Python", "AI/ML", "FastAPI", "Wazuh", "Splunk", "ELK", "Docker"],
    features: ["Event monitoring", "Alert correlation", "Threat prioritization", "Incident response support"],
    tone: "green",
  },
  {
    n: "02",
    title: "SHELLGPT — VARIOUS TECHNIQUES",
    tag: "SECURITY AUTOMATION",
    text: "A cybersecurity-oriented project exploring command-line techniques and AI-assisted security workflows.",
    stack: ["Command line", "AI workflows", "Security research"],
    features: ["Command-line techniques", "AI-assisted workflows", "Security-focused exploration"],
    tone: "violet",
  },
];

const certificates = [
  {
    code: "SG / 01",
    name: "Safeguard Red Team: Defensive Adversary Emulation Certificate",
    issuer: "Safeguard",
    recipient: "Hemanth Sai Godugula",
    issued: "November 2, 2026",
    expires: "November 2, 2027",
    id: "SG-CERT-01M6E62PHE8WKQ0D1WB9GV9A80",
    url: "https://drive.google.com/open?id=1C123DMmMKAbx6JPEWFVBRZ0EY-SaHt8k",
  },
  {
    code: "CISCO / 02",
    name: "Ethical Hacker",
    issuer: "Networking Academy · Cisco Networking Academy",
    recipient: "Hemanth Sai Godugula",
    url: "https://drive.google.com/open?id=1KBLIu9jR1Z8_-kQZAToigXPQ-X2b56gi",
  },
];

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /><path d="M19 6v12" opacity=".3" /></>,
    shield: <><path d="M12 3l7 3v5c0 4.6-2.9 8.1-7 10-4.1-1.9-7-5.4-7-10V6l7-3z" /><path d="M9 12l2 2 4-5" /></>,
    scan: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>,
    code: <><path d="M8 9l-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" /></>,
    external: <><path d="M14 5h5v5M19 5l-8 8" /><path d="M17 13v5H6V7h5" /></>,
    terminal: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 9l3 3-3 3M12 15h5" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    copy: <><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M16 8V5H5v11h3" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>;
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-title reveal">
    <div className="eyebrow"><span />{eyebrow}</div>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function Loader({ done }: { done: () => void }) {
  const messages = ["INITIALIZING SYSTEM...", "LOADING CYBERSECURITY PROFILE...", "ESTABLISHING SECURE CONNECTION...", "VERIFYING IDENTITY...", "LOADING PROJECT DATABASE...", "ACCESS GRANTED."];
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => {
      if (s >= messages.length - 1) {
        clearInterval(id);
        setTimeout(done, 550);
        return s;
      }
      return s + 1;
    }), 360);
    return () => clearInterval(id);
  }, [done, messages.length]);
  return <div className="loader">
    <div className="loader-grid" />
    <div className="loader-core"><div className="loader-mark"><Icon name="shield" size={34} /></div>
      <div className="loader-label">HS // SECURE BOOT PROTOCOL</div>
      <div className="loader-messages">{messages.map((m, i) => <div className={i <= step ? "visible" : ""} key={m}><span>{i < step ? "✓" : i === step ? "›" : "·"}</span>{m}</div>)}</div>
      <div className="progress"><i style={{ width: `${((step + 1) / messages.length) * 100}%` }} /></div>
      <div className="loader-meta"><span>SECURE CHANNEL</span><b>{Math.round(((step + 1) / messages.length) * 100)}%</b><span>AES-256</span></div>
    </div>
  </div>;
}

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.innerWidth < 800) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - .5) * 5}deg`);
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 7}deg`);
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const leave = () => { if (ref.current) { ref.current.style.setProperty("--rx", "0deg"); ref.current.style.setProperty("--ry", "0deg"); } };
  return <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`tilt ${className}`}>{children}</div>;
}

function NetworkVisual() {
  const nodes = [[8,48],[21,22],[27,72],[43,40],[57,68],[64,21],[78,44],[91,25],[88,76],[51,12]];
  const edges = [[0,1],[0,2],[0,3],[1,3],[1,9],[2,3],[2,4],[3,4],[3,5],[3,6],[4,6],[4,8],[5,6],[5,7],[5,9],[6,7],[6,8],[7,8]];
  return <div className="network-map">
    <div className="radar" />
    <svg viewBox="0 0 100 90" preserveAspectRatio="none">
      {edges.map(([a,b],i)=><line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className={`edge e${i%4}`} />)}
      {nodes.map(([x,y],i)=><g key={i} className="node" style={{ animationDelay: `${i*.18}s` }}><circle cx={x} cy={y} r={i===3?2.2:1.4}/><circle cx={x} cy={y} r={i===3?4:2.8} className="pulse"/></g>)}
    </svg>
    <div className="network-readout top">NETWORK TOPOLOGY // VISUAL MODEL</div>
    <div className="network-readout bottom"><i /> TRAFFIC SIMULATION ACTIVE <span>10 NODES</span></div>
  </div>;
}

function MatrixRain() {
  const streams = [
    "01001011 01100101 01111001", "ACCESS GRANTED 0x7F 10110", "NMAP -sV 01001110", "00110101 ROOT 11001010",
    "AES256 10110100 SECURE", "THREAT 0010 DETECTED", "01010011 01001111 01000011", "PACKET 0x4A 01110101",
    "HASH 10101100 SHA256", "PORT 443 01001001", "BLUE TEAM 01100101", "FIREWALL 11010010",
    "SIEM 00110110 LOG", "ZERO TRUST 01010101",
  ];
  return <div className="matrix-rain" aria-hidden>{streams.map((stream, i) =>
    <span key={i} style={{ "--x": `${i * 7.5}%`, "--delay": `${-(i % 7) * 1.4}s`, "--speed": `${10 + (i % 5) * 2}s` } as React.CSSProperties}>{stream.repeat(6)}</span>
  )}</div>;
}

function Terminal() {
  const [lines, setLines] = useState<{q?: string,a: React.ReactNode}[]>([{a: "Welcome to my cybersecurity portfolio terminal. Type ‘help’ to begin."}]);
  const [value, setValue] = useState("");
  const output: Record<string, React.ReactNode> = {
    help: <>Available commands: <b>about · skills · projects · certificates · github · linkedin · contact · clear</b></>,
    about: "Hemanth Sai Godugula — Cybersecurity enthusiast and B.Tech Computer Science student focused on offensive and defensive security.",
    skills: "Offensive Security // Defensive Security // Digital Forensics // Security Tools // Python",
    projects: "01 AI-Powered Autonomous SOC  |  02 ShellGPT — Various Techniques",
    certificates: "Safeguard Red Team: Defensive Adversary Emulation Certificate // Cisco Networking Academy: Ethical Hacker",
    github: <a href={socials.github} target="_blank" rel="noreferrer">Open github.com/hemanthsaigodugula ↗</a>,
    linkedin: <a href={socials.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>,
    contact: "Open to cybersecurity opportunities, projects and professional collaboration.",
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const cmd = value.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") setLines([]);
    else setLines((l) => [...l, {q: cmd, a: output[cmd] || `Command not found: ${cmd}. Type ‘help’ for available commands.`}]);
    setValue("");
  };
  return <div className="terminal-window reveal">
    <div className="terminal-bar"><div><i/><i/><i/></div><span>hemanth@cyberspace:~</span><b>SECURE SHELL</b></div>
    <div className="terminal-body" onClick={() => document.getElementById("terminal-input")?.focus()}>
      {lines.map((line,i)=><div className="terminal-line" key={i}>{line.q && <div><span>hemanth@cyberspace:~$</span> {line.q}</div>}<p>{line.a}</p></div>)}
      <form onSubmit={submit}><label htmlFor="terminal-input">hemanth@cyberspace:~$</label><input id="terminal-input" autoComplete="off" value={value} onChange={e=>setValue(e.target.value)} aria-label="Terminal command" /><i /></form>
    </div>
  </div>;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState(false);
  const [skill, setSkill] = useState("ALL");
  const [modal, setModal] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState("home");
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        if (entry.target.id) setActive(entry.target.id);
      }
    }), { threshold: .15 });
    document.querySelectorAll(".reveal, section[id]").forEach(el => observer.observe(el));
    const move = (e: globalThis.MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
      if (cursor.current) cursor.current.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
    };
    window.addEventListener("mousemove", move);
    return () => { observer.disconnect(); window.removeEventListener("mousemove", move); };
  }, [loading]);

  const filteredSkills = useMemo(() => skill === "ALL" ? Object.entries(skillGroups) : [[skill, skillGroups[skill as keyof typeof skillGroups]]], [skill]);
  const copyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true); setTimeout(() => setCopied(false), 1500);
  };

  if (loading) return <Loader done={() => setLoading(false)} />;
  return <main>
    <div className="cursor" ref={cursor}><i/><i/></div>
    <div className="ambient"><div className="grid"/><MatrixRain/><div className="noise"/></div>
    <nav className="nav">
      <a href="#home" className="brand" aria-label="Hemanth Sai — Home"><b>HS</b><em>HEMANTH SAI</em></a>
      <div className={`nav-links ${menu ? "open" : ""}`}>{links.map(([label,id])=><a className={active===id?"active":""} href={`#${id}`} key={id} onClick={()=>setMenu(false)}>{label}</a>)}</div>
      <a className="nav-resume" href={resumeUrl} target="_blank" rel="noreferrer">RESUME <Icon name="external" size={14}/></a>
      <div className="availability"><i/>AVAILABLE FOR OPPORTUNITIES</div>
      <button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu"><Icon name={menu?"close":"menu"} /></button>
    </nav>

    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="status-line reveal"><span>IDENTITY VERIFIED</span><i/> CYBERSECURITY PROFESSIONAL // INDIA</div>
        <h1 className="reveal"><small>HEMANTH SAI GODUGULA</small>SECURING THE<br/><em>DIGITAL FRONTIER.</em></h1>
        <div className="role reveal">CYBERSECURITY ANALYST <span>/</span> SOC ANALYST</div>
        <p className="hero-text reveal">Exploring threats. Building defenses. Developing intelligent security solutions.</p>
        <p className="hero-sub reveal">Passionate about cybersecurity, ethical hacking, penetration testing, defensive security, SOC operations and digital forensics.</p>
        <div className="hero-actions reveal"><a href="#projects" className="button primary">EXPLORE MY WORK <Icon name="arrow"/></a><a href={resumeUrl} target="_blank" rel="noreferrer" className="button">VIEW RESUME <Icon name="external"/></a><a href="#contact" className="button">CONNECT WITH ME</a></div>
        <div className="hero-coordinates reveal"><span>16.5062° N</span><span>80.6480° E</span><span>UTC +05:30</span></div>
      </div>
      <div className="hero-visual reveal">
        <div className="hud-shell">
          <div className="orbit o1"/><div className="orbit o2"/><div className="scan-line"/>
          <div className="portrait">
            <img src="/hemanth-sai-profile.png" alt="Hemanth Sai Godugula" />
            <div className="portrait-grid"/>
          </div>
          <div className="hud-tag t1"><span>SUBJECT</span><b>HSG_01</b></div>
          <div className="hud-tag t2"><span>STATUS</span><b>AUTHENTICATED</b></div>
          <div className="hud-tag t3"><span>FOCUS</span><b>CYBERSECURITY</b></div>
          <div className="corner c1"/><div className="corner c2"/><div className="corner c3"/><div className="corner c4"/>
        </div>
        <div className="floating-panel fp1"><Icon name="shield"/><span>DEFENSE LAYER</span><b>ACTIVE</b></div>
        <div className="floating-panel fp2"><Icon name="scan"/><span>THREAT RESEARCH</span><b>ONLINE</b></div>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO DECRYPT</span><i/></a>
    </section>

    <section id="about" className="section about">
      <SectionTitle eyebrow="01 // IDENTITY" title="BEHIND THE TERMINAL" />
      <div className="about-grid">
        <TiltCard className="profile-card reveal">
          <div className="card-top"><span>OPERATOR PROFILE</span><b>HSG / 2027</b></div>
          <div className="avatar-mini">HS<span/></div>
          <h3>Hemanth Sai<br/>Godugula</h3>
          <p>Cybersecurity Analyst <span>|</span> SOC Analyst</p>
          <dl><div><dt>LOCATION</dt><dd>Vijayawada, Andhra Pradesh, India</dd></div><div><dt>EDUCATION</dt><dd>B.Tech Computer Science</dd></div><div><dt>INSTITUTE</dt><dd>Amrita Sai Institute of Science and Technology</dd></div><div><dt>PERIOD</dt><dd>2023—2027</dd></div></dl>
          <div className="verified"><Icon name="shield"/> IDENTITY FILE VERIFIED</div>
        </TiltCard>
        <div className="about-content reveal">
          <span className="index">PROFILE_INTRO.TXT</span>
          <h3>I explore how systems fail—<br/><em>then build stronger defenses.</em></h3>
          <p>I am a cybersecurity enthusiast focused on understanding digital threats and developing practical security solutions. I am interested in both offensive and defensive security, including penetration testing, vulnerability assessment, SOC operations and digital forensics.</p>
          <p>I continuously explore cybersecurity tools, technologies and real-world security challenges while developing hands-on projects.</p>
          <div className="timeline">
            <div><i/><span>2023</span><b>Computer Science Journey</b><p>Started B.Tech at Amrita Sai Institute of Science and Technology.</p></div>
            <div><i/><span>NOW</span><b>Cybersecurity Focus</b><p>Building practical projects across SOC operations, security workflows and digital forensics.</p></div>
            <div><i/><span>2027</span><b>Expected Graduation</b><p>B.Tech Computer Science.</p></div>
          </div>
        </div>
      </div>
    </section>

    <section id="skills" className="section skills-section">
      <SectionTitle eyebrow="02 // CAPABILITIES" title="SECURITY ARSENAL" text="A technical map of disciplines and tools I actively explore. No arbitrary proficiency scores—only practical areas of focus." />
      <div className="skill-tabs reveal">{["ALL",...Object.keys(skillGroups)].map(t=><button onClick={()=>setSkill(t)} className={skill===t?"active":""} key={t}>{t==="FORENSICS"?"DIGITAL FORENSICS":t}</button>)}</div>
      <div className="skill-grid">{filteredSkills.map(([group,items])=><div className="skill-card reveal in-view" key={group as string}><div className="skill-head"><Icon name={group==="PROGRAMMING"?"code":group==="TOOLS"?"terminal":"shield"}/><span>{group as string}</span><b>{String((items as string[]).length).padStart(2,"0")}</b></div><div className="skill-list">{(items as string[]).map((s,i)=><div key={s} style={{"--i":i} as React.CSSProperties}><i/>{s}<span>↗</span></div>)}</div></div>)}</div>
    </section>

    <section id="projects" className="section projects-section">
      <SectionTitle eyebrow="03 // CASE FILES" title="FEATURED OPERATIONS" text="Selected cybersecurity concepts and practical explorations engineered around modern defensive workflows." />
      <div className="projects">{projects.map((p,i)=><TiltCard className={`project-card ${p.tone} reveal`} key={p.n}>
        <div className="project-visual"><div className="visual-grid"/><div className="project-number">{p.n}</div><div className="project-diagram"><div className="core"><Icon name={i===1?"terminal":"shield"} size={28}/></div>{[0,1,2,3].map(x=><i key={x} className={`sat s${x}`}/>)}</div><span>CASE FILE // {p.n}</span></div>
        <div className="project-body"><div className="project-label">{p.tag}</div><h3>{p.title}</h3><p>{p.text}</p><div className="feature-row">{p.features.map(f=><span key={f}><i/>{f}</span>)}</div><div className="tech">{p.stack.map(s=><b key={s}>{s}</b>)}</div><div className="project-actions"><button onClick={()=>setModal(i)}>PROJECT DETAILS <Icon name="arrow"/></button><span className="github-unavailable">GITHUB LINK // NOT PROVIDED</span></div></div>
      </TiltCard>)}</div>
    </section>

    <section className="network-section section">
      <div className="network-copy reveal"><div className="eyebrow"><span/>04 // VISUAL SYSTEM</div><h2>NETWORK<br/><em>INTELLIGENCE</em></h2><p>A conceptual visualization of connected systems, simulated data movement and security monitoring. This display is illustrative—not live operational telemetry.</p><div className="legend"><span><i/>SECURE NODE</span><span><i/>DATA PATH</span><span><i/>SCAN RADIUS</span></div></div>
      <NetworkVisual />
    </section>

    <section id="certifications" className="section cert-section">
      <SectionTitle eyebrow="05 // VERIFIED LEARNING" title="CYBERSECURITY CERTIFICATION VAULT" text="Professional learning records presented exactly as issued, with direct access to original certificate documents." />
      <div className="cert-grid">{certificates.map((c,i)=><TiltCard className="cert-card reveal" key={c.name}>
        <div className="cert-preview"><div className="cert-shield"><Icon name="shield" size={34}/></div><span>{c.code}</span><h4>CERTIFICATE<br/>OF ACHIEVEMENT</h4><div className="cert-lines"/><b>{c.recipient}</b><small>ORIGINAL DOCUMENT PREVIEW</small></div>
        <div className="cert-info"><div className="cert-number">CERTIFICATE // {String(i+1).padStart(2,"0")}</div><h3>{c.name}</h3><dl><div><dt>ISSUER</dt><dd>{c.issuer}</dd></div><div><dt>RECIPIENT</dt><dd>{c.recipient}</dd></div>{c.issued&&<div><dt>ISSUED</dt><dd>{c.issued}</dd></div>}{c.expires&&<div><dt>EXPIRES</dt><dd>{c.expires}</dd></div>}{c.id&&<div><dt>CERTIFICATE ID</dt><dd className="mono">{c.id}</dd></div>}</dl><a href={c.url} target="_blank" rel="noreferrer" className="button primary">VIEW CERTIFICATE <Icon name="external"/></a></div>
      </TiltCard>)}</div>
    </section>

    <section id="achievements" className="section footprint">
      <SectionTitle eyebrow="06 // OPEN NETWORK" title="MY DIGITAL FOOTPRINT" text="A collection of my professional profiles, technical learning and cybersecurity achievements." />
      <div className="platform-grid">
        {[
          ["GH","GITHUB","Code, repositories and development activity.",socials.github,["Repositories","Pinned projects","Languages","Activity"]],
          ["in","LINKEDIN","Professional profile and career network.",socials.linkedin,["Professional profile","Career information","Connect"]],
          ["𝕏","X / TWITTER","Updates, ideas and public conversations.",socials.x,["Profile","Posts","Network"]],
          ["K","KAGGLE","Data science learning and participation.",socials.kaggle,["Notebooks","Datasets","Competitions","Achievements"]],
          ["THM","TRYHACKME","Hands-on cybersecurity learning profile.",socials.tryhackme,["Profile","Badges","Rooms","Learning progress"]],
          ["C","CREDLY","Digital credentials and issuing organizations.",socials.credly,["Digital badges","Credential issuers","Issue dates","Verification links"]],
        ].map(([icon,name,desc,url,tags],i)=><a href={url as string} target="_blank" rel="noreferrer" className={`platform p${i} reveal`} key={name as string}><div className="platform-icon">{icon as string}</div><Icon name="external"/><h3>{name as string}</h3><p>{desc as string}</p><div>{(tags as string[]).map(t=><span key={t}>{t}</span>)}</div><b>OPEN PROFILE <span>→</span></b></a>)}
      </div>
      <p className="data-note reveal"><Icon name="scan"/> Live profile metrics are intentionally not fabricated. Visit each verified profile for current public activity and achievements.</p>
    </section>

    <section className="section terminal-section">
      <SectionTitle eyebrow="07 // COMMAND LINE" title="INTERACTIVE TERMINAL" text="Query the portfolio directly. Select the terminal and enter a suggested command." />
      <Terminal />
    </section>

    <section id="contact" className="section contact">
      <div className="contact-copy reveal"><div className="eyebrow"><span/>08 // ESTABLISH CONNECTION</div><h2>LET’S SECURE<br/>THE FUTURE <em>TOGETHER.</em></h2><p>Interested in cybersecurity opportunities, projects and collaboration? Let’s connect.</p><div className="contact-links"><a href={socials.linkedin} target="_blank" rel="noreferrer">LINKEDIN <Icon name="external"/></a><a href={socials.github} target="_blank" rel="noreferrer">GITHUB <Icon name="external"/></a><a href={socials.x} target="_blank" rel="noreferrer">X / TWITTER <Icon name="external"/></a></div><div className="email-box"><span>EMAIL // DIRECT CHANNEL</span><b><a href={`mailto:${email}`}>{email}</a></b><button onClick={copyEmail}><Icon name="copy"/>{copied?"COPIED":"COPY"}</button></div></div>
      <form className="contact-form reveal" onSubmit={e=>e.preventDefault()}><div className="form-bar"><span><i/>SECURE MESSAGE CHANNEL</span><b>ENCRYPTED</b></div><label>IDENTITY<input placeholder="Your name" /></label><label>RETURN ADDRESS<input type="email" placeholder="you@company.com" /></label><label>SUBJECT<input placeholder="Opportunity / Collaboration / Project" /></label><label>MESSAGE<textarea rows={5} placeholder="Enter your message..." /></label><button className="button primary" type="submit">TRANSMISSION DISABLED — ADD EMAIL ENDPOINT</button><small>This visual form does not transmit data until an email endpoint is configured.</small></form>
    </section>

    <footer><a href="#home" className="brand"><b>HS</b><em>HEMANTH SAI</em></a><p>CYBERSECURITY ANALYST <span>·</span> SOC ANALYST <span>·</span> INDIA</p><a href="#home">RETURN TO TOP ↑</a><div>© 2026 HEMANTH SAI GODUGULA <span>SYSTEM STATUS: <i/> ONLINE</span></div></footer>

    {modal!==null&&<div className="modal-backdrop" onClick={()=>setModal(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal(null)}><Icon name="close"/></button><div className="eyebrow"><span/>CASE FILE // {projects[modal].n}</div><h2>{projects[modal].title}</h2><p>{projects[modal].text}</p><h4>KEY FOCUS AREAS</h4><ul>{projects[modal].features.map(f=><li key={f}>{f}</li>)}</ul><div className="tech">{projects[modal].stack.map(s=><b key={s}>{s}</b>)}</div><div className="modal-note">Repository URL has not been provided.</div></div></div>}
  </main>;
}
