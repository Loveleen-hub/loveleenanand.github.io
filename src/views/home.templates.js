/** View templates: pure functions (data → HTML string). No state, no DOM access. */
(function (App) {
  const visuals = {
    photo: (v) => `<img class="photo" src="${v.src}" alt="${v.alt}" loading="lazy">`,
    browser: (v) => `<div class="bframe"><div class="bar"><i></i><i></i><i></i><span>${v.url || ''}</span></div><img src="${v.src}" alt="${v.alt}" loading="lazy"></div>`,
    phone: (v) => `<div class="ph"><img src="${v.src}" alt="${v.alt}" loading="lazy"></div>`,
  };

  App.views.templates = {
    // Word-by-word headline; <accent>…</accent> becomes the gold serif highlight.
    heroHeading: (headline) => {
      let inAccent = false;
      return headline.split(' ').map((w, i) => {
        if (w.indexOf('<accent>') > -1) inAccent = true;
        const clean = w.replace('<accent>', '').replace('</accent>', '');
        const html = inAccent ? `<span class="accent">${clean}</span>` : clean;
        if (w.indexOf('</accent>') > -1) inAccent = false;
        return `<span class="word" style="animation-delay:${(i * 0.065 + 0.5).toFixed(3)}s">${html}</span>`;
      }).join(' ');
    },

    meta: (items) => items.map((m) => `<div><p class="l">${m.label}</p><p class="v">${m.value}</p></div>`).join(''),

    caseCard: (cs) => `
      <a class="case-card rv" href="${cs.url}">
        <div class="case-info">
          <span class="num" aria-hidden="true">${cs.number}</span>
          <h3>${cs.title}</h3>
          <p>${cs.summary}</p>
          <span class="case-cta">View Case Study <span class="arrow">→</span></span>
        </div>
        <div class="case-visual">${visuals[cs.visual.type](cs.visual)}</div>
      </a>`,

    paragraphs: (ps) => ps.map((p) => `<p>${p}</p>`).join(''),

    collage: (srcs) => srcs.map((src, i) => `<img class="pc${i + 1}" src="${src}" alt="">`).join(''),

    contact: (p, downloadAction) => `
<div class="wrap">
<p class="eyebrow rv"><span class="dot"></span>Open to conversations</p>
<h2 class="rv d1">Let's build<br><span class="g">something <span class="it">great.</span></span></h2>
<p class="fp rv d2">Write to me at <a href="mailto:${p.email}" style="color:var(--gold)">${p.email}</a> — or grab my resume.</p>
<div class="ctas rv d3">
<a class="btn p" href="mailto:${p.email}">Let's talk · ${p.email}</a>
<a class="btn s" href="${p.links.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
<a class="btn s" href="${p.links.behance}" target="_blank" rel="noopener">Behance</a>
<button class="btn s" type="button" ${downloadAction}>↓ Resume</button>
</div>
<p class="sig">© ${p.copyrightYear} ${p.name} · ${p.title} · ${p.city}</p>
</div>`,

    resume: (p) => `
<div class="rc-head">
<div><h2>${p.name}</h2></div>
<div class="rc-meta">
<span>${p.experienceYears}</span><span>${p.location}</span>
<span class="phone-blur" id="phoneBlur">${p.phone}</span>
<span>${p.email}</span>
<a href="${p.links.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
<a href="${p.links.behance}" target="_blank" rel="noopener">Behance</a>
</div>
</div>
<div class="rc-grid">
<div>
<p class="rc-title">Education</p>
${p.education.map((e) => `<div class="rc-edu"><h4>${e.school}</h4><p>${e.course}</p><span>${e.years}</span></div>`).join('')}
<p class="rc-title" style="margin-top:32px">Core skills</p>
<div class="rc-skills" style="margin-top:10px">${p.skills.map((s) => `<span>${s}</span>`).join('')}</div>
</div>
<div>
<p class="rc-title">Experience</p>
${p.experience.map((x) => `<div class="rc-exp"><h4>${x.company}</h4><p class="role">${x.role} <span>(${x.dates})</span></p><ul>${x.points.map((pt) => `<li>${pt}</li>`).join('')}</ul></div>`).join('')}
</div>
</div>`,
  };
})(window.App);
