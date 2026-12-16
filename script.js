// Personalize the values below before publishing.
const CONFIG = {
  email: 'sasikirankatta10@gmail.com',
  github: 'https://github.com/sasiKirankatta',
  linkedin: 'https://www.linkedin.com/in/naga-sasikiran-katta/',
  resume: 'assets/NagaSasikiranKatta.pdf'
};

const roleEl = document.getElementById('typedRole');
const roles = ['Java & Spring Boot', 'Backend Engineering', 'Cloud & Distributed Systems', 'APIs & Microservices'];
let roleIndex = 0;
setInterval(() => { if (!roleEl) return; roleIndex = (roleIndex + 1) % roles.length; roleEl.textContent = roles[roleIndex]; }, 2400);

document.getElementById('year').textContent = new Date().getFullYear();

// Theme preference is stored locally in the visitor's browser.
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('naga-portfolio-theme');
if (savedTheme === 'light') document.body.classList.add('light');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('naga-portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
});

// Mobile navigation.
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
menuToggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰';
}));

// Scroll reveal, with a graceful fallback for browsers without IntersectionObserver.
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
} else revealEls.forEach(el => el.classList.add('visible'));

// Project filtering.
document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-button').forEach(b => b.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.project-card').forEach(card => {
    card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
  });
}));

const projectData = {
  ge: { category: 'PROFESSIONAL · GE HEALTHCARE', title: 'Distributed Data Platform (DDP)', description: 'A healthcare data-platform initiative designed to securely stream medical-device data from care-delivery locations to the cloud. The project is part of a broader healthcare lakehouse ecosystem.', contribution: 'Contributed to Java-based data-product work, technical debugging, team collaboration, and deployment workflows using container and AWS tooling. This summary stays at a public, non-confidential level.', tags: ['Java', 'AWS Cloud', 'Docker', 'EKS', 'ECR', 'SQL'], note: 'Client work: keep architecture diagrams, internal names, metrics, and sensitive implementation details out of a public portfolio unless explicitly approved.' },
  sentara: { category: 'PROFESSIONAL · SENTARA HEALTH PLANS', title: 'Healthcare Data Masking', description: 'A healthcare data-masking project using K2view Studio to support protected handling of sensitive data in application workflows.', contribution: 'Worked on SQL-related activities and the creation/configuration of actors and stages in K2view Studio, along with validation and troubleshooting support.', tags: ['K2view Studio', 'SQL', 'XML', 'Data Masking'], note: 'The public description is intentionally high-level. Add only details that are approved for external sharing.' },
  longevity: { category: 'PROOF OF CONCEPT · LONGEVITY HEALTH PLANS', title: 'AWS File Transformation POC', description: 'A proof of concept exploring how cloud services can be combined to process source files and convert flat-file data into a standardized XML format.', contribution: 'Explored an AWS workflow involving S3 for file storage, Lambda for event-driven processing, and EC2 as part of the compute environment.', tags: ['AWS S3', 'AWS Lambda', 'Amazon EC2', 'XML'], note: 'POC work is presented separately from production project experience.' },
  gateway: { category: 'PERSONAL BUILD · BACKEND', title: 'Transaction Gateway', description: 'A hands-on backend project exploring payment transaction APIs and common reliability concerns such as duplicate request handling.', contribution: 'Built and tested REST endpoints and explored idempotency using Redis, persistence with PostgreSQL, and local service orchestration with Docker Compose.', tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'Kafka', 'Docker'], note: 'A personal learning project. Add a GitHub repository and demo link when you are ready to publish the source.' },
  recoverit: { category: 'PERSONAL CONCEPT · MVP', title: 'RecoverIt — Lost & Stolen Item Recovery', description: 'A community-driven product concept to help people report lost or stolen belongings, share sightings, and find relevant nearby reports.', contribution: 'Defined an MVP concept covering user accounts, item reports, photo uploads, location-aware discovery, sighting submissions, notifications, and in-app communication.', tags: ['JWT Auth', 'REST APIs', 'Geolocation', 'Maps', 'Notifications', 'Chat'], note: 'Concept / planned MVP — do not present proposed features as shipped functionality.' }
};
const modal = document.getElementById('projectModal');
function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
document.querySelectorAll('.project-details').forEach(button => button.addEventListener('click', () => {
  const data = projectData[button.dataset.project]; if (!data) return;
  document.getElementById('modalCategory').textContent = data.category;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalDescription').textContent = data.description;
  document.getElementById('modalContribution').textContent = data.contribution;
  document.getElementById('modalNote').textContent = data.note;
  const tags = document.getElementById('modalTags'); tags.innerHTML = '';
  data.tags.forEach(tag => { const span = document.createElement('span'); span.textContent = tag; tags.appendChild(span); });
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
}));
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Replace placeholders centrally in CONFIG above.
const emailButton = document.getElementById('emailButton');
emailButton.href = `mailto:${CONFIG.email}`;
document.querySelectorAll('.resume-link').forEach(link => { link.href = CONFIG.resume; });
const copyButton = document.getElementById('copyEmail');
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200); }
copyButton.addEventListener('click', async () => {
  if (CONFIG.email.includes('YOUR_EMAIL')) { showToast('Add your email in script.js first'); return; }
  try { await navigator.clipboard.writeText(CONFIG.email); showToast('Email copied to clipboard'); }
  catch { showToast(`Email: ${CONFIG.email}`); }
});
document.querySelectorAll('[data-link]').forEach(link => {
  const key = link.dataset.link;
  if (CONFIG[key] && !CONFIG[key].includes('YOUR_')) { link.href = CONFIG[key]; link.target = '_blank'; link.rel = 'noreferrer'; }
  else { link.addEventListener('click', e => { e.preventDefault(); showToast(`Add your ${key} URL in script.js`); }); }
});
