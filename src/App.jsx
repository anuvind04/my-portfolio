import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone,
  Code2, Database, BrainCircuit, Terminal, ExternalLink, Menu, X, Download,
  BriefcaseBusiness, MessageCircle, GraduationCap, Award, Layers3
} from 'lucide-react';

const profile = {
  name: 'Anuvind P.',
  role: 'Python Django Developer',
  location: 'Kozhikode, Kerala, India',
  phone: '+91-9447943165',
  email: 'panuvind04@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anuvind-p-037202311',
  github: 'https://github.com/anuvind04',
  portfolio: 'https://anuvind04.github.io/my-portfolio/',
};

const skills = [
  { title: 'Languages', icon: Code2, items: ['Python', 'SQL', 'JavaScript'] },
  { title: 'Frameworks & APIs', icon: Layers3, items: ['Django', 'Django ORM', 'REST API Development', 'Django REST Framework'] },
  { title: 'Databases', icon: Database, items: ['MySQL', 'SQLite', 'SQL Queries', 'Database Design'] },
  { title: 'Web Technologies', icon: Terminal, items: ['HTML5', 'CSS3', 'JavaScript'] },
  { title: 'Tools & Concepts', icon: BriefcaseBusiness, items: ['Git', 'GitHub', 'VS Code', 'MySQL Workbench', 'Docker', 'OOP', 'CRUD', 'Authentication', 'Debugging'] },
];

const projects = [
  {
    number: '01', name: 'Hospital Management System', type: 'Healthcare platform',
    description: 'A Django-based hospital management platform for patients, doctors, departments and appointment bookings, with authentication, dashboards and role-based functionality.',
    stack: ['Python', 'Django', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Docker'],
    link: 'https://hospital-management-system-73e4.onrender.com/', linkText: 'Live project',
    visual: 'hospital'
  },
  {
    number: '02', name: 'JobTracker AI', type: 'Job application tracker',
    description: 'A web-based job tracking application to organize and manage job applications, with CRUD functionality and relational database integration.',
    stack: ['Python', 'Django', 'MySQL'],
    link: 'https://jobtrack-ai-lyart.vercel.app/', linkText: 'Live project',
    visual: 'tracker'
  },
  {
    number: '03', name: 'Public Space', type: 'Full-stack web application',
    description: 'A full-stack application featuring backend functionality, user authentication and structured application features, with database integration and deployment work.',
    stack: ['Python', 'Django', 'MySQL'],
    link: 'https://github.com/anuvind04/publicspace', linkText: 'GitHub repository',
    visual: 'space'
  },
  {
    number: '04', name: 'Personal Portfolio Website', type: 'Personal website',
    description: 'A responsive portfolio website built and deployed to showcase projects, skills and achievements.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://anuvind04.github.io/my-portfolio/', linkText: 'Live project',
    visual: 'portfolio'
  },
];

const experience = [
  {
    company: 'Wistora IQ Solutions (OPC) Private Limited',
    role: 'Python Developer Intern', date: 'Aug 2026 — Nov 2026', place: 'Ernakulam, Kerala',
    points: [
      'Worked on software development tasks with a focus on Python-based application development.',
      'Applied programming, debugging and database skills to implement and troubleshoot application functionality.',
      'Strengthened backend development skills through practical development tasks.'
    ]
  },
  {
    company: 'ElevanceSkills',
    role: 'Full-Stack Web Developer Intern', date: 'Mar 2026 — Jul 2026', place: 'Remote',
    points: [
      'Built practical web projects involving server-side logic, database design and API integration.',
      'Debugged and resolved application issues across the development stack.',
      'Collaborated on real-time projects using Git-based workflows.'
    ]
  }
];

const certifications = [
  'Cognitive Class — Python 101 for Data Science',
  'IBM — Getting Started with MySQL Command Line',
  'IBM — Fundamentals of JavaScript through Rock-Paper-Scissors',
  'IBM — Create a Simple Web Page with HTML',
  'LabMentix — Certificate of Participation, LCAT 2026'
];

function Orb() {
  const group = useRef();
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.13;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
  });
  return <group ref={group}>
    <Float speed={1.25} rotationIntensity={0.45} floatIntensity={0.7}>
      <mesh>
        <icosahedronGeometry args={[1.55, 5]} />
        <MeshDistortMaterial color="#6c5cff" roughness={0.16} metalness={0.68} distort={0.28} speed={1.5} />
      </mesh>
      <mesh scale={1.72}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#52d9ff" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[1.1, 0.2, 0.4]} scale={2.15}>
        <torusGeometry args={[1, 0.008, 8, 160]} />
        <meshBasicMaterial color="#a59aff" transparent opacity={0.65} />
      </mesh>
    </Float>
  </group>;
}

function HeroScene() {
  return <div className="hero-canvas" aria-label="Animated 3D abstract geometric object">
    <Canvas camera={{ position: [0, 0, 6], fov: 42 }} dpr={[1, 1.6]}>
      <ambientLight intensity={1.25} />
      <pointLight position={[4, 4, 5]} intensity={35} color="#8e7cff" />
      <pointLight position={[-4, -2, 3]} intensity={22} color="#35cfff" />
      <Suspense fallback={null}>
        <Stars radius={35} depth={18} count={900} factor={2} saturation={0.25} fade speed={0.35} />
        <Orb />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
    </Canvas>
  </div>;
}

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A.</span><span>ANUVIND<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href={`mailto:${profile.email}`}>Let's talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="availability"><span className="status-dot" /> PYTHON DEVELOPER PORTFOLIO <span className="availability-year">2027</span></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .1 }}>Building the <span className="gradient-text">logic</span><br />behind the web<span className="period">.</span></motion.h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }}>I'm <strong>Anuvind P.</strong>, a Python Django Developer focused on backend development, REST APIs and database-driven web applications.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .3 }}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
            <a className="button button-ghost" href={`${import.meta.env.BASE_URL}Anuvind_Resume.pdf`} download><Download size={16} /> Download resume</a>
          </motion.div>
          <div className="hero-meta"><span><MapPin size={14} /> {profile.location}</span><span className="meta-divider" /><a href={`mailto:${profile.email}`}><Mail size={14} /> {profile.email}</a></div>
        </div>
        <div className="hero-art">
          <HeroScene />
          <div className="orbit-label label-python"><span className="label-icon">Py</span><span>Python<br /><small>Backend</small></span></div>
          <div className="orbit-label label-api"><span className="label-icon">{ }</span><span>REST APIs<br /><small>Integration</small></span></div>
          <div className="orbit-label label-db"><Database size={17} /><span>MySQL<br /><small>Data layer</small></span></div>
          <div className="art-caption"><span>01 / CREATIVE ENGINEERING</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-index">01 — 05</div>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME / 01" title={<>Curious mind.<br /><span className="muted-title">Practical builder.</span></>} />
        <div className="about-grid">
          <div className="about-intro"><p className="lead">I build web applications with Python, Django and thoughtful database design.</p><p>With a B.Sc. in Physics and hands-on internship experience in full-stack and Python development, I enjoy turning requirements into reliable application features. My work has involved backend logic, CRUD operations, authentication, REST APIs, debugging and Git-based collaboration.</p><p>I'm also interested in Artificial Intelligence, Machine Learning, NLP and Large Language Models, and keen to contribute to AI-powered applications and scalable backend solutions.</p><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15} /></a></div>
          <div className="about-facts">
            <div className="fact-card"><span className="fact-number">{String(experience.length).padStart(2, '0')}</span><span className="fact-label">Internship experiences</span></div>
            <div className="fact-card"><span className="fact-number">{String(projects.length).padStart(2, '0')}</span><span className="fact-label">Featured projects</span></div>
            <div className="fact-card"><span className="fact-number">{String(certifications.length).padStart(2, '0')}</span><span className="fact-label">Certifications</span></div>
            <div className="fact-card fact-card-wide"><GraduationCap size={21} /><div><strong>B.Sc. Physics</strong><span>University of Calicut · 2022–2025</span></div></div>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading eyebrow="MY TOOLKIT / 02" title={<>Tools for turning<br /><span className="muted-title">ideas into products.</span></>} description="A practical set of technologies and concepts used across my development work." />
        <div className="skills-grid">
          {skills.map((group, i) => { const Icon = group.icon; return <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i * .07 }}><div className="skill-card-top"><span className="skill-icon"><Icon size={19} /></span><span className="skill-index">0{i + 1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div></motion.article>; })}
        </div>
        <div className="skills-note"><span className="note-line" /> Also exploring <strong>AI / ML, NLP & LLM concepts</strong> with foundational knowledge of Pandas and NumPy.</div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading eyebrow="SELECTED WORK / 03" title={<>Projects with<br /><span className="muted-title">purpose and function.</span></>} description="A selection of web applications built with a focus on useful features, backend logic and data." />
        <div className="projects-list">
          {projects.map((project, i) => <motion.article className="project-row" key={project.number} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55 }}>
            <div className={`project-visual ${project.visual}`}>
              <div className="visual-grid" />
              {project.visual === 'hospital' && <div className="visual-window"><span className="window-dots">● ● ●</span><div className="medical-cross">+</div><div className="visual-lines"><i /><i /><i /></div></div>}
              {project.visual === 'tracker' && <div className="visual-window tracker-window"><span className="window-dots">● ● ●</span><div className="tracker-bars"><i /><i /><i /><i /></div><div className="tracker-chip">APPLICATIONS / TRACKED</div></div>}
              {project.visual === 'space' && <div className="space-orb"><div /></div>}
              {project.visual === 'portfolio' && <div className="portfolio-screen"><span>HELLO, WORLD.</span><b>Creative<br />Developer.</b><i /></div>}
              <span className="project-visual-index">{project.number} / {String(projects.length).padStart(2, '0')}</span>
            </div>
            <div className="project-info"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div><a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkText} <ArrowUpRight size={16} /></a></div>
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap experience-section" id="experience">
        <SectionHeading eyebrow="WHERE I'VE LEARNED / 04" title={<>Experience &<br /><span className="muted-title">education.</span></>} />
        <div className="timeline">
          {experience.map((job, i) => <motion.div className="timeline-item" key={job.company} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}><div className="timeline-marker"><span /></div><div className="timeline-content"><div className="timeline-date">{job.date} <span>· {job.place}</span></div><h3>{job.role}</h3><h4>{job.company}</h4><ul>{job.points.map(p => <li key={p}>{p}</li>)}</ul></div></motion.div>)}
          <div className="timeline-item education-item"><div className="timeline-marker"><span /></div><div className="timeline-content"><div className="timeline-date">2022 — 2025 <span>· Kerala, India</span></div><h3>Bachelor of Science (B.Sc.) in Physics</h3><h4>University of Calicut</h4><p className="education-detail">Sree Gokulam Arts and Science College, Balussery</p></div></div>
        </div>
        <div className="certifications"><div className="cert-heading"><Award size={19} /><h3>Certifications</h3></div><div className="cert-list">{certifications.map((cert, i) => <div className="cert-item" key={cert}><span>0{i + 1}</span>{cert}</div>)}</div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <span className="eyebrow">HAVE A PROJECT IN MIND? / 05</span>
          <h2>Let's build<br /><span className="gradient-text">something useful.</span></h2>
          <p>Interested in Python development, backend engineering or building something together? I'd be happy to connect.</p>
          <a className="button button-primary contact-button" href={`mailto:${profile.email}?subject=Let's%20connect`}>Start a conversation <ArrowUpRight size={17} /></a>
          <a className="button button-whatsapp contact-button" href={`https://wa.me/${profile.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hi Anuvind, I saw your portfolio.')}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat with me on WhatsApp</a>
          <div className="contact-bottom">
            <div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a><a href={`tel:${profile.phone.replaceAll('-', '')}`}><Phone size={16} /> {profile.phone}</a><span><MapPin size={16} /> {profile.location}</span></div>
            <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href={profile.portfolio} target="_blank" rel="noreferrer" aria-label="Portfolio"><ExternalLink /></a></div>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>ANUVIND<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity.</span><a href="#home">Back to top ↑</a><span>© 2027 Anuvind P.</span></footer>
  </div>;
}

export default App;