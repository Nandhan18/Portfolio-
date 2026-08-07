/* ═══════════════════════════════════════════
   PORTFOLIO JS — Velugu Athrinandhan
═══════════════════════════════════════════ */

// ─── CONFIG — fill in your real links here ───────────
const CONFIG = {
  name:               "Velugu Athrinandhan",
  email:              "athrinandhanvelugu18@gmail.com",
  github:             "https://github.com/Nandhan18",
  linkedin:           "https://www.linkedin.com/in/veluguathrinandhan/",
  whatsapp:           "https://wa.me/917729860526",
  phone:              "7729860526",
  resumeViewLink:     "https://drive.google.com/file/d/1XXiYBCgR8ItCCOWxFAvBJxT1p5rtmar2/view?usp=drivesdk",        // Google Drive or PDF viewer URL
  resumeDownloadLink: "https://drive.google.com/file/d/1XXiYBCgR8ItCCOWxFAvBJxT1p5rtmar2/view?usp=drivesdk",        // Direct PDF download URL
  calendlyLink:       "",        // e.g. https://calendly.com/yourhandle
};

// ─── NAVIGATION SCROLL ────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// ─── MOBILE MENU ──────────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.add('open');
});
document.getElementById('mobileClose').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.remove('open');
});
document.querySelectorAll('.nav-link-mobile').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.remove('open');
  });
});

// ─── TYPING ANIMATION ─────────────────────────────────
const roles = [
  'AI Software Engineer',
  'Python Developer',
  'Full Stack Developer',
  'Generative AI Enthusiast',
  'Backend Developer',
];
let roleIdx = 0, charIdx = 0, isDeleting = false;
const typingEl = document.getElementById('typingText');

function typeRole() {
  const current = roles[roleIdx];
  if (!isDeleting) {
    typingEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(typeRole, 2000);
      return;
    }
  } else {
    typingEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, isDeleting ? 60 : 90);
}
typeRole();

// ─── NEURAL NETWORK CANVAS ────────────────────────────
const canvas = document.getElementById('neuralCanvas');
const ctx    = canvas.getContext('2d');
let nodes = [], W, H;

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

function initNodes() {
  nodes = [];
  const count = Math.floor((W * H) / 20000);
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1
    });
  }
}

function drawNeural() {
  ctx.clearRect(0, 0, W, H);

  nodes.forEach(n => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
  });

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx   = nodes[i].x - nodes[j].x;
      const dy   = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const alpha = (1 - dist / 120) * 0.5;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.strokeStyle = `rgba(99,102,241,${alpha})`;
        ctx.lineWidth   = 0.8;
        ctx.stroke();
      }
    }
  }

  nodes.forEach(n => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(139,92,246,0.6)';
    ctx.fill();
  });

  requestAnimationFrame(drawNeural);
}

resizeCanvas();
initNodes();
drawNeural();
window.addEventListener('resize', () => { resizeCanvas(); initNodes(); });

// ─── COUNTER ANIMATION ────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    let current  = 0;
    const step   = Math.ceil(target / 40);
    const timer  = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + (target >= 10 ? '+' : '');
      if (current >= target) clearInterval(timer);
    }, 40);
  });
}

// ─── SCROLL REVEAL ────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');

    // Animate language bars
    entry.target.querySelectorAll('.lang-bar-fill').forEach(bar => {
      const w = bar.getAttribute('data-width');
      setTimeout(() => { bar.style.width = w; }, 300);
    });

    // Timeline items
    entry.target.querySelectorAll('.timeline-item').forEach((item, i) => {
      setTimeout(() => item.classList.add('visible'), i * 150);
    });
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ─── COUNTER TRIGGER ──────────────────────────────────
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) animateCounters();
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) heroObserver.observe(statsEl);

// ─── COMMAND PALETTE ──────────────────────────────────
const cmdItems = [
  { icon: '👤', text: 'About',          section: 'Section', href: '#about' },
  { icon: '⚡', text: 'Skills',         section: 'Section', href: '#skills' },
  { icon: '💼', text: 'Experience',     section: 'Section', href: '#experience' },
  { icon: '🚀', text: 'Projects',       section: 'Section', href: '#projects' },
  { icon: '🎓', text: 'Education',      section: 'Section', href: '#education' },
  { icon: '📜', text: 'Certifications', section: 'Section', href: '#certifications' },
  { icon: '🏆', text: 'Achievements',   section: 'Section', href: '#achievements' },
  { icon: '🛠️', text: 'Services',       section: 'Section', href: '#services' },
  { icon: '🐙', text: 'GitHub',         section: 'Social',   href: CONFIG.github },
  { icon: '✉️', text: 'Contact',        section: 'Section', href: '#contact' },
  { icon: '📄', text: 'View Resume',    section: 'Action',  href: 'https://drive.google.com/file/d/1XXiYBCgR8ItCCOWxFAvBJxT1p5rtmar2/view?usp=drivesdk' },
  { icon: '🤖', text: 'AI Career Assistant', section: 'Project', href: '#projects' },
  { icon: '🏫', text: 'Smart Campus AI',     section: 'Project', href: '#projects' },
];

function renderCmdResults(items) {
  document.getElementById('cmdResults').innerHTML = items.map(item => {
    const isExternal = item.href.startsWith('http');
    return `
    <a href="${item.href}" class="cmd-result-item" onclick="handleCommandClick(event, '${item.text}')" ${isExternal ? 'target="_blank"' : ''}>
      <span class="cmd-result-icon">${item.icon}</span>
      <span class="cmd-result-text">${item.text}</span>
      <span class="cmd-result-section">${item.section}</span>
    </a>
  `}).join('');
}

function handleCommandClick(event, text) {
  if (text === 'View Resume') {
    event.preventDefault();
    closeCommand();
    openResumeModal();
  } else if (text === 'GitHub') {
    closeCommand();
    // External link, will open naturally
  } else {
    closeCommand();
  }
}

function filterCommands() {
  const q        = document.getElementById('cmdInput').value.toLowerCase();
  const filtered = cmdItems.filter(i =>
    i.text.toLowerCase().includes(q) || i.section.toLowerCase().includes(q)
  );
  renderCmdResults(filtered);
}

function openCommand() {
  document.getElementById('cmdOverlay').classList.add('open');
  renderCmdResults(cmdItems);
  setTimeout(() => document.getElementById('cmdInput').focus(), 100);
}

function closeCommand(e) {
  if (!e || e.target === document.getElementById('cmdOverlay')) {
    document.getElementById('cmdOverlay').classList.remove('open');
    document.getElementById('cmdInput').value = '';
  }
}

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openCommand(); }
  if (e.key === 'Escape') closeCommand();
});

// ─── AI CHATBOT ───────────────────────────────────────
let chatOpen = false;

function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chatWidget').classList.toggle('open', chatOpen);
  document.getElementById('chatFab').textContent = chatOpen ? '✕' : '🤖';
}

const botResponses = {
  about:        `Athrinandhan is an AI Software Engineer and Python Developer pursuing B.Tech in CS&IT at Malla Reddy College of Engineering (CGPA: 8.08). He's passionate about building intelligent software solutions.`,
  projects:     `He has built 2 major projects:\n\n🤖 AI Career Assistant – Resume OCR, ATS cover letter generation, interview prep using Ollama + Llama 3\n\n🏫 Smart Campus AI – Django REST, MongoDB, geofencing, attendance verification with JWT auth`,
  skills:       `Core skills:\n• AI: Ollama, Llama 3, PaddleOCR, Prompt Engineering\n• Backend: Python, Django, Django REST Framework\n• Databases: SQL, MongoDB\n• Tools: Git, GitHub, Linux\n• Web: HTML, CSS, JavaScript`,
  experience:   `He interned as an AI Virtual Intern at Infosys Springboard (Feb–Apr 2026), building resume analysis automation, ATS cover letter generation, and interview preparation tools.`,
  certifications:`He holds:\n• AI Development Associate – NIELIT\n• Cambridge English Empower C1\n• Web Design Workshop Certificate`,
  available:    `Yes! Athrinandhan is currently open for:\n✅ Internships\n✅ Freelance Projects\n✅ Collaborations\n✅ Full-Time Opportunities`,
  contact:      `You can reach him:\n📧 athrinandhan@gmail.com\n💼 LinkedIn (link in profile)\n🐙 GitHub (link in profile)\n\nOr use the Contact form on this page!`,
  default:      `I can tell you about Athrinandhan's skills, projects, experience, certifications, or availability. Try asking something specific!`
};

function getBotResponse(msg) {
  const m = msg.toLowerCase();
  if (m.includes('about') || m.includes('who'))                         return botResponses.about;
  if (m.includes('project'))                                            return botResponses.projects;
  if (m.includes('skill') || m.includes('tech'))                       return botResponses.skills;
  if (m.includes('experience') || m.includes('intern'))                return botResponses.experience;
  if (m.includes('cert'))                                               return botResponses.certifications;
  if (m.includes('availab') || m.includes('hire') || m.includes('work') || m.includes('job')) return botResponses.available;
  if (m.includes('contact') || m.includes('reach') || m.includes('email')) return botResponses.contact;
  return botResponses.default;
}

function addMessage(text, isUser) {
  const el       = document.createElement('div');
  el.className   = `chat-msg ${isUser ? 'chat-msg-user' : 'chat-msg-bot'}`;
  el.textContent = text;
  document.getElementById('chatMessages').appendChild(el);
  document.getElementById('chatMessages').scrollTop = 999999;
}

function askBot(msg) {
  document.getElementById('chatSuggestions').style.display = 'none';
  addMessage(msg, true);
  setTimeout(() => addMessage(getBotResponse(msg), false), 500);
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg   = input.value.trim();
  if (!msg) return;
  document.getElementById('chatSuggestions').style.display = 'none';
  addMessage(msg, true);
  input.value = '';
  setTimeout(() => addMessage(getBotResponse(msg), false), 600);
}

// ─── CASE STUDY MODAL ─────────────────────────────────
const caseStudies = {
  'ai-career': {
    title: '🤖 AI Career Assistant — Case Study',
    content: `
      <div class="section-label">Problem</div>
      <p style="margin-bottom:16px;color:var(--text-secondary)">Job seekers spend hours manually tailoring resumes and cover letters for each application, with no intelligent guidance on ATS optimization.</p>
      <div class="section-label">Solution Architecture</div>
      <p style="margin-bottom:16px;color:var(--text-secondary)">Built a Streamlit application that uses PaddleOCR + Tesseract to extract resume content, then feeds it along with job descriptions into local LLMs (Llama 3 / Phi via Ollama) for intelligent cover letter generation and interview preparation.</p>
      <div class="section-label">Key Features</div>
      <ul style="color:var(--text-secondary);font-size:14px;line-height:2;list-style:none">
        <li>✅ Multi-OCR pipeline (PaddleOCR + Tesseract) for high accuracy</li>
        <li>✅ Structured JD analysis with keyword extraction</li>
        <li>✅ ATS-optimized cover letter generation</li>
        <li>✅ AI-powered interview question generation</li>
        <li>✅ 100% local — no API keys required (privacy first)</li>
      </ul>
      <div class="section-label" style="margin-top:16px">Impact</div>
      <p style="color:var(--text-secondary);font-size:14px">Reduces job application time by 60–70%, enables personalized ATS optimization, and provides comprehensive interview preparation — all running locally.</p>
    `
  },
  'smart-campus': {
    title: '🏫 Smart Campus AI — Case Study',
    content: `
      <div class="section-label">Problem</div>
      <p style="margin-bottom:16px;color:var(--text-secondary)">Traditional campus attendance systems are prone to proxy attendance, lack real-time verification, and generate unreliable reporting for administrators.</p>
      <div class="section-label">Solution Architecture</div>
      <p style="margin-bottom:16px;color:var(--text-secondary)">CAMPUS AI is a smart attendance management system that automates student attendance using GPS geofencing and live camera verification. Built with TanStack Start, React 19, TypeScript, Tailwind CSS, shadcn/ui, Supabase, and PostgreSQL, it provides secure role-based access for Students, Teachers, and Admins through JWT authentication and Row-Level Security (RLS). The platform supports attendance tracking, session management, leave and correction requests, announcements, real-time notifications, Google OAuth, OTP login, password recovery, audit logging, and CSV/PDF reporting, delivering a secure, transparent, and scalable solution for campus attendance management..</p>
      <div class="section-label">Key Features</div>
      <ul style="color:var(--text-secondary);font-size:14px;line-height:2;list-style:none">
        <li>✅ Geofencing ensures students are physically on campus</li>
        <li>✅ Camera authentication prevents proxy attendance</li>
        <li>✅ JWT + RBAC for secure multi-role access</li>
        <li>✅ Real-time analytics dashboard for administrators</li>
        <li>✅ Exportable attendance reports</li>
      </ul>
      <div class="section-label" style="margin-top:16px">Tech Decisions</div>
      <p style="color:var(--text-secondary);font-size:14px">MongoDB chosen for flexible document structure. Django REST Framework for rapid, well-structured API development. JWT for stateless authentication suitable for mobile clients.</p>
    `
  }
};

function openCaseStudy(id) {
  const study = caseStudies[id];
  if (!study) return;
  document.getElementById('caseStudyContent').innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:28px">${study.title}</h2>
    ${study.content}
  `;
  document.getElementById('caseStudyModal').style.display = 'flex';
}

function closeCaseStudy() {
  document.getElementById('caseStudyModal').style.display = 'none';
}

// ─── CONTACT FORM ─────────────────────────────────────
function sendMessage() {
  const btn        = document.querySelector('.contact-form .btn-primary');
  btn.textContent  = '✅ Message Sent!';
  btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
  setTimeout(() => {
    btn.innerHTML        = '<span>🚀</span> Send Message';
    btn.style.background = '';
  }, 3000);
}

// ─── RESUME BUTTON ────────────────────────────────────
const resumeBtn = document.getElementById('resumeBtn');
if (resumeBtn) {
  resumeBtn.addEventListener('click', e => {
    e.preventDefault();
    openResumeModal();
  });
}

function openResumeModal() {
  document.getElementById('resumeModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeResumeModal(e) {
  if (!e || e.target === document.getElementById('resumeModal')) {
    document.getElementById('resumeModal').classList.remove('open');
    document.body.style.overflow = 'auto';
  }
}

// Handle recruiter panel resume button
const recruiterResumeBtn = document.querySelector('.recruiter-btn[data-label="Resume"]');
if (recruiterResumeBtn) {
  recruiterResumeBtn.addEventListener('click', e => {
    e.preventDefault();
    openResumeModal();
  });
}

// ─── SMOOTH SCROLL ────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

console.log('%c VA/ Portfolio loaded ✓', 'background:linear-gradient(135deg,#6366f1,#06b6d4);color:#fff;padding:8px 16px;border-radius:4px;font-family:monospace;font-size:14px;');
