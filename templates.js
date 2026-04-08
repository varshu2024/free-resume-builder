/* ============================================================
   templates.js — 112 Parametric Resume Templates
   7 Layouts × 16 Color Schemes = 112 unique templates
   ============================================================ */

// ──────────────────────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────────────────────
function _esc(s) {
  if (!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function _fmtDate(val) {
  if (!val) return '';
  if (val === 'Present') return 'Present';
  const p = val.split('-');
  if (p.length >= 2) {
    const m = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${m[parseInt(p[1])-1]} ${p[0]}`;
  }
  return val;
}
function _bullets(list, color) {
  if (!list || !list.length) return '';
  return `<ul style="margin:4px 0 0 12px;padding:0;">${
    list.map(b => `<li style="font-size:10.5px;color:#334155;line-height:1.55;margin-bottom:2px;padding-left:2px;">${_esc(b)}</li>`).join('')
  }</ul>`;
}
function _chips(skills, bg, text, border) {
  if (!skills || !skills.length) return '';
  return `<div style="display:flex;flex-wrap:wrap;gap:5px;">${
    skills.map(s=>`<span style="padding:2px 8px;background:${bg};color:${text};border:1px solid ${border};border-radius:3px;font-size:10px;">${_esc(s)}</span>`).join('')
  }</div>`;
}
function _contactLine(d, color) {
  const parts = [];
  if (d.email)    parts.push(`✉ ${_esc(d.email)}`);
  if (d.phone)    parts.push(`📞 ${_esc(d.phone)}`);
  if (d.location) parts.push(`📍 ${_esc(d.location)}`);
  if (d.linkedin) parts.push(`🔗 ${_esc(d.linkedin)}`);
  if (d.website)  parts.push(`🌐 ${_esc(d.website)}`);
  return parts.map(p=>`<span style="font-size:10px;color:${color};margin-right:14px;white-space:nowrap;">${p}</span>`).join('');
}
function _sectionHead(title, style) { return style(title); }

// ──────────────────────────────────────────────────────────────
// COLOR SCHEMES — 16 total
// ──────────────────────────────────────────────────────────────
const COLOR_SCHEMES = [
  {
    id:'indigo', name:'Indigo', category:'Professional',
    accent:'#6366f1', accentDark:'#4338ca', accentLight:'#a5b4fc',
    headerBg:'linear-gradient(135deg,#6366f1,#8b5cf6)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#4f46e5,#7c3aed)', sidebarText:'#fff',
    execBg:'#1e1b4b', execText:'#fff', execAccent:'#6366f1',
    chipBg:'#eef2ff', chipText:'#3730a3', chipBorder:'#c7d2fe',
    divider:'#c7d2fe', bodyText:'#1e1b4b'
  },
  {
    id:'sky', name:'Ocean Blue', category:'Professional',
    accent:'#0ea5e9', accentDark:'#0284c7', accentLight:'#7dd3fc',
    headerBg:'linear-gradient(135deg,#0ea5e9,#6366f1)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#0284c7,#0369a1)', sidebarText:'#fff',
    execBg:'#0c4a6e', execText:'#fff', execAccent:'#0ea5e9',
    chipBg:'#e0f2fe', chipText:'#0c4a6e', chipBorder:'#bae6fd',
    divider:'#bae6fd', bodyText:'#0c4a6e'
  },
  {
    id:'emerald', name:'Emerald', category:'Modern',
    accent:'#10b981', accentDark:'#059669', accentLight:'#6ee7b7',
    headerBg:'linear-gradient(135deg,#10b981,#0891b2)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#059669,#047857)', sidebarText:'#fff',
    execBg:'#064e3b', execText:'#fff', execAccent:'#10b981',
    chipBg:'#ecfdf5', chipText:'#064e3b', chipBorder:'#a7f3d0',
    divider:'#a7f3d0', bodyText:'#064e3b'
  },
  {
    id:'amber', name:'Amber Gold', category:'Creative',
    accent:'#f59e0b', accentDark:'#d97706', accentLight:'#fcd34d',
    headerBg:'linear-gradient(135deg,#f59e0b,#ef4444)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#d97706,#b45309)', sidebarText:'#fff',
    execBg:'#451a03', execText:'#fff', execAccent:'#f59e0b',
    chipBg:'#fffbeb', chipText:'#451a03', chipBorder:'#fde68a',
    divider:'#fde68a', bodyText:'#451a03'
  },
  {
    id:'rose', name:'Rose Red', category:'Creative',
    accent:'#f43f5e', accentDark:'#e11d48', accentLight:'#fda4af',
    headerBg:'linear-gradient(135deg,#f43f5e,#f97316)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#e11d48,#be123c)', sidebarText:'#fff',
    execBg:'#4c0519', execText:'#fff', execAccent:'#f43f5e',
    chipBg:'#fff1f2', chipText:'#4c0519', chipBorder:'#fecdd3',
    divider:'#fecdd3', bodyText:'#4c0519'
  },
  {
    id:'violet', name:'Violet', category:'Modern',
    accent:'#7c3aed', accentDark:'#6d28d9', accentLight:'#c4b5fd',
    headerBg:'linear-gradient(135deg,#7c3aed,#db2777)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#6d28d9,#5b21b6)', sidebarText:'#fff',
    execBg:'#2e1065', execText:'#fff', execAccent:'#7c3aed',
    chipBg:'#f5f3ff', chipText:'#2e1065', chipBorder:'#ddd6fe',
    divider:'#ddd6fe', bodyText:'#2e1065'
  },
  {
    id:'pink', name:'Magenta', category:'Creative',
    accent:'#ec4899', accentDark:'#db2777', accentLight:'#f9a8d4',
    headerBg:'linear-gradient(135deg,#ec4899,#8b5cf6)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#db2777,#be185d)', sidebarText:'#fff',
    execBg:'#500724', execText:'#fff', execAccent:'#ec4899',
    chipBg:'#fdf2f8', chipText:'#500724', chipBorder:'#fbcfe8',
    divider:'#fbcfe8', bodyText:'#500724'
  },
  {
    id:'navy', name:'Navy', category:'Executive',
    accent:'#1e40af', accentDark:'#1e3a8a', accentLight:'#93c5fd',
    headerBg:'linear-gradient(135deg,#1e40af,#1e3a8a)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#1e3a8a,#172554)', sidebarText:'#fff',
    execBg:'#172554', execText:'#fff', execAccent:'#3b82f6',
    chipBg:'#eff6ff', chipText:'#1e3a8a', chipBorder:'#bfdbfe',
    divider:'#bfdbfe', bodyText:'#1e3a8a'
  },
  {
    id:'teal', name:'Teal', category:'Modern',
    accent:'#0d9488', accentDark:'#0f766e', accentLight:'#5eead4',
    headerBg:'linear-gradient(135deg,#0d9488,#0891b2)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#0f766e,#115e59)', sidebarText:'#fff',
    execBg:'#042f2e', execText:'#fff', execAccent:'#0d9488',
    chipBg:'#f0fdfa', chipText:'#042f2e', chipBorder:'#99f6e4',
    divider:'#99f6e4', bodyText:'#042f2e'
  },
  {
    id:'orange', name:'Sunset', category:'Creative',
    accent:'#ea580c', accentDark:'#c2410c', accentLight:'#fdba74',
    headerBg:'linear-gradient(135deg,#ea580c,#d97706)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#c2410c,#9a3412)', sidebarText:'#fff',
    execBg:'#431407', execText:'#fff', execAccent:'#ea580c',
    chipBg:'#fff7ed', chipText:'#431407', chipBorder:'#fed7aa',
    divider:'#fed7aa', bodyText:'#431407'
  },
  {
    id:'crimson', name:'Crimson', category:'Executive',
    accent:'#dc2626', accentDark:'#b91c1c', accentLight:'#fca5a5',
    headerBg:'linear-gradient(135deg,#dc2626,#9f1239)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#b91c1c,#991b1b)', sidebarText:'#fff',
    execBg:'#450a0a', execText:'#fff', execAccent:'#dc2626',
    chipBg:'#fef2f2', chipText:'#450a0a', chipBorder:'#fecaca',
    divider:'#fecaca', bodyText:'#450a0a'
  },
  {
    id:'slate', name:'Slate Pro', category:'Minimal',
    accent:'#475569', accentDark:'#334155', accentLight:'#94a3b8',
    headerBg:'linear-gradient(135deg,#334155,#475569)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#1e293b,#0f172a)', sidebarText:'#fff',
    execBg:'#0f172a', execText:'#fff', execAccent:'#64748b',
    chipBg:'#f8fafc', chipText:'#334155', chipBorder:'#cbd5e1',
    divider:'#cbd5e1', bodyText:'#1e293b'
  },
  {
    id:'forest', name:'Forest', category:'Professional',
    accent:'#15803d', accentDark:'#166534', accentLight:'#86efac',
    headerBg:'linear-gradient(135deg,#15803d,#0f766e)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#166534,#14532d)', sidebarText:'#fff',
    execBg:'#052e16', execText:'#fff', execAccent:'#22c55e',
    chipBg:'#f0fdf4', chipText:'#052e16', chipBorder:'#bbf7d0',
    divider:'#bbf7d0', bodyText:'#052e16'
  },
  {
    id:'purple', name:'Royal Purple', category:'Executive',
    accent:'#9333ea', accentDark:'#7e22ce', accentLight:'#d8b4fe',
    headerBg:'linear-gradient(135deg,#9333ea,#4f46e5)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#7e22ce,#6b21a8)', sidebarText:'#fff',
    execBg:'#3b0764', execText:'#fff', execAccent:'#a855f7',
    chipBg:'#faf5ff', chipText:'#3b0764', chipBorder:'#e9d5ff',
    divider:'#e9d5ff', bodyText:'#3b0764'
  },
  {
    id:'coral', name:'Coral', category:'Creative',
    accent:'#fb7185', accentDark:'#f43f5e', accentLight:'#fda4af',
    headerBg:'linear-gradient(135deg,#fb7185,#fb923c)', headerText:'#fff',
    sidebarBg:'linear-gradient(180deg,#f43f5e,#e11d48)', sidebarText:'#fff',
    execBg:'#4c0519', execText:'#fff', execAccent:'#fb7185',
    chipBg:'#fff1f2', chipText:'#4c0519', chipBorder:'#fecdd3',
    divider:'#fecdd3', bodyText:'#4c0519'
  },
  {
    id:'midnight', name:'Midnight', category:'Modern',
    accent:'#818cf8', accentDark:'#6366f1', accentLight:'#c7d2fe',
    headerBg:'linear-gradient(135deg,#1e1b4b,#312e81)', headerText:'#e0e7ff',
    sidebarBg:'linear-gradient(180deg,#0f0e1f,#1e1b4b)', sidebarText:'#e0e7ff',
    execBg:'#030712', execText:'#f0f9ff', execAccent:'#818cf8',
    chipBg:'#1e1b4b', chipText:'#c7d2fe', chipBorder:'#3730a3',
    divider:'#312e81', bodyText:'#1e1b4b'
  }
];

// ──────────────────────────────────────────────────────────────
// LAYOUT 1: CLASSIC — gradient header, single column
// ──────────────────────────────────────────────────────────────
function layoutClassic(d, s, vis) {
  let html = `<div style="font-family:'Arial',sans-serif;color:#1a1a2e;background:white;min-height:297mm;">
  <div style="background:${s.headerBg};color:${s.headerText};padding:22px 26px 18px;">
    <div style="font-size:22px;font-weight:800;letter-spacing:-0.02em;text-transform:uppercase;">${_esc(d.firstName)} ${_esc(d.lastName)}</div>
    ${d.title?`<div style="font-size:12px;opacity:0.9;margin:2px 0 10px;">${_esc(d.title)}</div>`:''}
    <div style="display:flex;flex-wrap:wrap;">${_contactLine(d,'rgba(255,255,255,0.9)')}</div>
  </div>
  <div style="padding:16px 26px 26px;">`;

  if (vis.summary && d.summary) {
    html += sHead('PROFESSIONAL SUMMARY', s.accent) + `<p style="font-size:10.5px;color:#334155;line-height:1.55;margin-bottom:16px;">${_esc(d.summary)}</p>`;
  }
  if (vis.experience && d.experience.length) {
    html += sHead('WORK EXPERIENCE', s.accent);
    d.experience.forEach(e => {
      html += `<div style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div><div style="font-size:12px;font-weight:700;color:#0f172a;">${_esc(e.role)}</div>
          <div style="font-size:11px;color:#475569;">${_esc(e.company)}</div></div>
          <div style="font-size:10px;color:#64748b;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
        </div>${_bullets(e.bullets, s.accent)}</div>`;
    });
    html += '<div style="margin-bottom:4px;"></div>';
  }
  if (vis.education && d.education.length) {
    html += sHead('EDUCATION', s.accent);
    d.education.forEach(e => {
      html += `<div style="margin-bottom:10px;display:flex;justify-content:space-between;">
        <div><div style="font-size:12px;font-weight:700;">${_esc(e.institution)}</div>
        <div style="font-size:11px;color:#475569;">${_esc(e.degree)}${e.field?', '+_esc(e.field):''}${e.gpa?' · GPA '+_esc(e.gpa):''}</div></div>
        <div style="font-size:10px;color:#64748b;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
      </div>`;
    });
  }
  if (vis.skills && (d.techSkills.length||d.softSkills.length)) {
    html += sHead('SKILLS', s.accent) + _chips([...d.techSkills,...d.softSkills], s.chipBg, s.chipText, s.chipBorder) + '<div style="margin-bottom:14px;"></div>';
  }
  if (vis.certs && d.certs.length) {
    html += sHead('CERTIFICATIONS', s.accent);
    d.certs.forEach(c => { html += `<div style="margin-bottom:8px;display:flex;justify-content:space-between;"><div style="font-size:11px;font-weight:600;">${_esc(c.name)}</div><div style="font-size:10px;color:#64748b;">${_esc(c.issuer)} · ${_esc(c.year)}</div></div>`; });
  }
  if (vis.projects && d.projects.length) {
    html += sHead('PROJECTS', s.accent);
    d.projects.forEach(p => {
      html += `<div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;">
          <div style="font-size:11px;font-weight:700;">${_esc(p.name)}${p.tech?` <span style="font-weight:400;font-size:10px;color:#64748b;">· ${_esc(p.tech)}</span>`:''}</div>
          ${p.url?`<div style="font-size:10px;color:#64748b;">${_esc(p.url)}</div>`:''}
        </div>
        ${p.desc?`<p style="font-size:10.5px;color:#475569;margin:3px 0 0;">${_esc(p.desc)}</p>`:''}
      </div>`;
    });
  }
  html += '</div></div>';
  return html;
}

// ──────────────────────────────────────────────────────────────
// LAYOUT 2: SIDEBAR — colored left sidebar
// ──────────────────────────────────────────────────────────────
function layoutSidebar(d, s, vis) {
  let sidebar = `<div style="width:72mm;min-height:297mm;background:${s.sidebarBg};padding:22px 14px;color:${s.sidebarText};flex-shrink:0;box-sizing:border-box;">
    <div style="font-size:19px;font-weight:800;line-height:1.1;margin-bottom:3px;">${_esc(d.firstName)}<br/>${_esc(d.lastName)}</div>
    ${d.title?`<div style="font-size:10px;opacity:0.8;margin-bottom:16px;">${_esc(d.title)}</div>`:''}
    <div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;opacity:.6;border-bottom:1px solid rgba(255,255,255,.2);padding-bottom:3px;margin-bottom:8px;">Contact</div>`;
  if (d.email)    sidebar += `<div style="font-size:9.5px;opacity:.9;margin-bottom:5px;">✉ ${_esc(d.email)}</div>`;
  if (d.phone)    sidebar += `<div style="font-size:9.5px;opacity:.9;margin-bottom:5px;">📞 ${_esc(d.phone)}</div>`;
  if (d.location) sidebar += `<div style="font-size:9.5px;opacity:.9;margin-bottom:5px;">📍 ${_esc(d.location)}</div>`;
  if (d.linkedin) sidebar += `<div style="font-size:9.5px;opacity:.9;margin-bottom:5px;">🔗 ${_esc(d.linkedin)}</div>`;
  if (d.website)  sidebar += `<div style="font-size:9.5px;opacity:.9;margin-bottom:5px;">🌐 ${_esc(d.website)}</div>`;

  if (vis.skills && (d.techSkills.length||d.softSkills.length)) {
    sidebar += `<div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;opacity:.6;border-bottom:1px solid rgba(255,255,255,.2);padding-bottom:3px;margin:14px 0 8px;">Skills</div>`;
    [...d.techSkills,...d.softSkills].forEach(sk => {
      sidebar += `<div style="font-size:9.5px;opacity:.9;margin-bottom:4px;padding-left:8px;position:relative;">• ${_esc(sk)}</div>`;
    });
  }
  if (vis.certs && d.certs.length) {
    sidebar += `<div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;opacity:.6;border-bottom:1px solid rgba(255,255,255,.2);padding-bottom:3px;margin:14px 0 8px;">Certifications</div>`;
    d.certs.forEach(c => { sidebar += `<div style="font-size:9px;opacity:.85;margin-bottom:6px;line-height:1.4;">${_esc(c.name)}<br/><span style="opacity:.6;">${_esc(c.issuer)} · ${_esc(c.year)}</span></div>`; });
  }
  sidebar += '</div>';

  let main = `<div style="flex:1;padding:22px 20px;box-sizing:border-box;">`;
  if (vis.summary && d.summary) {
    main += mSHead('Professional Summary', s.accent) + `<p style="font-size:10.5px;color:#334155;line-height:1.55;margin-bottom:14px;">${_esc(d.summary)}</p>`;
  }
  if (vis.experience && d.experience.length) {
    main += mSHead('Work Experience', s.accent);
    d.experience.forEach(e => {
      main += `<div style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;">
          <div><div style="font-size:12px;font-weight:700;">${_esc(e.role)}</div><div style="font-size:11px;color:#64748b;">${_esc(e.company)}</div></div>
          <div style="font-size:10px;color:#94a3b8;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
        </div>${_bullets(e.bullets, s.accent)}</div>`;
    });
  }
  if (vis.education && d.education.length) {
    main += mSHead('Education', s.accent);
    d.education.forEach(e => {
      main += `<div style="margin-bottom:10px;display:flex;justify-content:space-between;">
        <div><div style="font-size:12px;font-weight:700;">${_esc(e.institution)}</div>
        <div style="font-size:11px;color:#64748b;">${_esc(e.degree)}${e.field?', '+_esc(e.field):''}${e.gpa?' · GPA '+_esc(e.gpa):''}</div></div>
        <div style="font-size:10px;color:#94a3b8;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
      </div>`;
    });
  }
  if (vis.projects && d.projects.length) {
    main += mSHead('Projects', s.accent);
    d.projects.forEach(p => {
      main += `<div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;">
          <div style="font-size:11px;font-weight:700;">${_esc(p.name)}${p.tech?` <span style="font-weight:400;color:#64748b;font-size:10px;">· ${_esc(p.tech)}</span>`:''}</div>
          ${p.url?`<div style="font-size:10px;color:#64748b;">${_esc(p.url)}</div>`:''}
        </div>${p.desc?`<p style="font-size:10.5px;color:#334155;margin:3px 0 0;">${_esc(p.desc)}</p>`:''}
      </div>`;
    });
  }
  main += '</div>';

  return `<div style="display:flex;min-height:297mm;font-family:'Arial',sans-serif;">${sidebar}${main}</div>`;
}

// ──────────────────────────────────────────────────────────────
// LAYOUT 3: EXECUTIVE — dark header, full width
// ──────────────────────────────────────────────────────────────
function layoutExecutive(d, s, vis) {
  const contactItems = [];
  if (d.email) contactItems.push(_esc(d.email));
  if (d.phone) contactItems.push(_esc(d.phone));
  if (d.location) contactItems.push(_esc(d.location));
  if (d.linkedin) contactItems.push(_esc(d.linkedin));
  if (d.website)  contactItems.push(_esc(d.website));

  let html = `<div style="font-family:'Arial',sans-serif;background:white;min-height:297mm;">
  <div style="background:${s.execBg};padding:22px 26px;display:flex;justify-content:space-between;align-items:flex-start;">
    <div>
      <div style="font-size:24px;font-weight:800;color:${s.execText};letter-spacing:-0.02em;">${_esc(d.firstName)} ${_esc(d.lastName)}</div>
      <div style="font-size:13px;color:${s.execAccent};font-weight:500;margin-top:3px;">${_esc(d.title)}</div>
    </div>
    <div style="text-align:right;">
      ${contactItems.map(i=>`<div style="font-size:10px;color:#94a3b8;margin-bottom:3px;">${i}</div>`).join('')}
    </div>
  </div>
  <div style="height:4px;background:linear-gradient(90deg,${s.execAccent},${s.accentLight},${s.accent});"></div>
  <div style="padding:18px 26px 26px;">`;

  if (vis.summary && d.summary) {
    html += eHead('Professional Summary', s.execAccent) + `<p style="font-size:10.5px;color:#1e293b;line-height:1.55;margin-bottom:16px;">${_esc(d.summary)}</p>`;
  }
  if (vis.experience && d.experience.length) {
    html += eHead('Professional Experience', s.execAccent);
    d.experience.forEach(e => {
      html += `<div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;">
          <div><div style="font-size:12px;font-weight:700;">${_esc(e.role)}</div><div style="font-size:11px;color:#64748b;">${_esc(e.company)}</div></div>
          <div style="font-size:10px;color:#94a3b8;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
        </div>${_bullets(e.bullets, s.execAccent)}</div>`;
    });
  }
  if (vis.education && d.education.length) {
    html += eHead('Education', s.execAccent);
    d.education.forEach(e => {
      html += `<div style="margin-bottom:10px;display:flex;justify-content:space-between;">
        <div><div style="font-size:12px;font-weight:700;">${_esc(e.institution)}</div>
        <div style="font-size:11px;color:#64748b;">${_esc(e.degree)}${e.field?', '+_esc(e.field):''}${e.gpa?' · GPA '+_esc(e.gpa):''}</div></div>
        <div style="font-size:10px;color:#94a3b8;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
      </div>`;
    });
  }
  if (vis.skills && (d.techSkills.length||d.softSkills.length)) {
    html += eHead('Core Competencies', s.execAccent) + _chips([...d.techSkills,...d.softSkills], '#f1f5f9', '#334155', '#e2e8f0') + '<div style="margin-bottom:14px;"></div>';
  }
  if (vis.certs && d.certs.length) {
    html += eHead('Certifications', s.execAccent);
    d.certs.forEach(c => { html += `<div style="margin-bottom:8px;display:flex;justify-content:space-between;"><span style="font-size:11px;font-weight:600;">${_esc(c.name)}</span><span style="font-size:10px;color:#64748b;">${_esc(c.issuer)} · ${_esc(c.year)}</span></div>`; });
  }
  if (vis.projects && d.projects.length) {
    html += eHead('Key Projects', s.execAccent);
    d.projects.forEach(p => {
      html += `<div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;"><span style="font-size:11px;font-weight:700;">${_esc(p.name)}${p.tech?` <span style="font-weight:400;color:#64748b;font-size:10px;">· ${_esc(p.tech)}</span>`:''}</span>${p.url?`<span style="font-size:10px;color:#64748b;">${_esc(p.url)}</span>`:''}</div>
        ${p.desc?`<p style="font-size:10.5px;color:#334155;margin:3px 0 0;">${_esc(p.desc)}</p>`:''}
      </div>`;
    });
  }
  html += '</div></div>';
  return html;
}

// ──────────────────────────────────────────────────────────────
// LAYOUT 4: MINIMAL — clean typographic, no background fills
// ──────────────────────────────────────────────────────────────
function layoutMinimal(d, s, vis) {
  const cParts = [];
  if (d.email) cParts.push(_esc(d.email));
  if (d.phone) cParts.push(_esc(d.phone));
  if (d.location) cParts.push(_esc(d.location));
  if (d.linkedin) cParts.push(_esc(d.linkedin));
  if (d.website)  cParts.push(_esc(d.website));

  let html = `<div style="font-family:'Georgia',serif;color:#1a1a2e;background:white;min-height:297mm;padding:28px;">
  <div style="border-bottom:1px solid #e2e8f0;padding-bottom:14px;margin-bottom:16px;">
    <div style="font-size:26px;font-weight:700;letter-spacing:-0.03em;color:#0f172a;">${_esc(d.firstName)} ${_esc(d.lastName)}</div>
    ${d.title?`<div style="font-size:13px;color:#64748b;margin:3px 0 10px;">${_esc(d.title)}</div>`:'<div style="margin-bottom:10px;"></div>'}
    <div style="display:flex;flex-wrap:wrap;gap:4px 14px;">${cParts.map(p=>`<span style="font-size:10px;color:#64748b;font-family:'Arial',sans-serif;">${p}</span>`).join('<span style="color:#cbd5e1;">·</span>')}</div>
  </div>`;

  if (vis.summary && d.summary) {
    html += minHead('Summary', s.accent) + `<p style="font-size:10.5px;color:#475569;line-height:1.6;margin-bottom:16px;">${_esc(d.summary)}</p>`;
  }
  if (vis.experience && d.experience.length) {
    html += minHead('Experience', s.accent);
    d.experience.forEach(e => {
      html += `<div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;">
          <div><div style="font-size:12px;font-weight:700;color:#0f172a;">${_esc(e.role)} <span style="font-weight:400;color:#64748b;font-size:11px;">at ${_esc(e.company)}</span></div></div>
          <div style="font-size:10px;color:#94a3b8;font-family:'Arial',sans-serif;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
        </div>${_bullets(e.bullets, s.accent)}</div>`;
    });
  }
  if (vis.education && d.education.length) {
    html += minHead('Education', s.accent);
    d.education.forEach(e => {
      html += `<div style="margin-bottom:10px;display:flex;justify-content:space-between;">
        <div><div style="font-size:12px;font-weight:700;">${_esc(e.institution)}</div><div style="font-size:11px;color:#64748b;">${_esc(e.degree)}${e.field?', '+_esc(e.field):''}${e.gpa?' · GPA '+_esc(e.gpa):''}</div></div>
        <div style="font-size:10px;color:#94a3b8;font-family:'Arial',sans-serif;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
      </div>`;
    });
  }
  if (vis.skills && (d.techSkills.length||d.softSkills.length)) {
    html += minHead('Skills', s.accent);
    html += `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:16px;">${[...d.techSkills,...d.softSkills].map(sk=>`<span style="font-size:10px;color:#475569;background:#f8fafc;border:1px solid #e2e8f0;padding:2px 8px;border-radius:99px;font-family:'Arial',sans-serif;">${_esc(sk)}</span>`).join('')}</div>`;
  }
  if (vis.certs && d.certs.length) {
    html += minHead('Certifications', s.accent);
    d.certs.forEach(c => { html += `<div style="margin-bottom:8px;display:flex;justify-content:space-between;"><span style="font-size:11px;font-weight:600;">${_esc(c.name)}</span><span style="font-size:10px;color:#64748b;">${_esc(c.issuer)} · ${_esc(c.year)}</span></div>`; });
  }
  if (vis.projects && d.projects.length) {
    html += minHead('Projects', s.accent);
    d.projects.forEach(p => {
      html += `<div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;"><span style="font-size:11px;font-weight:700;">${_esc(p.name)}${p.tech?` · <span style="font-weight:400;color:#64748b;font-size:10px;">${_esc(p.tech)}</span>`:''}</span>${p.url?`<span style="font-size:10px;color:#64748b;font-family:'Arial',sans-serif;">${_esc(p.url)}</span>`:''}</div>
        ${p.desc?`<p style="font-size:10.5px;color:#475569;margin:3px 0 0;">${_esc(p.desc)}</p>`:''}
      </div>`;
    });
  }
  html += '</div>';
  return html;
}

// ──────────────────────────────────────────────────────────────
// LAYOUT 5: CREATIVE — large bold name, diagonal accent
// ──────────────────────────────────────────────────────────────
function layoutCreative(d, s, vis) {
  let html = `<div style="font-family:'Arial',sans-serif;background:white;min-height:297mm;position:relative;overflow:hidden;">
  <div style="position:absolute;top:0;right:0;width:180px;height:180px;background:${s.accent};opacity:0.08;border-radius:0 0 0 180px;"></div>
  <div style="padding:28px 26px 16px;border-left:5px solid ${s.accent};">
    <div style="font-size:28px;font-weight:900;color:#0f172a;letter-spacing:-0.03em;line-height:1;">${_esc(d.firstName)}</div>
    <div style="font-size:28px;font-weight:900;color:${s.accent};letter-spacing:-0.03em;line-height:1;">${_esc(d.lastName)}</div>
    ${d.title?`<div style="font-size:13px;color:#64748b;margin:6px 0 12px;font-weight:500;">${_esc(d.title)}</div>`:'<div style="margin-bottom:12px;"></div>'}
    <div style="display:flex;flex-wrap:wrap;gap:4px 12px;">${_contactLine(d,'#64748b')}</div>
  </div>
  <div style="height:3px;background:linear-gradient(90deg,${s.accent},${s.accentLight},transparent);margin:0 26px;"></div>
  <div style="padding:16px 26px 26px;">`;

  if (vis.summary && d.summary) {
    html += crHead('About Me', s.accent) + `<p style="font-size:10.5px;color:#334155;line-height:1.6;margin-bottom:16px;">${_esc(d.summary)}</p>`;
  }
  if (vis.experience && d.experience.length) {
    html += crHead('Experience', s.accent);
    d.experience.forEach(e => {
      html += `<div style="margin-bottom:12px;padding-left:10px;border-left:2px solid ${s.accentLight};">
        <div style="display:flex;justify-content:space-between;">
          <div><div style="font-size:12px;font-weight:700;">${_esc(e.role)}</div><div style="font-size:11px;color:#64748b;">${_esc(e.company)}</div></div>
          <div style="font-size:10px;color:#94a3b8;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
        </div>${_bullets(e.bullets, s.accent)}</div>`;
    });
  }
  if (vis.education && d.education.length) {
    html += crHead('Education', s.accent);
    d.education.forEach(e => {
      html += `<div style="margin-bottom:10px;display:flex;justify-content:space-between;">
        <div><div style="font-size:12px;font-weight:700;">${_esc(e.institution)}</div><div style="font-size:11px;color:#64748b;">${_esc(e.degree)}${e.field?', '+_esc(e.field):''}${e.gpa?' · GPA '+_esc(e.gpa):''}</div></div>
        <div style="font-size:10px;color:#94a3b8;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
      </div>`;
    });
  }
  if (vis.skills && (d.techSkills.length||d.softSkills.length)) {
    html += crHead('Skills', s.accent) + _chips([...d.techSkills,...d.softSkills], s.chipBg, s.chipText, s.chipBorder) + '<div style="margin-bottom:14px;"></div>';
  }
  if (vis.certs && d.certs.length) {
    html += crHead('Certifications', s.accent);
    d.certs.forEach(c => { html += `<div style="margin-bottom:8px;display:flex;justify-content:space-between;"><span style="font-size:11px;font-weight:600;">${_esc(c.name)}</span><span style="font-size:10px;color:#64748b;">${_esc(c.issuer)} · ${_esc(c.year)}</span></div>`; });
  }
  if (vis.projects && d.projects.length) {
    html += crHead('Projects', s.accent);
    d.projects.forEach(p => {
      html += `<div style="margin-bottom:10px;padding-left:10px;border-left:2px solid ${s.accentLight};">
        <div style="display:flex;justify-content:space-between;"><span style="font-size:11px;font-weight:700;">${_esc(p.name)}${p.tech?` <span style="font-weight:400;font-size:10px;color:#64748b;">· ${_esc(p.tech)}</span>`:''}</span>${p.url?`<span style="font-size:10px;color:#64748b;">${_esc(p.url)}</span>`:''}</div>
        ${p.desc?`<p style="font-size:10.5px;color:#334155;margin:3px 0 0;">${_esc(p.desc)}</p>`:''}
      </div>`;
    });
  }
  html += '</div></div>';
  return html;
}

// ──────────────────────────────────────────────────────────────
// LAYOUT 6: SPLIT — two-column body, centered header
// ──────────────────────────────────────────────────────────────
function layoutSplit(d, s, vis) {
  const cParts = [];
  if (d.email) cParts.push(_esc(d.email));
  if (d.phone) cParts.push(_esc(d.phone));
  if (d.location) cParts.push(_esc(d.location));
  if (d.linkedin) cParts.push(_esc(d.linkedin));

  let leftCol = '';
  let rightCol = '';

  if (vis.experience && d.experience.length) {
    leftCol += mSHead('Experience', s.accent);
    d.experience.forEach(e => {
      leftCol += `<div style="margin-bottom:12px;">
        <div style="font-size:12px;font-weight:700;">${_esc(e.role)}</div>
        <div style="font-size:11px;color:#64748b;">${_esc(e.company)}</div>
        <div style="font-size:10px;color:#94a3b8;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div>
        ${_bullets(e.bullets, s.accent)}</div>`;
    });
  }
  if (vis.education && d.education.length) {
    leftCol += mSHead('Education', s.accent);
    d.education.forEach(e => {
      leftCol += `<div style="margin-bottom:10px;"><div style="font-size:12px;font-weight:700;">${_esc(e.institution)}</div>
        <div style="font-size:11px;color:#64748b;">${_esc(e.degree)}${e.field?', '+_esc(e.field):''}</div>
        <div style="font-size:10px;color:#94a3b8;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div></div>`;
    });
  }

  if (vis.summary && d.summary) {
    rightCol += mSHead('Summary', s.accent) + `<p style="font-size:10.5px;color:#334155;line-height:1.55;margin-bottom:14px;">${_esc(d.summary)}</p>`;
  }
  if (vis.skills && (d.techSkills.length||d.softSkills.length)) {
    rightCol += mSHead('Skills', s.accent) + _chips([...d.techSkills,...d.softSkills], s.chipBg, s.chipText, s.chipBorder) + '<div style="height:14px;"></div>';
  }
  if (vis.certs && d.certs.length) {
    rightCol += mSHead('Certifications', s.accent);
    d.certs.forEach(c => { rightCol += `<div style="margin-bottom:7px;"><div style="font-size:11px;font-weight:600;">${_esc(c.name)}</div><div style="font-size:10px;color:#64748b;">${_esc(c.issuer)} · ${_esc(c.year)}</div></div>`; });
  }
  if (vis.projects && d.projects.length) {
    rightCol += mSHead('Projects', s.accent);
    d.projects.forEach(p => {
      rightCol += `<div style="margin-bottom:10px;"><div style="font-size:11px;font-weight:700;">${_esc(p.name)}</div>${p.tech?`<div style="font-size:10px;color:#64748b;">${_esc(p.tech)}</div>`:''}${p.desc?`<p style="font-size:10px;color:#475569;margin:2px 0 0;">${_esc(p.desc)}</p>`:''}</div>`;
    });
  }

  return `<div style="font-family:'Arial',sans-serif;background:white;min-height:297mm;">
  <div style="background:${s.headerBg};color:${s.headerText};padding:20px 26px;text-align:center;">
    <div style="font-size:22px;font-weight:800;letter-spacing:-0.02em;">${_esc(d.firstName)} ${_esc(d.lastName)}</div>
    ${d.title?`<div style="font-size:11px;opacity:.9;margin:3px 0 10px;">${_esc(d.title)}</div>`:'<div style="height:10px;"></div>'}
    <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:4px 14px;">${cParts.map(p=>`<span style="font-size:10px;opacity:.9;">${p}</span>`).join('<span style="opacity:.4;"> · </span>')}</div>
  </div>
  <div style="display:flex;gap:0;">
    <div style="flex:1;padding:18px 16px 26px 26px;border-right:1px solid #e2e8f0;">${leftCol}</div>
    <div style="flex:1;padding:18px 26px 26px 16px;">${rightCol}</div>
  </div>
</div>`;
}

// ──────────────────────────────────────────────────────────────
// LAYOUT 7: COMPACT — dense layout, maximum content
// ──────────────────────────────────────────────────────────────
function layoutCompact(d, s, vis) {
  let html = `<div style="font-family:'Arial',sans-serif;color:#1a1a2e;background:white;min-height:297mm;">
  <div style="background:${s.headerBg};color:${s.headerText};padding:16px 22px 12px;">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div style="font-size:20px;font-weight:800;letter-spacing:-0.02em;">${_esc(d.firstName)} ${_esc(d.lastName)}</div>
        ${d.title?`<div style="font-size:11px;opacity:.85;">${_esc(d.title)}</div>`:''}
      </div>
      <div style="text-align:right;font-size:9.5px;opacity:.9;">
        ${[d.email,d.phone,d.location].filter(Boolean).map(_esc).join('<br/>')}
      </div>
    </div>
    <div style="margin-top:6px;font-size:9.5px;opacity:.8;">${[d.linkedin,d.website].filter(Boolean).map(_esc).join(' · ')}</div>
  </div>
  <div style="padding:12px 22px 22px;">`;

  if (vis.summary && d.summary) {
    html += cpHead('Summary', s.accent) + `<p style="font-size:10px;color:#334155;line-height:1.5;margin-bottom:10px;">${_esc(d.summary)}</p>`;
  }
  if (vis.skills && (d.techSkills.length||d.softSkills.length)) {
    html += cpHead('Skills', s.accent) + `<p style="font-size:10px;color:#334155;margin-bottom:10px;">${[...d.techSkills,...d.softSkills].map(_esc).join(' · ')}</p>`;
  }
  if (vis.experience && d.experience.length) {
    html += cpHead('Experience', s.accent);
    d.experience.forEach(e => {
      html += `<div style="margin-bottom:9px;">
        <div style="display:flex;justify-content:space-between;"><div style="font-size:11.5px;font-weight:700;">${_esc(e.role)} <span style="font-weight:400;color:#64748b;">@ ${_esc(e.company)}</span></div><div style="font-size:9.5px;color:#94a3b8;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div></div>
        ${_bullets(e.bullets, s.accent)}</div>`;
    });
  }
  if (vis.education && d.education.length) {
    html += cpHead('Education', s.accent);
    d.education.forEach(e => {
      html += `<div style="margin-bottom:7px;display:flex;justify-content:space-between;"><div><div style="font-size:11px;font-weight:700;">${_esc(e.institution)}</div><div style="font-size:10px;color:#64748b;">${_esc(e.degree)}${e.field?', '+_esc(e.field):''}${e.gpa?' · GPA '+_esc(e.gpa):''}</div></div><div style="font-size:9.5px;color:#94a3b8;white-space:nowrap;">${_esc(e.start)}${e.start&&e.end?' – ':''}${_esc(e.end)}</div></div>`;
    });
  }
  if (vis.certs && d.certs.length) {
    html += cpHead('Certifications', s.accent);
    d.certs.forEach(c => { html += `<div style="font-size:10px;margin-bottom:5px;display:flex;justify-content:space-between;"><span style="font-weight:600;">${_esc(c.name)}</span><span style="color:#64748b;">${_esc(c.issuer)} · ${_esc(c.year)}</span></div>`; });
  }
  if (vis.projects && d.projects.length) {
    html += cpHead('Projects', s.accent);
    d.projects.forEach(p => {
      html += `<div style="margin-bottom:8px;"><div style="font-size:11px;font-weight:700;">${_esc(p.name)}${p.tech?` <span style="font-weight:400;font-size:10px;color:#64748b;">· ${_esc(p.tech)}</span>`:''}</div>${p.desc?`<p style="font-size:10px;color:#334155;margin:2px 0 0;">${_esc(p.desc)}</p>`:''}</div>`;
    });
  }
  html += '</div></div>';
  return html;
}

// ──────────────────────────────────────────────────────────────
// SECTION HEADING HELPERS per layout
// ──────────────────────────────────────────────────────────────
function sHead(t, c) { return `<div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:${c};border-bottom:2px solid ${c};padding-bottom:3px;margin-bottom:8px;margin-top:4px;">${t}</div>`; }
function mSHead(t, c) { return `<div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.09em;color:${c};border-bottom:2px solid ${c};padding-bottom:3px;margin-bottom:8px;margin-top:2px;">${t}</div>`; }
function eHead(t, c) { return `<div style="font-size:12px;font-weight:800;color:#0f172a;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px;margin-top:4px;padding-bottom:4px;border-bottom:1px solid #e2e8f0;position:relative;"><span>${t}</span><span style="display:block;height:2px;width:36px;background:${c};border-radius:2px;margin-top:2px;"></span></div>`; }
function minHead(t, c) { return `<div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:${c};margin-bottom:8px;margin-top:14px;">${t}</div>`; }
function crHead(t, c) { return `<div style="font-size:12px;font-weight:800;color:#0f172a;margin-bottom:8px;margin-top:14px;display:flex;align-items:center;gap:8px;"><span style="width:20px;height:3px;background:${c};border-radius:2px;display:inline-block;"></span>${t}</div>`; }
function cpHead(t, c) { return `<div style="font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:${c};border-bottom:1.5px solid ${c};padding-bottom:2px;margin:10px 0 6px;">${t}</div>`; }

// ──────────────────────────────────────────────────────────────
// LAYOUT MAP
// ──────────────────────────────────────────────────────────────
const LAYOUT_RENDERERS = {
  classic:   { id:'classic',   label:'Classic',   fn: layoutClassic,   category:'Professional' },
  sidebar:   { id:'sidebar',   label:'Sidebar',   fn: layoutSidebar,   category:'Modern' },
  executive: { id:'executive', label:'Executive', fn: layoutExecutive, category:'Executive' },
  minimal:   { id:'minimal',   label:'Minimal',   fn: layoutMinimal,   category:'Minimal' },
  creative:  { id:'creative',  label:'Creative',  fn: layoutCreative,  category:'Creative' },
  split:     { id:'split',     label:'Split',     fn: layoutSplit,     category:'Modern' },
  compact:   { id:'compact',   label:'Compact',   fn: layoutCompact,   category:'Professional' }
};

// ──────────────────────────────────────────────────────────────
// GENERATE 112 TEMPLATES (7 × 16)
// ──────────────────────────────────────────────────────────────
window.TEMPLATES = [];
const LAYOUT_NAMES = Object.keys(LAYOUT_RENDERERS);

LAYOUT_NAMES.forEach(layoutId => {
  const layout = LAYOUT_RENDERERS[layoutId];
  COLOR_SCHEMES.forEach(scheme => {
    window.TEMPLATES.push({
      id: `${layoutId}-${scheme.id}`,
      name: `${scheme.name} ${layout.label}`,
      layoutId,
      schemeId: scheme.id,
      scheme,
      layout,
      category: scheme.category !== layout.category
        ? scheme.category   // scheme category wins for variety
        : layout.category,
      render: (data, vis) => layout.fn(data, scheme, vis)
    });
  });
});

// ──────────────────────────────────────────────────────────────
// EXPORTS
// ──────────────────────────────────────────────────────────────
window.renderTemplate = function(templateId, data, vis) {
  const tpl = window.TEMPLATES.find(t => t.id === templateId);
  if (!tpl) {
    // Legacy templates
    return null;
  }
  return tpl.render(data, vis);
};

window.getTemplateById = function(id) {
  return window.TEMPLATES.find(t => t.id === id) || null;
};

window.getTemplates = function(filter = 'All') {
  if (filter === 'All') return window.TEMPLATES;
  return window.TEMPLATES.filter(t => t.category === filter);
};

window.TEMPLATE_CATEGORIES = ['All', 'Professional', 'Modern', 'Creative', 'Executive', 'Minimal'];
window.COLOR_SCHEMES = COLOR_SCHEMES;
window.LAYOUT_RENDERERS = LAYOUT_RENDERERS;

console.log(`✅ ${window.TEMPLATES.length} templates loaded (${LAYOUT_NAMES.length} layouts × ${COLOR_SCHEMES.length} schemes)`);
