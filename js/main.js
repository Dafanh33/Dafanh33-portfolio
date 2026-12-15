/**
 * Main Portfolio Controller
 * Handles bilingual ID/EN switching, dynamic CV data rendering, filters, modal, scroll-spy, and static contact actions.
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  let currentLang = "id";
  let activeSkillFilter = "all";
  let activeProjectFilter = "all";
  let activeExpTab = "academic";
  let activeCertFilter = "all";

  const ICONS = {
    code: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    cpu: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    network: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
    brain: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/></svg>',
    shield: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    external: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function applyStaticTranslations() {
    const dict = DATA.i18n[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getByPath(dict, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const value = getByPath(dict, el.getAttribute("data-i18n-placeholder"));
      if (typeof value === "string") el.setAttribute("placeholder", value);
    });
  }

  function renderAbout() {
    const eduContainer = document.getElementById("educationContainer");
    const certContainer = document.getElementById("certificationContainer");
    const softContainer = document.getElementById("softSkillsContainer");
    const intContainer = document.getElementById("interestsContainer");

    if (eduContainer) {
      const viewProofLabel = DATA.i18n[currentLang].certificationsSection.viewProof;
      eduContainer.innerHTML = DATA.education
        .map(
          (edu) => `
          <div class="edu-item">
            <div class="edu-top">
              <span class="edu-school">${escapeHtml(edu.institution)}</span>
              <span class="period-badge">${escapeHtml(edu.period)}</span>
            </div>
            <div class="edu-program">${escapeHtml(edu.program[currentLang])}</div>
            <div class="edu-faculty">${escapeHtml(edu.faculty)}</div>
            <ul class="bullet-list">
              ${edu.highlights[currentLang].map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            ${
              edu.proofId
                ? `<div class="proof-action-wrap">
                    <button type="button" class="proof-badge-btn" data-open-proof="${escapeHtml(edu.proofId)}">
                      ${ICONS.shield}
                      <span>${escapeHtml(viewProofLabel)}</span>
                      ${ICONS.external}
                    </button>
                  </div>`
                : ""
            }
          </div>`
        )
        .join("");
    }

    if (certContainer) {
      certContainer.innerHTML = DATA.certifications
        .map(
          (cert) => `
          <div class="edu-item">
            <div class="edu-top">
              <span class="edu-school">${escapeHtml(cert.title)}</span>
              <span class="period-badge">${escapeHtml(cert.period)}</span>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 6px;">${escapeHtml(cert.desc[currentLang])}</p>
          </div>`
        )
        .join("");
    }

    if (softContainer) {
      softContainer.innerHTML = DATA.softSkills[currentLang]
        .map((item) => `<span class="tag tag-accent">${escapeHtml(item)}</span>`)
        .join("");
    }

    if (intContainer) {
      intContainer.innerHTML = DATA.interests[currentLang]
        .map((item) => `<span class="tag">${escapeHtml(item)}</span>`)
        .join("");
    }
  }

  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.skillPillars
      .map((pillar) => {
        const isHidden = activeSkillFilter !== "all" && activeSkillFilter !== pillar.id;
        return `
        <article class="card skill-card ${isHidden ? "hidden" : ""}" data-skill-id="${escapeHtml(pillar.id)}">
          <div class="skill-card-head">
            <div class="skill-icon-wrap">${ICONS[pillar.icon] || ICONS.code}</div>
            <span class="skill-en-badge">${escapeHtml(pillar.enLabel)}</span>
          </div>
          <div>
            <h3 class="skill-title">${escapeHtml(pillar.category)}</h3>
            <p class="skill-summary">${escapeHtml(pillar.summary[currentLang])}</p>
          </div>
          <ul class="skill-items">
            ${pillar.items
              .map(
                (item) => `
              <li class="skill-item">
                <span class="skill-item-name">${escapeHtml(item.name)}</span>
                <span class="skill-item-note">${escapeHtml(item.note[currentLang])}</span>
              </li>`
              )
              .join("")}
          </ul>
        </article>`;
      })
      .join("");
  }

  function renderProjects() {
    const featuredGrid = document.getElementById("featuredProjectsGrid");
    const addGrid = document.getElementById("additionalProjectsGrid");
    const dict = DATA.i18n[currentLang].projects;

    if (featuredGrid) {
      featuredGrid.innerHTML = DATA.featuredProjects
        .map((proj, index) => {
          const matchesFilter =
            activeProjectFilter === "all" ||
            proj.category.toLowerCase().includes(activeProjectFilter.toLowerCase());
          const isWide = Boolean(proj.featuredWide) && activeProjectFilter === "all";
          const isLive = proj.demos && proj.demos.length > 0;

          const demoButtons = (proj.demos || [])
            .map((demo, idx) => {
              const btnText = demo.text
                ? (demo.text[currentLang] || demo.text.id)
                : `${idx === 0 ? dict.btnDemo : dict.btnDemoAlt} (${demo.label})`;
              return `
              <a href="${escapeHtml(demo.url)}" target="_blank" rel="noopener noreferrer" class="btn ${idx === 0 ? "btn-primary" : "btn-secondary"} btn-sm" ${proj.id === "smartbroiler" ? 'data-smartbroiler-demo="true"' : ""}>
                <span>${escapeHtml(btnText)}</span>
                ${ICONS.external}
              </a>`;
            })
            .join("");

          const mediaList = proj.media || [];
          const photoCount = mediaList.filter((m) => m.type === "image").length;
          const videoCount = mediaList.filter((m) => m.type === "video").length;
          const mediaParts = [];
          if (photoCount) mediaParts.push(`${photoCount} ${dict.mediaCountPhoto}`);
          if (videoCount) mediaParts.push(`${videoCount} ${dict.mediaCountVideo}`);

          const thumbHtml = proj.thumbnail
            ? `<div class="project-thumb-wrap" data-open-project="${escapeHtml(proj.id)}" role="button" tabindex="0" aria-label="${escapeHtml(proj.title)} — ${escapeHtml(dict.btnDetail)}">
                <img src="${escapeHtml(encodeURI(proj.thumbnail))}" alt="${escapeHtml(proj.title)}" loading="lazy" />
                ${mediaParts.length ? `<span class="project-media-badge">${escapeHtml(mediaParts.join(" • "))}</span>` : ""}
              </div>`
            : "";

          return `
          <article class="card project-card ${isWide ? "featured-wide" : ""} ${matchesFilter ? "" : "hidden"}">
            <div class="project-top">
              <span class="project-badge ${isLive ? "live" : ""}">
                ${isLive ? '<span class="pulse-dot" aria-hidden="true"></span>' : ""}
                ${escapeHtml(proj.highlightBadge[currentLang])}
              </span>
              <span class="period-badge">${escapeHtml(proj.period)}</span>
            </div>

            ${thumbHtml}

            <div>
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <p class="project-subtitle">${escapeHtml(proj.subtitle[currentLang])}</p>
              <p class="project-meta">${escapeHtml(proj.role)} • ${escapeHtml(proj.affiliation)}</p>
            </div>

            <p class="project-desc">${escapeHtml(proj.summary[currentLang])}</p>

            <div class="project-tags">
              ${proj.tags.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
            </div>

            <div class="project-actions">
              ${demoButtons}
              <button type="button" class="btn btn-ghost btn-sm" data-open-project="${escapeHtml(proj.id)}">
                ${escapeHtml(dict.btnDetail)}
              </button>
            </div>
          </article>`;
        })
        .join("");
    }

    if (addGrid) {
      addGrid.innerHTML = DATA.additionalProjects
        .map(
          (item) => `
          <article class="card mini-project-card">
            <div class="mini-project-role">${escapeHtml(item.role)}</div>
            <h4>${escapeHtml(item.title)}</h4>
            <div class="mini-project-context">${escapeHtml(item.context)}</div>
            <p>${escapeHtml(item.desc[currentLang])}</p>
          </article>`
        )
        .join("");
    }
  }

  function renderExperienceAndAchievements() {
    const timeline = document.getElementById("experienceTimeline");
    const achList = document.getElementById("achievementsList");

    if (timeline) {
      const items = activeExpTab === "academic" ? DATA.academicExperience : DATA.workExperience;
      const expDict = DATA.i18n[currentLang].experience;
      timeline.innerHTML = items
        .map((item) => {
          const actions = [];
          if (item.articleUrl) {
            actions.push(
              `<a href="${escapeHtml(item.articleUrl)}" target="_blank" rel="noopener noreferrer" class="proof-badge-btn">
                ${ICONS.external}
                <span>${escapeHtml(expDict.readArticle)}</span>
              </a>`
            );
          }
          if (item.galleryId) {
            const label = item.articleUrl ? expDict.viewLoaCert : expDict.viewDocs;
            actions.push(
              `<button type="button" class="proof-badge-btn ${item.articleUrl ? "proof-badge-secondary" : ""}" data-open-exp-gallery="${escapeHtml(item.galleryId)}">
                ${ICONS.shield}
                <span>${escapeHtml(label)}</span>
                ${ICONS.external}
              </button>`
            );
          }
          if (item.proofId) {
            const label = expDict[item.proofLabelKey] || DATA.i18n[currentLang].certificationsSection.viewProof;
            actions.push(
              `<button type="button" class="proof-badge-btn" data-open-proof="${escapeHtml(item.proofId)}">
                ${ICONS.shield}
                <span>${escapeHtml(label)}</span>
                ${ICONS.external}
              </button>`
            );
          }

          return `
          <article class="card timeline-card">
            <div class="timeline-head">
              <h3 class="timeline-role">${escapeHtml(item.role[currentLang])}</h3>
              <span class="period-badge">${escapeHtml(item.period)}</span>
            </div>
            <div class="timeline-org">${escapeHtml(item.org)}</div>
            <ul class="bullet-list">
              ${item.bullets[currentLang].map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
            ${actions.length ? `<div class="proof-action-wrap">${actions.join("")}</div>` : ""}
          </article>`;
        })
        .join("");
    }

    if (achList) {
      const viewProofLabel = DATA.i18n[currentLang].certificationsSection.viewProof;
      const expDict = DATA.i18n[currentLang].experience;
      achList.innerHTML = DATA.achievements
        .map((ach) => {
          const hasActions = ach.proofId || ach.writeupPdf;
          const proofLabel = ach.writeupPdf ? expDict.viewRankingProof : viewProofLabel;
          return `
          <div class="achievement-item">
            <div class="achievement-metric">${escapeHtml(ach.metric)}</div>
            <div class="achievement-title">${escapeHtml(ach.title[currentLang])}</div>
            <p class="achievement-desc">${escapeHtml(ach.desc[currentLang])}</p>
            ${
              hasActions
                ? `<div class="proof-action-wrap">
                    ${
                      ach.proofId
                        ? `<button type="button" class="proof-badge-btn" data-open-proof="${escapeHtml(ach.proofId)}">
                            ${ICONS.shield}
                            <span>${escapeHtml(proofLabel)}</span>
                            ${ICONS.external}
                          </button>`
                        : ""
                    }
                    ${
                      ach.writeupPdf
                        ? `<a href="${escapeHtml(encodeURI(ach.writeupPdf))}" target="_blank" rel="noopener noreferrer" class="proof-badge-btn proof-badge-secondary">
                            ${ICONS.code}
                            <span>${escapeHtml(expDict.readWriteup)}</span>
                            ${ICONS.external}
                          </a>`
                        : ""
                    }
                  </div>`
                : ""
            }
          </div>`;
        })
        .join("");
    }
  }

  function buildGalleryHtml(media, titleText, sectionLabel) {
    if (!Array.isArray(media) || !media.length) return "";
    const allVideos = media.every((m) => m.type === "video");
    return `
      <div class="modal-section-block">
        <div class="modal-section-label">${escapeHtml(sectionLabel)}</div>
        <div class="modal-gallery ${allVideos ? "modal-gallery-videos" : ""}">
          ${media
            .map((item) => {
              const cap = (item.caption && (item.caption[currentLang] || item.caption.id)) || titleText;
              const vidTitle = item.title ? (item.title[currentLang] || item.title.id) : "";
              const src = encodeURI(item.src);
              if (item.type === "video") {
                const posterAttr = item.poster ? `poster="${escapeHtml(encodeURI(item.poster))}"` : "";
                const cardClass = allVideos ? "modal-media-item modal-media-video-card" : "modal-media-item modal-media-video";
                const captionHtml = vidTitle
                  ? `<strong class="modal-media-title">${escapeHtml(vidTitle)}</strong><span class="modal-media-desc">${escapeHtml(cap)}</span>`
                  : escapeHtml(cap);
                return `
                <figure class="${cardClass}">
                  <video controls playsinline preload="metadata" ${posterAttr}>
                    <source src="${escapeHtml(src)}" type="video/mp4" />
                  </video>
                  <figcaption>${captionHtml}</figcaption>
                </figure>`;
              }
              return `
              <figure class="modal-media-item">
                <button type="button" class="modal-media-zoom" data-zoom-src="${escapeHtml(item.src)}" data-zoom-title="${escapeHtml(titleText)}" data-zoom-caption="${escapeHtml(cap)}" aria-label="${escapeHtml(cap)}">
                  <img src="${escapeHtml(src)}" alt="${escapeHtml(cap)}" loading="lazy" />
                </button>
                <figcaption>${escapeHtml(cap)}</figcaption>
              </figure>`;
            })
            .join("")}
        </div>
      </div>`;
  }

  function buildExternalLinksHtml(links, sectionLabel) {
    if (!Array.isArray(links) || !links.length) return "";
    return `
      <div class="modal-section-block">
        <div class="modal-section-label">${escapeHtml(sectionLabel)}</div>
        <div class="project-actions">
          ${links
            .map((link, i) => {
              const href = link.url.startsWith("http") ? link.url : encodeURI(link.url);
              return `
              <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="btn ${i === 0 ? "btn-primary" : "btn-secondary"} btn-sm">
                <span>${escapeHtml(link.label[currentLang] || link.label.id)}</span>
                ${ICONS.external}
              </a>`;
            })
            .join("")}
        </div>
      </div>`;
  }

  function buildSourceFilesHtml(files, sectionLabel) {
    if (!Array.isArray(files) || !files.length) return "";
    return `
      <div class="modal-section-block">
        <div class="modal-section-label">${escapeHtml(sectionLabel)}</div>
        <div class="source-files-grid">
          ${files
            .map(
              (file) => `
            <a href="${escapeHtml(encodeURI(file.path))}" target="_blank" rel="noopener noreferrer" class="source-file-card">
              <div>
                <div class="source-file-name">${escapeHtml(file.name)}</div>
                <div class="source-file-role">${escapeHtml(file.role[currentLang] || file.role.id)}</div>
              </div>
              ${ICONS.external}
            </a>`
            )
            .join("")}
        </div>
      </div>`;
  }

  function buildDemoAccountHtml(accounts, sectionLabel) {
    if (!Array.isArray(accounts) || !accounts.length) return "";
    const copyLabel = DATA.i18n[currentLang].smartbroilerModal.copyBtn;
    return `
      <div class="modal-section-block">
        <div class="modal-section-label">${escapeHtml(sectionLabel)}</div>
        <div class="cred-box">
          ${accounts
            .map(
              (acc) => `
            <div class="cred-row">
              <div class="cred-info">
                <span class="cred-label">${escapeHtml(acc.label[currentLang] || acc.label.id)}</span>
                <code class="cred-value">${escapeHtml(acc.value)}</code>
              </div>
              <button type="button" class="btn btn-ghost btn-sm cred-copy-btn" data-copy-cred="${escapeHtml(acc.value)}">
                <span>${escapeHtml(copyLabel)}</span>
              </button>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  }

  function openProjectModal(projectId) {
    const project = DATA.featuredProjects.find((p) => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById("projectModal");
    const badge = document.getElementById("modalBadge");
    const title = document.getElementById("modalTitle");
    const subtitle = document.getElementById("modalSubtitle");
    const body = document.getElementById("modalBody");
    const dict = DATA.i18n[currentLang].projects;

    badge.textContent = project.highlightBadge[currentLang];
    badge.className = `project-badge ${project.demos && project.demos.length ? "live" : ""}`;
    title.textContent = project.title;
    subtitle.textContent = project.subtitle[currentLang];

    const demoHtml = (project.demos || []).length
      ? `<div class="project-actions">${project.demos
          .map((d, i) => {
            const btnText = d.text
              ? (d.text[currentLang] || d.text.id)
              : `${i === 0 ? dict.btnDemo : dict.btnDemoAlt} (${d.label})`;
            return `
            <a href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer" class="btn ${i === 0 ? "btn-primary" : "btn-secondary"} btn-sm" ${project.id === "smartbroiler" ? 'data-smartbroiler-demo="true"' : ""}>
              <span>${escapeHtml(btnText)}</span>
              ${ICONS.external}
            </a>`;
          })
          .join("")}</div>`
      : "";

    const galleryHtml = buildGalleryHtml(project.media, project.title, dict.galleryTitle);
    const sourceHtml = buildSourceFilesHtml(project.sourceFiles, dict.sourceTitle);
    const demoAccountHtml = buildDemoAccountHtml(project.demoAccount, dict.demoAccountTitle);
    const externalHtml = buildExternalLinksHtml(project.externalLinks, dict.linksTitle);

    body.innerHTML = `
      <div class="project-meta">${escapeHtml(project.role)} • ${escapeHtml(project.period)}<br/>${escapeHtml(project.affiliation)}</div>
      <p style="color: var(--text-secondary);">${escapeHtml(project.summary[currentLang])}</p>
      <ul class="bullet-list">
        ${project.details[currentLang].map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
      </ul>
      <div class="project-tags">
        ${project.tags.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      ${galleryHtml}
      ${demoAccountHtml}
      ${sourceHtml}
      ${demoHtml}
      ${externalHtml}
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openExperienceGallery(galleryId) {
    const gallery = DATA.experienceGalleries && DATA.experienceGalleries[galleryId];
    if (!gallery) return;

    const modal = document.getElementById("projectModal");
    const badge = document.getElementById("modalBadge");
    const title = document.getElementById("modalTitle");
    const subtitle = document.getElementById("modalSubtitle");
    const body = document.getElementById("modalBody");
    const dict = DATA.i18n[currentLang].projects;

    const titleText = gallery.title[currentLang] || gallery.title.id;
    badge.textContent = gallery.badge[currentLang] || gallery.badge.id;
    badge.className = "project-badge";
    title.textContent = titleText;
    subtitle.textContent = gallery.subtitle[currentLang] || gallery.subtitle.id;

    const galleryHtml = buildGalleryHtml(gallery.media, titleText, dict.galleryTitle);
    const externalHtml = buildExternalLinksHtml(gallery.externalLinks, dict.linksTitle);

    body.innerHTML = `
      <div class="project-meta">${escapeHtml(gallery.meta)}</div>
      <p style="color: var(--text-secondary);">${escapeHtml(gallery.summary[currentLang] || gallery.summary.id)}</p>
      ${galleryHtml}
      ${externalHtml}
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal) return;
    modal.querySelectorAll("video").forEach((v) => v.pause());
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderCertifications() {
    const grid = document.getElementById("certsGrid");
    const countBadge = document.getElementById("certCountBadge");
    if (!grid || !Array.isArray(DATA.certificateGallery)) return;

    const dict = DATA.i18n[currentLang].certificationsSection;
    const filtered = DATA.certificateGallery.filter(
      (cert) => activeCertFilter === "all" || cert.provider === activeCertFilter
    );

    if (countBadge) {
      countBadge.textContent = `${filtered.length} ${currentLang === "id" ? "Sertifikat" : "Credentials"}`;
    }

    grid.innerHTML = filtered
      .map((cert, idx) => {
        const orderNum = String(idx + 1).padStart(2, "0");
        const title = cert.title[currentLang] || cert.title.id;
        const imgSrc = encodeURI(cert.image);
        return `
        <article class="card cert-card" tabindex="0" role="button" data-open-cert="${escapeHtml(cert.id)}" aria-label="${escapeHtml(title)} — ${escapeHtml(cert.issuer)}">
          <div class="cert-card-top">
            <span class="cert-index">${orderNum}</span>
            <span class="cert-year">${escapeHtml(cert.year)}</span>
          </div>
          <div class="cert-thumb-wrap">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}" loading="lazy" />
          </div>
          <div class="cert-card-body">
            <h3 class="cert-title" title="${escapeHtml(title)}">${escapeHtml(title)}</h3>
            <div class="cert-issuer">
              <span class="cert-issuer-dot ${escapeHtml(cert.provider)}" aria-hidden="true"></span>
              <span>${escapeHtml(cert.issuer)}</span>
            </div>
          </div>
          <button type="button" class="cert-cta" data-open-cert="${escapeHtml(cert.id)}">
            <span>${escapeHtml(dict.viewCredential)}</span>
            ${ICONS.external}
          </button>
        </article>`;
      })
      .join("");
  }

  function openVisualModal(item) {
    if (!item) return;

    const modal = document.getElementById("certModal");
    const issuerEl = document.getElementById("certModalIssuer");
    const dateEl = document.getElementById("certModalDate");
    const titleEl = document.getElementById("certModalTitle");
    const credEl = document.getElementById("certModalCredId");
    const imgEl = document.getElementById("certModalImg");
    const pdfLink = document.getElementById("certModalPdfLink");
    const dict = DATA.i18n[currentLang].certificationsSection;

    const title = item.title[currentLang] || item.title.id;
    const issued = (item.issuedDate && (item.issuedDate[currentLang] || item.issuedDate.id)) || item.year || "";

    issuerEl.textContent = item.issuer;
    dateEl.textContent = issued ? `${dict.issuedOn}: ${issued}` : "";
    dateEl.style.display = issued ? "inline-flex" : "none";
    titleEl.textContent = title;
    credEl.textContent = item.credentialId ? `${dict.credentialId}: ${item.credentialId}` : "";
    credEl.style.display = item.credentialId ? "block" : "none";

    imgEl.src = encodeURI(item.image);
    imgEl.alt = title;

    if (pdfLink) {
      if (item.pdf) {
        pdfLink.href = encodeURI(item.pdf);
        pdfLink.style.display = "inline-flex";
      } else {
        pdfLink.style.display = "none";
      }
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openCertModal(certId) {
    const cert = (DATA.certificateGallery || []).find((c) => c.id === certId);
    openVisualModal(cert);
  }

  function openProofModal(proofId) {
    const proof = DATA.achievementProofs && DATA.achievementProofs[proofId];
    openVisualModal(proof);
  }

  function closeCertModal() {
    const modal = document.getElementById("certModal");
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderAll() {
    applyStaticTranslations();
    renderAbout();
    renderSkills();
    renderProjects();
    renderExperienceAndAchievements();
    renderCertifications();
  }

  function initInteractions() {
    // Language Switch
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (!lang || lang === currentLang) return;
        currentLang = lang;
        document.querySelectorAll(".lang-btn").forEach((b) => {
          const isActive = b.getAttribute("data-lang") === lang;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-pressed", String(isActive));
        });
        renderAll();
      });
    });

    // Skill Filters
    const skillPills = document.getElementById("skillFilterPills");
    if (skillPills) {
      skillPills.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-skill-filter]");
        if (!btn) return;
        activeSkillFilter = btn.getAttribute("data-skill-filter");
        skillPills.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderSkills();
      });
    }

    // Project Filters
    const projPills = document.getElementById("projectFilterPills");
    if (projPills) {
      projPills.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-project-filter]");
        if (!btn) return;
        activeProjectFilter = btn.getAttribute("data-project-filter");
        projPills.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects();
      });
    }

    // Project Detail Modal delegation
    const featuredGrid = document.getElementById("featuredProjectsGrid");
    if (featuredGrid) {
      featuredGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-open-project]");
        if (!btn) return;
        openProjectModal(btn.getAttribute("data-open-project"));
      });
      featuredGrid.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const thumb = e.target.closest(".project-thumb-wrap[data-open-project]");
          if (!thumb) return;
          e.preventDefault();
          openProjectModal(thumb.getAttribute("data-open-project"));
        }
      });
    }

    const modalBody = document.getElementById("modalBody");
    if (modalBody) {
      modalBody.addEventListener("click", (e) => {
        const zoomBtn = e.target.closest("[data-zoom-src]");
        if (!zoomBtn) return;
        openVisualModal({
          issuer: zoomBtn.getAttribute("data-zoom-title"),
          title: { id: zoomBtn.getAttribute("data-zoom-caption"), en: zoomBtn.getAttribute("data-zoom-caption") },
          image: zoomBtn.getAttribute("data-zoom-src")
        });
      });
    }

    const modal = document.getElementById("projectModal");
    const closeBtn = document.getElementById("closeModalBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const sbModalEl = document.getElementById("smartbroilerModal");
        if (sbModalEl && sbModalEl.classList.contains("open")) {
          closeSmartBroilerModal();
          return;
        }
        const certModalEl = document.getElementById("certModal");
        if (certModalEl && certModalEl.classList.contains("open")) {
          closeCertModal();
          return;
        }
        closeProjectModal();
      }
    });

    // Certification Filters & Modal
    const certPills = document.getElementById("certFilterPills");
    if (certPills) {
      certPills.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cert-filter]");
        if (!btn) return;
        activeCertFilter = btn.getAttribute("data-cert-filter");
        certPills.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCertifications();
      });
    }

    const certsGrid = document.getElementById("certsGrid");
    if (certsGrid) {
      certsGrid.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-open-cert]");
        if (!trigger) return;
        openCertModal(trigger.getAttribute("data-open-cert"));
      });
      certsGrid.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const card = e.target.closest("[data-open-cert]");
          if (!card) return;
          e.preventDefault();
          openCertModal(card.getAttribute("data-open-cert"));
        }
      });
    }

    const certModal = document.getElementById("certModal");
    const closeCertBtn = document.getElementById("closeCertModalBtn");
    const closeCertFooterBtn = document.getElementById("closeCertModalFooterBtn");
    if (closeCertBtn) closeCertBtn.addEventListener("click", closeCertModal);
    if (closeCertFooterBtn) closeCertFooterBtn.addEventListener("click", closeCertModal);
    if (certModal) {
      certModal.addEventListener("click", (e) => {
        if (e.target === certModal) closeCertModal();
      });
    }

    function openSmartBroilerModal() {
      const sbModal = document.getElementById("smartbroilerModal");
      if (!sbModal) return;
      const copyLabel = DATA.i18n[currentLang].smartbroilerModal.copyBtn;
      sbModal.querySelectorAll(".cred-copy-btn").forEach((b) => {
        b.classList.remove("copied");
        const span = b.querySelector("span");
        if (span) span.textContent = copyLabel;
      });
      sbModal.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeSmartBroilerModal() {
      const sbModal = document.getElementById("smartbroilerModal");
      if (!sbModal) return;
      sbModal.classList.remove("open");
      const projectOpen = document.getElementById("projectModal")?.classList.contains("open");
      if (!projectOpen) document.body.style.overflow = "";
    }

    const sbModal = document.getElementById("smartbroilerModal");
    const closeSbBtn = document.getElementById("closeSmartBroilerBtn");
    const cancelSbBtn = document.getElementById("cancelSmartBroilerBtn");
    const proceedSbBtn = document.getElementById("proceedSmartBroilerBtn");
    if (closeSbBtn) closeSbBtn.addEventListener("click", closeSmartBroilerModal);
    if (cancelSbBtn) cancelSbBtn.addEventListener("click", closeSmartBroilerModal);
    if (proceedSbBtn) proceedSbBtn.addEventListener("click", () => setTimeout(closeSmartBroilerModal, 120));
    if (sbModal) {
      sbModal.addEventListener("click", (e) => {
        if (e.target === sbModal) closeSmartBroilerModal();
      });
    }

    document.addEventListener("click", async (e) => {
      const copyCredBtn = e.target.closest("[data-copy-cred]");
      if (copyCredBtn) {
        const val = copyCredBtn.getAttribute("data-copy-cred");
        const sbDict = DATA.i18n[currentLang].smartbroilerModal;
        try {
          await navigator.clipboard.writeText(val);
        } catch {
          // Fallback ignored; toast still displays value
        }
        copyCredBtn.classList.add("copied");
        const span = copyCredBtn.querySelector("span");
        if (span) span.textContent = sbDict.copiedBtn;
        showToast(`${sbDict.copiedBtn}: ${val}`);
        clearTimeout(copyCredBtn._timer);
        copyCredBtn._timer = setTimeout(() => {
          copyCredBtn.classList.remove("copied");
          if (span) span.textContent = DATA.i18n[currentLang].smartbroilerModal.copyBtn;
        }, 1800);
        return;
      }
      const sbTrigger = e.target.closest("[data-smartbroiler-demo]");
      if (sbTrigger) {
        e.preventDefault();
        openSmartBroilerModal();
        return;
      }
      const proofBtn = e.target.closest("[data-open-proof]");
      if (proofBtn) {
        openProofModal(proofBtn.getAttribute("data-open-proof"));
        return;
      }
      const galleryBtn = e.target.closest("[data-open-exp-gallery]");
      if (galleryBtn) {
        openExperienceGallery(galleryBtn.getAttribute("data-open-exp-gallery"));
      }
    });

    // Experience Tabs
    document.querySelectorAll("[data-exp-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExpTab = btn.getAttribute("data-exp-tab");
        document.querySelectorAll("[data-exp-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderExperienceAndAchievements();
      });
    });

    // Mobile Menu Drawer
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (mobileBtn && drawer) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Contact Form -> mailto
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const subject = document.getElementById("senderSubject").value.trim();
        const msg = document.getElementById("senderMessage").value.trim();
        const body = `Halo Dafa,\n\nNama: ${name}\nEmail: ${email}\n\n${msg}`;
        const mailtoUrl = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoUrl;
      });
    }

    // Copy contact info
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const contactSummary = `${DATA.profile.name} | Email: ${DATA.profile.email} | Telp/WA: ${DATA.profile.phone} | GitHub: ${DATA.profile.links.github} | LinkedIn: ${DATA.profile.links.linkedin}`;
        try {
          await navigator.clipboard.writeText(contactSummary);
          showToast(DATA.i18n[currentLang].contact.copySuccess);
        } catch {
          showToast(DATA.profile.email);
        }
      });
    }

    // Scroll Spy & Reveal Observer
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links .nav-link");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => spyObserver.observe(sec));

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  renderAll();
  initInteractions();
})();
