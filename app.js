/* ============================================================
   app.js — Main Application Logic (Updated with AI + 112 Templates)
   ============================================================ */

// ──────────────────────────────────────────────────────────────
// STATE
// ──────────────────────────────────────────────────────────────
const state = {
  templateId: 'classic-indigo',       // current template
  accentColorOverride: null,          // user override (null = use template scheme)
  font: "'Inter', sans-serif",
  fontSize: 11,
  lineHeight: 1.4,
  margin: 20,
  zoom: 90,
  visibility: {
    summary: true, experience: true, education: true,
    skills: true, certs: true, projects: true
  },
  experience: [],
  education: [],
  certs: [],
  projects: []
};

let expCount = 0, eduCount = 0, certCount = 0, projCount = 0;
let galleryCategory = 'All';

// ──────────────────────────────────────────────────────────────
// INIT
// ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  openSection('personal');
  openSection('summary');

  // Load API key if saved
  const savedKey = localStorage.getItem('gemini_api_key') || '';
  if (savedKey) {
    document.getElementById('ai-api-key').value = savedKey;
    showKeyStatus('✅ API key loaded', 'ok');
  }

  loadSampleData();
  buildGallery();
  updateResume();
  updateATSScore();
  applyZoom();
  updateSlider('font-size-slider', 11, 10, 14);
  updateSlider('line-spacing-slider', 1.4, 1.2, 1.8);
});

// ──────────────────────────────────────────────────────────────
// SAMPLE DATA
// ──────────────────────────────────────────────────────────────
function loadSampleData() {
  set('f-firstName', 'Alex');
  set('f-lastName', 'Johnson');
  set('f-title', 'Senior Software Engineer');
  set('f-email', 'alex.johnson@email.com');
  set('f-phone', '+1 (555) 234-5678');
  set('f-location', 'San Francisco, CA');
  set('f-linkedin', 'linkedin.com/in/alexjohnson');
  set('f-website', 'alexjohnson.dev');
  set('f-summary', 'Results-driven Senior Software Engineer with 6+ years of experience designing and implementing scalable web applications and microservices. Proven expertise in React, Node.js, and cloud infrastructure (AWS). Led cross-functional teams to deliver high-impact projects resulting in 40% performance improvements and shipped products to 2M+ users.');
  set('f-techSkills', 'JavaScript, TypeScript, React, Next.js, Node.js, Python, PostgreSQL, MongoDB, Redis, AWS, Docker, Kubernetes, GraphQL, REST APIs, Git, CI/CD');
  set('f-softSkills', 'Team Leadership, Agile/Scrum, Technical Mentorship, Cross-functional Collaboration, Problem Solving');

  updateCharCount();

  addExperience({
    role: 'Senior Software Engineer', company: 'TechCorp Inc.',
    startDate: '2021-03', endDate: 'Present', current: true,
    bullets: 'Led development of microservices architecture serving 2M+ users, reducing latency by 45%\nBuilt and maintained 12 REST APIs consumed by web and mobile clients\nMentored 4 junior engineers, improving team velocity by 30%\nImplemented CI/CD pipelines reducing deployment time from 45 min to 8 min'
  });
  addExperience({
    role: 'Software Engineer', company: 'StartupXYZ',
    startDate: '2019-06', endDate: '2021-02', current: false,
    bullets: 'Developed React-based dashboard adopted by 500+ enterprise clients\nOptimized database queries resulting in 60% faster page load\nIntegrated Stripe payment processing handling $2M+ monthly transactions'
  });

  addEducation({
    institution: 'University of California, Berkeley',
    degree: 'Bachelor of Science', field: 'Computer Science',
    startDate: '2015-08', endDate: '2019-05', gpa: '3.8'
  });

  addCert({ name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: '2022' });
  addCert({ name: 'Google Professional Cloud Engineer', issuer: 'Google Cloud', year: '2023' });

  addProject({
    name: 'OpenMetrics Dashboard', tech: 'React, Node.js, PostgreSQL, Docker',
    url: 'github.com/alexj/openmetrics',
    desc: 'Open-source real-time analytics dashboard with 1,200+ GitHub stars. Features interactive charts, custom alerting, and multi-tenant support.'
  });
}

function set(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}

// ──────────────────────────────────────────────────────────────
// TAB SWITCHING
// ──────────────────────────────────────────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');

  const editorPanel = document.getElementById('editor-panel');
  const designPanel = document.getElementById('design-panel');

  editorPanel.classList.add('hidden');
  designPanel.classList.add('hidden');

  if (tab === 'editor') editorPanel.classList.remove('hidden');
  else if (tab === 'design') designPanel.classList.remove('hidden');
}

// ──────────────────────────────────────────────────────────────
// SECTION TOGGLES
// ──────────────────────────────────────────────────────────────
function toggleSection(name) {
  document.getElementById('section-' + name).classList.toggle('open');
}
function openSection(name) {
  document.getElementById('section-' + name).classList.add('open');
}

// ──────────────────────────────────────────────────────────────
// DYNAMIC ITEMS — Experience
// ──────────────────────────────────────────────────────────────
function addExperience(data = {}) {
  const id = expCount++;
  state.experience.push({ id });
  const container = document.getElementById('experience-list');

  const div = document.createElement('div');
  div.className = 'dynamic-item';
  div.id = `exp-item-${id}`;
  div.innerHTML = `
    <div class="dynamic-item-header">
      <span class="item-label">Experience #${id + 1}</span>
      <button class="btn-remove" onclick="removeItem('experience','exp-item-${id}',${id})" title="Remove">×</button>
    </div>
    <div class="field-row">
      <div class="field"><label>Job Title</label><input type="text" id="exp-role-${id}" value="${esc(data.role||'')}" placeholder="Software Engineer" oninput="updateResume()" /></div>
      <div class="field"><label>Company</label><input type="text" id="exp-company-${id}" value="${esc(data.company||'')}" placeholder="Acme Corp" oninput="updateResume()" /></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Start Date</label><input type="month" id="exp-start-${id}" value="${data.startDate||''}" oninput="updateResume()" /></div>
      <div class="field"><label>End Date</label><input type="text" id="exp-end-${id}" value="${data.current?'Present':data.endDate||''}" placeholder="Present or MM/YYYY" oninput="updateResume()" /></div>
    </div>
    <div class="field">
      <label>Key Achievements <span class="field-hint">One bullet per line</span></label>
      <textarea id="exp-bullets-${id}" rows="4" placeholder="Led team of 5 engineers..." oninput="updateResume()">${esc(data.bullets||'')}</textarea>
    </div>
    <button class="btn-ai-inline" onclick="aiGenerateBulletsInline(${id})" title="Generate bullets with AI">✨ AI Bullets</button>
  `;
  container.appendChild(div);
  updateResume();
}

// ──────────────────────────────────────────────────────────────
// DYNAMIC ITEMS — Education
// ──────────────────────────────────────────────────────────────
function addEducation(data = {}) {
  const id = eduCount++;
  state.education.push({ id });
  const div = document.createElement('div');
  div.className = 'dynamic-item';
  div.id = `edu-item-${id}`;
  div.innerHTML = `
    <div class="dynamic-item-header">
      <span class="item-label">Education #${id + 1}</span>
      <button class="btn-remove" onclick="removeItem('education','edu-item-${id}',${id})" title="Remove">×</button>
    </div>
    <div class="field-row">
      <div class="field"><label>Degree</label><input type="text" id="edu-degree-${id}" value="${esc(data.degree||'')}" placeholder="Bachelor of Science" oninput="updateResume()" /></div>
      <div class="field"><label>Field of Study</label><input type="text" id="edu-field-${id}" value="${esc(data.field||'')}" placeholder="Computer Science" oninput="updateResume()" /></div>
    </div>
    <div class="field"><label>Institution</label><input type="text" id="edu-institution-${id}" value="${esc(data.institution||'')}" placeholder="MIT" oninput="updateResume()" /></div>
    <div class="field-row">
      <div class="field"><label>Start</label><input type="month" id="edu-start-${id}" value="${data.startDate||''}" oninput="updateResume()" /></div>
      <div class="field"><label>End</label><input type="month" id="edu-end-${id}" value="${data.endDate||''}" oninput="updateResume()" /></div>
      <div class="field"><label>GPA</label><input type="text" id="edu-gpa-${id}" value="${esc(data.gpa||'')}" placeholder="3.9" oninput="updateResume()" /></div>
    </div>
  `;
  document.getElementById('education-list').appendChild(div);
  updateResume();
}

// ──────────────────────────────────────────────────────────────
// DYNAMIC ITEMS — Certifications
// ──────────────────────────────────────────────────────────────
function addCert(data = {}) {
  const id = certCount++;
  state.certs.push({ id });
  const div = document.createElement('div');
  div.className = 'dynamic-item';
  div.id = `cert-item-${id}`;
  div.innerHTML = `
    <div class="dynamic-item-header">
      <span class="item-label">Certification #${id + 1}</span>
      <button class="btn-remove" onclick="removeItem('certs','cert-item-${id}',${id})" title="Remove">×</button>
    </div>
    <div class="field-row">
      <div class="field"><label>Name</label><input type="text" id="cert-name-${id}" value="${esc(data.name||'')}" placeholder="AWS Certified Developer" oninput="updateResume()" /></div>
      <div class="field"><label>Issuer</label><input type="text" id="cert-issuer-${id}" value="${esc(data.issuer||'')}" placeholder="Amazon" oninput="updateResume()" /></div>
    </div>
    <div class="field"><label>Year</label><input type="text" id="cert-year-${id}" value="${esc(data.year||'')}" placeholder="2023" oninput="updateResume()" /></div>
  `;
  document.getElementById('certs-list').appendChild(div);
  updateResume();
}

// ──────────────────────────────────────────────────────────────
// DYNAMIC ITEMS — Projects
// ──────────────────────────────────────────────────────────────
function addProject(data = {}) {
  const id = projCount++;
  state.projects.push({ id });
  const div = document.createElement('div');
  div.className = 'dynamic-item';
  div.id = `proj-item-${id}`;
  div.innerHTML = `
    <div class="dynamic-item-header">
      <span class="item-label">Project #${id + 1}</span>
      <button class="btn-remove" onclick="removeItem('projects','proj-item-${id}',${id})" title="Remove">×</button>
    </div>
    <div class="field-row">
      <div class="field"><label>Project Name</label><input type="text" id="proj-name-${id}" value="${esc(data.name||'')}" oninput="updateResume()" /></div>
      <div class="field"><label>Tech Stack</label><input type="text" id="proj-tech-${id}" value="${esc(data.tech||'')}" oninput="updateResume()" /></div>
    </div>
    <div class="field"><label>URL / GitHub</label><input type="text" id="proj-url-${id}" value="${esc(data.url||'')}" oninput="updateResume()" /></div>
    <div class="field"><label>Description</label><textarea id="proj-desc-${id}" rows="2" oninput="updateResume()">${esc(data.desc||'')}</textarea></div>
  `;
  document.getElementById('projects-list').appendChild(div);
  updateResume();
}

function removeItem(type, elemId, id) {
  document.getElementById(elemId)?.remove();
  state[type] = state[type].filter(i => i.id !== id);
  updateResume();
}

// ──────────────────────────────────────────────────────────────
// READ FORM DATA
// ──────────────────────────────────────────────────────────────
function getFormData() {
  const fv = id => document.getElementById(id)?.value || '';
  const experience = state.experience
    .filter(e => document.getElementById(`exp-item-${e.id}`))
    .map(e => ({
      role: fv(`exp-role-${e.id}`),
      company: fv(`exp-company-${e.id}`),
      start: formatDate(fv(`exp-start-${e.id}`)),
      end: fv(`exp-end-${e.id}`) || 'Present',
      bullets: fv(`exp-bullets-${e.id}`).split('\n').filter(b => b.trim())
    }));
  const education = state.education
    .filter(e => document.getElementById(`edu-item-${e.id}`))
    .map(e => ({
      degree: fv(`edu-degree-${e.id}`),
      field: fv(`edu-field-${e.id}`),
      institution: fv(`edu-institution-${e.id}`),
      start: formatDate(fv(`edu-start-${e.id}`)),
      end: formatDate(fv(`edu-end-${e.id}`)),
      gpa: fv(`edu-gpa-${e.id}`)
    }));
  const certs = state.certs
    .filter(c => document.getElementById(`cert-item-${c.id}`))
    .map(c => ({ name: fv(`cert-name-${c.id}`), issuer: fv(`cert-issuer-${c.id}`), year: fv(`cert-year-${c.id}`) }));
  const projects = state.projects
    .filter(p => document.getElementById(`proj-item-${p.id}`))
    .map(p => ({ name: fv(`proj-name-${p.id}`), tech: fv(`proj-tech-${p.id}`), url: fv(`proj-url-${p.id}`), desc: fv(`proj-desc-${p.id}`) }));

  return {
    firstName: fv('f-firstName'), lastName: fv('f-lastName'), title: fv('f-title'),
    email: fv('f-email'), phone: fv('f-phone'), location: fv('f-location'),
    linkedin: fv('f-linkedin'), website: fv('f-website'), summary: fv('f-summary'),
    techSkills: fv('f-techSkills').split(',').map(s=>s.trim()).filter(Boolean),
    softSkills: fv('f-softSkills').split(',').map(s=>s.trim()).filter(Boolean),
    experience, education, certs, projects
  };
}

function formatDate(val) {
  if (!val || val === 'Present') return val || '';
  const p = val.split('-');
  if (p.length >= 2) {
    const m = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${m[parseInt(p[1])-1]} ${p[0]}`;
  }
  return val;
}

function esc(s) {
  if (!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ──────────────────────────────────────────────────────────────
// RENDER RESUME
// ──────────────────────────────────────────────────────────────
function updateResume() {
  const data = getFormData();
  const resume = document.getElementById('resume');

  // Try new parametric template first
  const html = window.renderTemplate(state.templateId, data, state.visibility);
  if (html) {
    resume.innerHTML = html;
    resume.style.fontFamily = state.font;
    resume.style.fontSize = state.fontSize + 'px';
    resume.style.lineHeight = state.lineHeight;
    resume.className = 'resume-paper';
  }

  updateCharCount();
}

// ──────────────────────────────────────────────────────────────
// ATS SCORE
// ──────────────────────────────────────────────────────────────
function updateATSScore() {
  const data = getFormData();
  let score = 0;
  if (data.firstName && data.lastName) score += 5;
  if (data.email)    score += 5;
  if (data.phone)    score += 5;
  if (data.location) score += 5;
  if (data.title)    score += 10;
  if (data.summary) {
    const words = data.summary.split(/\s+/).length;
    if (words >= 30) score += 10; else if (words >= 15) score += 5;
    const verbs = ['led','managed','developed','designed','implemented','built','created','delivered','achieved','increased','reduced','improved','launched','optimized','collaborated','mentored','architected','engineered','directed','transformed'];
    score += Math.min(10, verbs.filter(v => data.summary.toLowerCase().includes(v)).length * 2);
  }
  if (data.experience.length > 0) {
    score += 10;
    data.experience.forEach(e => { if (e.bullets && e.bullets.length >= 2) score += Math.min(8, e.bullets.length * 2); });
  }
  if (data.education.length > 0) score += 8;
  const skillCount = data.techSkills.length;
  if (skillCount >= 10) score += 15; else if (skillCount >= 6) score += 10; else if (skillCount >= 2) score += 5;
  if (data.certs.length > 0) score += 5;

  score = Math.min(100, score);

  const circle = document.getElementById('ats-ring-circle');
  const num = document.getElementById('ats-score-num');
  const circumference = 94.2;
  circle.style.strokeDashoffset = circumference - (score / 100) * circumference;
  num.textContent = score;
  circle.style.stroke = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
}

// ──────────────────────────────────────────────────────────────
// DESIGN CONTROLS
// ──────────────────────────────────────────────────────────────
function setAccentColorOnly(color) {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.toggle('active', s.dataset.color === color));
  document.documentElement.style.setProperty('--accent', color);
  // Don't change template, just note the override
  state.accentColorOverride = color;
  updateResume();
}

function setFont(btn) {
  state.font = btn.dataset.font;
  document.querySelectorAll('.font-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  updateResume();
}

function setFontSize(val) {
  state.fontSize = parseFloat(val);
  document.getElementById('font-size-val').textContent = val;
  updateSlider('font-size-slider', val, 10, 14);
  updateResume();
}

function setLineSpacing(val) {
  state.lineHeight = parseFloat(val);
  document.getElementById('line-spacing-val').textContent = parseFloat(val).toFixed(1);
  updateSlider('line-spacing-slider', val, 1.2, 1.8);
  updateResume();
}

function toggleVisibility(section) {
  state.visibility[section] = document.getElementById('vis-' + section).checked;
  updateResume();
}

function updateSlider(id, val, min, max) {
  const pct = ((val - min) / (max - min)) * 100;
  const slider = document.getElementById(id);
  if (slider) slider.style.background = `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, rgba(255,255,255,0.1) ${pct}%)`;
}

// ──────────────────────────────────────────────────────────────
// ZOOM
// ──────────────────────────────────────────────────────────────
function changeZoom(delta) {
  state.zoom = Math.max(40, Math.min(150, state.zoom + delta));
  applyZoom();
}
function applyZoom() {
  const wrapper = document.getElementById('resume-scale-wrapper');
  wrapper.style.transform = `scale(${state.zoom / 100})`;
  document.getElementById('zoom-label').textContent = state.zoom + '%';
}

// ──────────────────────────────────────────────────────────────
// CHAR COUNT
// ──────────────────────────────────────────────────────────────
function updateCharCount() {
  const s = document.getElementById('f-summary');
  const c = document.getElementById('summary-chars');
  if (s && c) c.textContent = s.value.length;
}

// ──────────────────────────────────────────────────────────────
// TEMPLATE GALLERY
// ──────────────────────────────────────────────────────────────
function buildGallery() {
  if (!window.TEMPLATES) return;
  renderGalleryItems(window.TEMPLATES);
}

function renderGalleryItems(templates) {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = '';

  templates.forEach(tpl => {
    const div = document.createElement('div');
    div.className = `gallery-item${state.templateId === tpl.id ? ' selected' : ''}`;
    div.id = `gtpl-${tpl.id}`;
    div.onclick = () => selectTemplate(tpl.id);
    div.innerHTML = `
      <div class="gallery-thumb gt-${tpl.layoutId}" style="--t-color:${tpl.scheme.accent};">
        ${buildThumbHTML(tpl.layoutId, tpl.scheme)}
      </div>
      <div class="gallery-item-name" title="${tpl.name}">${tpl.name}</div>
      <div class="gallery-item-cat">${tpl.layout.label}</div>
    `;
    grid.appendChild(div);
  });

  document.getElementById('gallery-count').textContent =
    `${templates.length} template${templates.length !== 1 ? 's' : ''} ${galleryCategory !== 'All' ? 'in ' + galleryCategory : 'across all categories'}`;
}

function buildThumbHTML(layoutId, scheme) {
  const c = scheme.accent;
  const layouts = {
    classic: `<div class="gtb-header" style="background:${scheme.headerBg};"></div>
      <div class="gtb-lines"><div class="gtb-line w80 dark"></div><div class="gtb-line w60"></div><div class="gtb-line wfull"></div><div class="gtb-line w90"></div><div class="gtb-line w80"></div></div>`,
    sidebar: `<div class="gtb-sidebar" style="background:${scheme.sidebarBg};"></div>
      <div class="gtb-sidebar-lines"><div class="gtb-line w80 dark"></div><div class="gtb-line w60"></div><div class="gtb-line wfull"></div><div class="gtb-line w90"></div><div class="gtb-line w80"></div></div>`,
    executive: `<div class="gtb-header" style="background:${scheme.execBg};"></div>
      <div class="gtb-stripe" style="background:${c};"></div>
      <div class="gtb-lines"><div class="gtb-line w80 dark"></div><div class="gtb-line w60"></div><div class="gtb-line wfull"></div><div class="gtb-line w90"></div></div>`,
    minimal: `<div class="gtb-line-thick"></div>
      <div class="gtb-lines" style="top:28%;"><div class="gtb-line w80 dark"></div><div class="gtb-line w60"></div><div class="gtb-line wfull"></div><div class="gtb-line w90"></div><div class="gtb-line w80"></div></div>`,
    creative: `<div class="gtb-bar" style="background:${c};"></div>
      <div class="gtb-accent" style="background:${c};"></div>
      <div class="gtb-lines" style="left:12%;"><div class="gtb-line w80 dark"></div><div class="gtb-line w60"></div><div class="gtb-line wfull"></div><div class="gtb-line w90"></div></div>`,
    split: `<div class="gtb-header" style="background:${scheme.headerBg};"></div>
      <div class="gtb-divider"></div>
      <div class="gtb-lines" style="right:52%;"><div class="gtb-line w80"></div><div class="gtb-line w60"></div><div class="gtb-line w80"></div></div>
      <div class="gtb-lines" style="left:52%;"><div class="gtb-line w80"></div><div class="gtb-line w60"></div><div class="gtb-line w80"></div></div>`,
    compact: `<div class="gtb-header" style="background:${scheme.headerBg};"></div>
      <div class="gtb-lines"><div class="gtb-line w60 dark"></div><div class="gtb-line wfull"></div><div class="gtb-line w90"></div><div class="gtb-line wfull"></div><div class="gtb-line w80"></div><div class="gtb-line wfull"></div></div>`
  };
  return layouts[layoutId] || '';
}

function selectTemplate(id) {
  state.templateId = id;
  // Update gallery selection
  document.querySelectorAll('.gallery-item').forEach(el => el.classList.remove('selected'));
  const el = document.getElementById(`gtpl-${id}`);
  if (el) el.classList.add('selected');

  // Update name display
  const tpl = window.getTemplateById(id);
  if (tpl) {
    const nameEl = document.getElementById('current-template-name');
    if (nameEl) nameEl.textContent = tpl.name;
    const chipEl = document.getElementById('tpl-chip');
    if (chipEl) chipEl.textContent = `✨ ${tpl.name}`;
  }

  updateResume();
  closeGallery();
  showToast(`Template: ${tpl ? tpl.name : id}`);
}

function openGallery() {
  document.getElementById('gallery-overlay').classList.remove('hidden');
  document.getElementById('gallery-search').value = '';
  filterGallery();
}

function closeGallery() {
  document.getElementById('gallery-overlay').classList.add('hidden');
}

function closeGalleryOutside(e) {
  if (e.target === document.getElementById('gallery-overlay')) closeGallery();
}

function filterByCategory(cat, btn) {
  galleryCategory = cat;
  document.querySelectorAll('.gfilter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterGallery();
}

function filterGallery() {
  if (!window.TEMPLATES) return;
  const query = (document.getElementById('gallery-search')?.value || '').toLowerCase();
  let items = window.getTemplates(galleryCategory);
  if (query) items = items.filter(t => t.name.toLowerCase().includes(query) || t.scheme.id.includes(query) || t.layoutId.includes(query));
  renderGalleryItems(items);
}

// ──────────────────────────────────────────────────────────────
// AI PANEL
// ──────────────────────────────────────────────────────────────
function toggleAIPanel() {
  const overlay = document.getElementById('ai-overlay');
  overlay.classList.toggle('hidden');
  const btn = document.getElementById('btn-ai-panel');
  btn.classList.toggle('active', !overlay.classList.contains('hidden'));
}

function closeAIOutside(e) {
  if (e.target === document.getElementById('ai-overlay')) toggleAIPanel();
}

function switchAITab(tab) {
  document.querySelectorAll('.ai-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ai-tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('aitab-' + tab).classList.add('active');
  document.getElementById('aic-' + tab).classList.add('active');
}

function saveAPIKey() {
  const key = document.getElementById('ai-api-key').value.trim();
  if (!key || key.length < 10) {
    showKeyStatus('❌ Invalid API key', 'error');
    return;
  }
  window.aiAgent.setApiKey(key);
  showKeyStatus('✅ API key saved!', 'ok');
}

function showKeyStatus(msg, cls) {
  const el = document.getElementById('ai-key-status');
  el.textContent = msg;
  el.className = 'ai-key-status ' + cls;
  setTimeout(() => { el.textContent = ''; el.className = 'ai-key-status'; }, 4000);
}

function aiShowLoading(msg = 'Generating with AI...') {
  document.getElementById('ai-loading').classList.remove('hidden');
  document.getElementById('ai-loading-text').textContent = msg;
}
function aiHideLoading() {
  document.getElementById('ai-loading').classList.add('hidden');
}

// ── AI: Generate Summary ──────────────────────────────────────
async function runGenerateSummary() {
  const role = document.getElementById('ai-role').value;
  const years = document.getElementById('ai-years').value;
  const industry = document.getElementById('ai-industry').value;
  const skillsInput = document.getElementById('ai-skills-input').value;
  const tone = document.getElementById('ai-tone').value;

  aiShowLoading('Writing your professional summary...');
  const result = document.getElementById('ai-summary-result');

  try {
    const text = await window.aiAgent.generateSummary({ role, years, industry, skills: skillsInput, tone });
    result.classList.remove('hidden');
    result.innerHTML = `
      <div class="ai-result-header">
        <span class="ai-result-label">✨ AI Summary</span>
        <div class="ai-result-actions">
          <button class="ai-result-btn" onclick="applySummary(${JSON.stringify(text).replace(/"/g,'&quot;')})">Apply to Resume</button>
        </div>
      </div>
      <div class="ai-result-text">${text}</div>`;
  } catch (err) {
    result.classList.remove('hidden');
    result.innerHTML = `<div style="color:#f87171;font-size:12px;">❌ ${err.message}</div>`;
  } finally {
    aiHideLoading();
  }
}

function applySummary(text) {
  const el = document.getElementById('f-summary');
  if (el) { el.value = text; updateResume(); updateATSScore(); }
  showToast('✅ Summary applied to resume!');
}

// ── AI: Quick Summary from summary field ─────────────────────
async function aiQuickSummary() {
  const role = document.getElementById('f-title').value || 'Professional';
  const skills = document.getElementById('f-techSkills').value || '';

  // Switch to AI panel, summary tab
  toggleAIPanel();
  switchAITab('summary');

  document.getElementById('ai-role').value = role;
  document.getElementById('ai-skills-input').value = skills.split(',').slice(0,6).join(', ');
}

// ── AI: Build Full Resume ─────────────────────────────────────
async function runBuildResume() {
  const firstName = document.getElementById('ai-build-fname').value || 'Alex';
  const lastName  = document.getElementById('ai-build-lname').value || 'Johnson';
  const role      = document.getElementById('ai-build-role').value;
  const level     = document.getElementById('ai-build-level').value;
  const industry  = document.getElementById('ai-build-industry').value;
  const company   = document.getElementById('ai-build-company').value;

  if (!role) { showToast('⚠️ Please enter a target role'); return; }

  aiShowLoading('Building your complete resume...');
  const result = document.getElementById('ai-build-result');

  try {
    const data = await window.aiAgent.buildFullResume({ firstName, lastName, role, level, industry, targetCompany: company });
    result.classList.remove('hidden');
    result.innerHTML = `
      <div class="ai-result-header">
        <span class="ai-result-label">✅ Resume Ready</span>
        <div class="ai-result-actions">
          <button class="ai-result-btn" onclick="applyFullResume(${JSON.stringify(JSON.stringify(data)).replace(/'/g,"&#39;")})">Apply to Editor</button>
        </div>
      </div>
      <div class="ai-result-text">AI created a complete resume for <strong>${firstName} ${lastName}</strong> as a <strong>${role}</strong>. Click "Apply to Editor" to fill in all fields.</div>`;
  } catch (err) {
    result.classList.remove('hidden');
    result.innerHTML = `<div style="color:#f87171;font-size:12px;">❌ ${err.message}</div>`;
  } finally {
    aiHideLoading();
  }
}

function applyFullResume(dataJson) {
  try {
    const d = JSON.parse(dataJson);

    set('f-firstName', d.firstName || document.getElementById('ai-build-fname').value || '');
    set('f-lastName',  d.lastName  || document.getElementById('ai-build-lname').value || '');
    set('f-title',     d.title || '');
    set('f-summary',   d.summary || '');
    set('f-techSkills', (d.techSkills || []).join(', '));
    set('f-softSkills', (d.softSkills || []).join(', '));

    // Clear & re-add experience
    document.getElementById('experience-list').innerHTML = '';
    state.experience = []; expCount = 0;
    (d.experience || []).forEach(e => addExperience({
      role: e.role, company: e.company,
      startDate: e.start, endDate: e.end,
      current: e.end === 'Present',
      bullets: (e.bullets || []).join('\n')
    }));

    // Clear & re-add education
    document.getElementById('education-list').innerHTML = '';
    state.education = []; eduCount = 0;
    (d.education || []).forEach(e => addEducation({
      degree: e.degree, field: e.field, institution: e.institution,
      startDate: e.startDate, endDate: e.endDate, gpa: e.gpa
    }));

    // Clear & re-add certs
    document.getElementById('certs-list').innerHTML = '';
    state.certs = []; certCount = 0;
    (d.certifications || []).forEach(c => addCert({ name: c.name, issuer: c.issuer, year: c.year }));

    // Clear & re-add projects
    document.getElementById('projects-list').innerHTML = '';
    state.projects = []; projCount = 0;
    (d.projects || []).forEach(p => addProject({ name: p.name, tech: p.tech, url: p.url, desc: p.desc }));

    updateResume(); updateATSScore();
    toggleAIPanel();
    showToast('🚀 AI Resume applied to editor!');
  } catch (err) {
    showToast('❌ Failed to apply: ' + err.message);
  }
}

// ── AI: Improve Summary ──────────────────────────────────────
async function runImproveSummary() {
  const current = document.getElementById('f-summary')?.value || '';
  const role = document.getElementById('f-title')?.value || '';

  aiShowLoading('Improving your summary...');
  const result = document.getElementById('ai-improve-result');

  try {
    const improved = await window.aiAgent.improveSummary(current, role);
    result.classList.remove('hidden');
    result.innerHTML = `
      <div class="ai-result-header">
        <span class="ai-result-label">⚡ Improved</span>
        <button class="ai-result-btn" onclick="applySummary('${improved.replace(/'/g,"\\'")}')">Apply</button>
      </div>
      <div class="ai-result-text">${improved}</div>`;
  } catch (err) {
    result.classList.remove('hidden');
    result.innerHTML = `<div style="color:#f87171;font-size:12px;">❌ ${err.message}</div>`;
  } finally {
    aiHideLoading();
  }
}

// ── AI: Generate Bullets (inline) ────────────────────────────
async function aiGenerateBulletsInline(expId) {
  const role = document.getElementById(`exp-role-${expId}`)?.value || '';
  const company = document.getElementById(`exp-company-${expId}`)?.value || '';

  if (!role) { showToast('⚠️ Enter a job title first'); return; }

  toggleAIPanel();
  switchAITab('improve');
  document.getElementById('ai-bullets-role').value = role;
  document.getElementById('ai-bullets-company').value = company;
}

async function runGenerateBullets() {
  const role = document.getElementById('ai-bullets-role').value;
  const company = document.getElementById('ai-bullets-company').value;
  const context = document.getElementById('ai-bullets-context').value;

  aiShowLoading('Generating achievement bullets...');
  const result = document.getElementById('ai-bullets-result');

  try {
    const bullets = await window.aiAgent.generateBullets({ role, company, responsibilities: context });
    result.classList.remove('hidden');
    result.innerHTML = `
      <div class="ai-result-header">
        <span class="ai-result-label">✅ Bullets Generated</span>
      </div>
      <div class="ai-result-text">${bullets.map((b,i) => `<div style="margin-bottom:6px;">${i+1}. ${b}</div>`).join('')}</div>`;
  } catch (err) {
    result.classList.remove('hidden');
    result.innerHTML = `<div style="color:#f87171;font-size:12px;">❌ ${err.message}</div>`;
  } finally {
    aiHideLoading();
  }
}

// ── AI: Job Match ─────────────────────────────────────────────
async function runJobMatch() {
  const desc = document.getElementById('ai-job-desc').value;

  aiShowLoading('Analyzing job description...');
  const result = document.getElementById('ai-jobmatch-result');

  try {
    const analysis = await window.aiAgent.analyzeJobDescription(desc);
    const score = analysis.matchScore || 0;
    const scoreColor = score >= 70 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';

    result.classList.remove('hidden');
    result.innerHTML = `
      <div class="job-match-grid">
        <div class="match-score-big" style="color:${scoreColor};">${score}% <span style="font-size:14px;color:var(--text-secondary);">match</span></div>
        <div>
          <div class="match-section-title">Key Technical Skills</div>
          <div class="match-chips">${(analysis.technicalSkills||[]).map(s=>`<span class="match-chip">${s}</span>`).join('')}</div>
        </div>
        <div>
          <div class="match-section-title">Keywords to Add</div>
          <div class="match-chips">${(analysis.keywords||[]).map(s=>`<span class="match-chip warn">${s}</span>`).join('')}</div>
        </div>
        ${(analysis.missingFromResume||[]).length ? `
        <div>
          <div class="match-section-title">Suggestions</div>
          ${analysis.missingFromResume.map(s=>`<div style="font-size:11px;margin:3px 0;color:var(--text-secondary);">▸ ${s}</div>`).join('')}
        </div>` : ''}
      </div>`;
  } catch (err) {
    result.classList.remove('hidden');
    result.innerHTML = `<div style="color:#f87171;font-size:12px;">❌ ${err.message}</div>`;
  } finally {
    aiHideLoading();
  }
}

// ──────────────────────────────────────────────────────────────
// PDF DOWNLOAD
// ──────────────────────────────────────────────────────────────
async function downloadPDF() {
  const btn = document.getElementById('btn-download');
  btn.classList.add('loading');
  btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Generating...`;

  const data = getFormData();
  const name = (data.firstName && data.lastName) ? `${data.firstName}_${data.lastName}_Resume` : 'Resume';
  const resume = document.getElementById('resume');

  try {
    const opt = {
      margin: 0, filename: `${name}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true, width: 794, windowWidth: 794 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    await html2pdf().set(opt).from(resume).save();
    showToast('✅ Resume downloaded successfully!');
  } catch (err) {
    showToast('❌ Download failed. Please try again.');
    console.error(err);
  }

  btn.classList.remove('loading');
  btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download PDF`;
}

// ──────────────────────────────────────────────────────────────
// TOAST
// ──────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ──────────────────────────────────────────────────────────────
// KEYBOARD SHORTCUTS
// ──────────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'd') { e.preventDefault(); downloadPDF(); }
  if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); showToast('💾 Changes auto-saved (live)'); }
  if ((e.ctrlKey || e.metaKey) && e.key === '1') { e.preventDefault(); switchTab('editor'); }
  if ((e.ctrlKey || e.metaKey) && e.key === '2') { e.preventDefault(); switchTab('design'); }
  if (e.key === 'Escape') {
    closeGallery();
    const ai = document.getElementById('ai-overlay');
    if (!ai.classList.contains('hidden')) toggleAIPanel();
  }
});
