/* ==========================================================================
   Portfolio Renderer & Interactive Controller
   Reads all content from window.PORTFOLIO_DATA (data/portfolio.js)
   ========================================================================== */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Check data/portfolio.js.");
    return;
  }

  let activeDomain = "All";
  let currentProject = null;
  let currentSlideIndex = 0;
  let lastTriggerElement = null;

  const $ = (id) => document.getElementById(id);

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(url);
  }

  function applyLinkAttrs(anchor, url) {
    anchor.href = url || "#";
    if (isExternalUrl(url)) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
  }

  // --------------------------------------------------------------------------
  // Theme Toggle (Dark default / Light toggle)
  // --------------------------------------------------------------------------
  function initThemeToggle() {
    const btn = $("theme-toggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const root = document.documentElement;
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("ee-portfolio-theme", next);
      } catch (e) {}
    });
  }

  // --------------------------------------------------------------------------
  // Hero & Header
  // --------------------------------------------------------------------------
  function renderProfileAndHero() {
    const { profile, hero } = data;

    document.title = profile.pageTitle || `${profile.name} — Portfolio`;
    $("nav-brand").textContent = profile.name;

    const resumeLink = $("nav-resume");
    if (profile.resumeUrl) {
      applyLinkAttrs(resumeLink, profile.resumeUrl);
      if (profile.resumeUrl.startsWith("#")) {
        resumeLink.removeAttribute("target");
        resumeLink.removeAttribute("rel");
      }
    } else {
      resumeLink.hidden = true;
    }

    $("hero-name").textContent = profile.name;
    $("hero-subtitle").textContent = profile.subtitle;
    $("hero-bio").textContent = hero.bio;

    const nowBox = $("now-building-box");
    const nowText = $("now-building-text");
    if (hero.nowBuilding && hero.nowBuilding.label) {
      nowText.textContent = hero.nowBuilding.label;
      if (hero.nowBuilding.footnoteNumber) {
        const sup = createEl("sup", "", hero.nowBuilding.footnoteNumber);
        nowText.appendChild(sup);
      }
      if (!hero.nowBuilding.footnoteText) {
        nowBox.removeAttribute("href");
      }
    } else {
      nowBox.hidden = true;
    }

    const showcase = hero.showcase;
    if (showcase && showcase.image) {
      const img = $("hero-image");
      img.src = showcase.image;
      img.alt = showcase.alt || showcase.caption || "Featured engineering project";
      $("hero-media-caption").textContent = showcase.caption || "";

      const replayBtn = $("hero-replay-btn");
      replayBtn.textContent = showcase.replayLabel || "Replay";
      replayBtn.addEventListener("click", triggerHeroReveal);

      // Run initial reveal cleanly on load
      requestAnimationFrame(() => triggerHeroReveal());
    } else {
      $("hero-showcase").hidden = true;
    }
  }

  function triggerHeroReveal() {
    const mask = $("hero-reveal-mask");
    const fill = $("hero-progress-fill");
    if (!mask || !fill) return;

    mask.classList.remove("animating");
    fill.classList.remove("animating");
    // Force reflow to restart CSS keyframe animation
    void mask.offsetWidth;
    mask.classList.add("animating");
    fill.classList.add("animating");
  }

  // --------------------------------------------------------------------------
  // Projects Grid & EE Domain Filter
  // --------------------------------------------------------------------------
  function renderDomainFilters() {
    const container = $("domain-filters");
    container.innerHTML = "";

    if (!data.profile.showDomainFilters) return;

    const domains = ["All"];
    (data.projects || []).forEach((p) => {
      if (p.domain && !domains.includes(p.domain)) {
        domains.push(p.domain);
      }
    });

    if (domains.length <= 2) return;

    domains.forEach((domain) => {
      const btn = createEl(
        "button",
        `filter-btn${domain === activeDomain ? " active" : ""}`,
        domain
      );
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(domain === activeDomain));
      btn.addEventListener("click", () => {
        activeDomain = domain;
        renderDomainFilters();
        renderProjects();
      });
      container.appendChild(btn);
    });
  }

  function buildProjectCard(project) {
    const card = createEl("button", "project-card");
    card.type = "button";
    card.dataset.projectId = project.id;
    card.setAttribute("aria-label", `Open details for ${project.title}`);

    const thumbWrap = createEl("div", "project-thumb");
    const img = createEl("img");
    img.src = project.thumbnail || (project.gallery && project.gallery[0] && project.gallery[0].src) || "";
    img.alt = project.title;
    img.loading = "lazy";
    thumbWrap.appendChild(img);
    card.appendChild(thumbWrap);

    const body = createEl("div", "project-card-body");
    body.appendChild(createEl("h3", "project-card-title", project.title));
    if (project.tagline) {
      body.appendChild(createEl("p", "project-card-tagline", project.tagline));
    }
    card.appendChild(body);

    if (project.specs && project.specs.length > 0) {
      const dl = createEl("dl", "card-specs");
      project.specs.forEach((spec) => {
        const row = createEl("div", "card-spec-row");
        row.appendChild(createEl("dt", "", spec.label));
        row.appendChild(createEl("dd", "", spec.value));
        dl.appendChild(row);
      });
      card.appendChild(dl);
    }

    card.addEventListener("click", () => {
      openProjectModal(project.id, card, true);
    });

    return card;
  }

  function renderProjects() {
    const featuredContainer = $("projects-featured");
    const standardContainer = $("projects-standard");
    featuredContainer.innerHTML = "";
    standardContainer.innerHTML = "";

    const allProjects = data.projects || [];
    const filtered =
      activeDomain === "All"
        ? allProjects
        : allProjects.filter((p) => p.domain === activeDomain);

    if (activeDomain === "All") {
      const featured = filtered.filter((p) => p.featured);
      const standard = filtered.filter((p) => !p.featured);

      featured.forEach((p) => featuredContainer.appendChild(buildProjectCard(p)));
      standard.forEach((p) => standardContainer.appendChild(buildProjectCard(p)));
    } else {
      // When filtering by a specific EE domain, show matching cards cleanly in the 3-col grid
      filtered.forEach((p) => featuredContainer.appendChild(buildProjectCard(p)));
    }
  }

  // --------------------------------------------------------------------------
  // Project Detail Modal (#project/<id>)
  // --------------------------------------------------------------------------
  function openProjectModal(projectId, triggerEl, updateHash) {
    const project = (data.projects || []).find((p) => p.id === projectId);
    if (!project) return;

    currentProject = project;
    currentSlideIndex = 0;
    lastTriggerElement = triggerEl || document.activeElement;

    $("modal-title").textContent = project.title;
    $("modal-tagline").textContent = project.tagline || "";

    // Spec table
    const specsEl = $("modal-specs");
    specsEl.innerHTML = "";
    if (project.specs && project.specs.length > 0) {
      specsEl.hidden = false;
      project.specs.forEach((spec) => {
        const row = createEl("div", "spec-row");
        row.appendChild(createEl("dt", "", spec.label));
        row.appendChild(createEl("dd", "", spec.value));
        specsEl.appendChild(row);
      });
    } else {
      specsEl.hidden = true;
    }

    // Overview paragraphs
    const overviewEl = $("modal-overview");
    overviewEl.innerHTML = "";
    const paragraphs = Array.isArray(project.overview)
      ? project.overview
      : project.overview
      ? [project.overview]
      : [];
    paragraphs.forEach((text) => {
      overviewEl.appendChild(createEl("p", "", text));
    });

    // Optional highlights / key specs list
    const highlightsSec = $("modal-highlights-section");
    const highlightsList = $("modal-highlights");
    highlightsList.innerHTML = "";
    if (project.highlights && project.highlights.length > 0) {
      highlightsSec.hidden = false;
      project.highlights.forEach((item) => {
        highlightsList.appendChild(createEl("li", "", item));
      });
    } else {
      highlightsSec.hidden = true;
    }

    // Resource links
    const linksEl = $("modal-links");
    linksEl.innerHTML = "";
    (project.links || []).forEach((item) => {
      const a = createEl("a", "", item.label);
      applyLinkAttrs(a, item.url);
      linksEl.appendChild(a);
    });

    renderModalGallery();

    const modal = $("project-modal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $("modal-close").focus();

    if (updateHash) {
      const targetHash = `#project/${project.id}`;
      if (window.location.hash !== targetHash) {
        history.pushState({ projectId: project.id }, "", targetHash);
      }
    }
  }

  function getProjectSlides(project) {
    if (project.gallery && project.gallery.length > 0) {
      return project.gallery;
    }
    if (project.thumbnail) {
      return [{ src: project.thumbnail, caption: project.title }];
    }
    return [];
  }

  function renderModalGallery() {
    if (!currentProject) return;
    const slides = getProjectSlides(currentProject);
    const mainImg = $("modal-main-image");
    const captionEl = $("modal-image-caption");
    const thumbsEl = $("modal-thumbs");
    const prevBtn = $("gallery-prev");
    const nextBtn = $("gallery-next");

    if (slides.length === 0) {
      mainImg.src = "";
      mainImg.alt = "";
      captionEl.textContent = "";
      thumbsEl.innerHTML = "";
      prevBtn.hidden = true;
      nextBtn.hidden = true;
      return;
    }

    const slide = slides[currentSlideIndex] || slides[0];
    mainImg.src = slide.src;
    mainImg.alt = slide.caption || currentProject.title;
    captionEl.textContent = slide.caption || "";

    const multi = slides.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;

    thumbsEl.innerHTML = "";
    slides.forEach((s, idx) => {
      const btn = createEl(
        "button",
        `modal-thumb-btn${idx === currentSlideIndex ? " active" : ""}`
      );
      btn.type = "button";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === currentSlideIndex));
      btn.setAttribute("aria-label", s.caption || `Image ${idx + 1}`);

      const img = createEl("img");
      img.src = s.src;
      img.alt = "";
      btn.appendChild(img);

      btn.addEventListener("click", () => {
        currentSlideIndex = idx;
        renderModalGallery();
      });

      thumbsEl.appendChild(btn);
    });
  }

  function stepGallery(delta) {
    if (!currentProject) return;
    const slides = getProjectSlides(currentProject);
    if (slides.length <= 1) return;
    currentSlideIndex = (currentSlideIndex + delta + slides.length) % slides.length;
    renderModalGallery();
  }

  function closeProjectModal(updateHash) {
    const modal = $("project-modal");
    if (!modal.classList.contains("open")) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    currentProject = null;

    if (updateHash && window.location.hash.startsWith("#project/")) {
      history.replaceState(null, "", "#projects");
    }

    if (lastTriggerElement && typeof lastTriggerElement.focus === "function") {
      lastTriggerElement.focus();
    }
  }

  function initModalEvents() {
    $("modal-close").addEventListener("click", () => closeProjectModal(true));
    $("gallery-prev").addEventListener("click", () => stepGallery(-1));
    $("gallery-next").addEventListener("click", () => stepGallery(1));

    $("project-modal").addEventListener("click", (e) => {
      if (e.target === $("project-modal")) {
        closeProjectModal(true);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!currentProject) return;
      if (e.key === "Escape") {
        closeProjectModal(true);
      } else if (e.key === "ArrowLeft") {
        stepGallery(-1);
      } else if (e.key === "ArrowRight") {
        stepGallery(1);
      }
    });

    window.addEventListener("hashchange", handleHashRoute);
  }

  function handleHashRoute() {
    const hash = window.location.hash;
    if (hash.startsWith("#project/")) {
      const slug = decodeURIComponent(hash.slice("#project/".length));
      if (!currentProject || currentProject.id !== slug) {
        openProjectModal(slug, null, false);
      }
    } else if (currentProject) {
      closeProjectModal(false);
    }
  }

  // --------------------------------------------------------------------------
  // Awards, Certificates & Optional Sponsors
  // --------------------------------------------------------------------------
  function renderAwardsAndCerts() {
    const rowsEl = $("awards-rows");
    rowsEl.innerHTML = "";

    const awards = data.awards || [];
    if (awards.length === 0) {
      $("awards").hidden = true;
      return;
    }

    awards.forEach((item) => {
      const row = createEl("div", "award-row");
      row.setAttribute("role", "row");

      const yearCell = createEl("div", "award-year", item.year || "");
      yearCell.setAttribute("role", "cell");
      row.appendChild(yearCell);

      const awardCell = createEl("div");
      awardCell.setAttribute("role", "cell");
      awardCell.appendChild(createEl("div", "award-title", item.title));
      if (item.organization) {
        awardCell.appendChild(createEl("div", "award-org", item.organization));
      }
      row.appendChild(awardCell);

      const recCell = createEl("div", "award-recognition");
      recCell.setAttribute("role", "cell");
      const lines = Array.isArray(item.recognition)
        ? item.recognition
        : item.recognition
        ? [item.recognition]
        : [];
      lines.forEach((line) => {
        recCell.appendChild(createEl("div", "", line));
      });

      if (item.links && item.links.length > 0) {
        const linkRow = createEl("div", "award-links");
        item.links.forEach((lnk) => {
          const a = createEl("a", "", lnk.label);
          applyLinkAttrs(a, lnk.url);
          linkRow.appendChild(a);
        });
        recCell.appendChild(linkRow);
      }
      row.appendChild(recCell);
      rowsEl.appendChild(row);
    });

    // Certificates
    const certSection = $("certificates-section");
    const certGrid = $("certificates-grid");
    certGrid.innerHTML = "";
    const certs = data.certificates || [];

    if (certs.length === 0) {
      certSection.hidden = true;
    } else {
      certSection.hidden = false;
      certs.forEach((cert) => {
        const item = createEl("div", "certificate-item");
        const titleText = cert.year ? `${cert.title} | ${cert.year}` : cert.title;

        if (cert.url) {
          const a = createEl("a", "certificate-item-title", titleText);
          applyLinkAttrs(a, cert.url);
          item.appendChild(a);
        } else {
          item.appendChild(createEl("div", "certificate-item-title", titleText));
        }

        if (cert.subtitle) {
          item.appendChild(createEl("div", "certificate-item-sub", cert.subtitle));
        }
        certGrid.appendChild(item);
      });
    }

    // Optional Sponsors
    const sponsorSection = $("sponsors-section");
    const sponsorGrid = $("sponsors-grid");
    sponsorGrid.innerHTML = "";
    const sponsors = data.sponsors || [];
    if (sponsors.length > 0) {
      sponsorSection.hidden = false;
      sponsors.forEach((sp) => {
        if (sp.url) {
          const a = createEl("a", "", sp.name);
          applyLinkAttrs(a, sp.url);
          sponsorGrid.appendChild(a);
        } else {
          sponsorGrid.appendChild(createEl("span", "", sp.name || sp));
        }
      });
    } else {
      sponsorSection.hidden = true;
    }
  }

  // --------------------------------------------------------------------------
  // About Section
  // --------------------------------------------------------------------------
  function renderAbout() {
    const about = data.about;
    if (!about) {
      $("about").hidden = true;
      return;
    }

    const paraEl = $("about-paragraphs");
    paraEl.innerHTML = "";
    (about.paragraphs || []).forEach((text) => {
      paraEl.appendChild(createEl("p", "", text));
    });

    const tableEl = $("about-table");
    tableEl.innerHTML = "";
    (about.facts || []).forEach((fact) => {
      const row = createEl("div", "spec-row");
      row.appendChild(createEl("dt", "", fact.label));

      const dd = createEl("dd");
      if (fact.url) {
        const a = createEl("a", "", fact.value);
        applyLinkAttrs(a, fact.url);
        dd.appendChild(a);
      } else {
        dd.textContent = fact.value;
      }
      row.appendChild(dd);
      tableEl.appendChild(row);
    });

    const photo = $("about-photo");
    if (about.photo) {
      photo.src = about.photo;
      photo.alt = about.photoAlt || "About photo";
      $("about-caption").textContent = about.photoCaption || "";
    } else {
      photo.closest(".about-figure").hidden = true;
    }
  }

  // --------------------------------------------------------------------------
  // Contact & Footer
  // --------------------------------------------------------------------------
  function renderContactAndFooter() {
    const { contact, footer, hero } = data;

    const emailEl = $("contact-email");
    if (contact && contact.email) {
      emailEl.textContent = contact.email;
      emailEl.href = `mailto:${contact.email}`;
    } else {
      emailEl.hidden = true;
    }

    const linksEl = $("contact-links");
    linksEl.innerHTML = "";
    ((contact && contact.links) || []).forEach((lnk) => {
      const a = createEl("a", "", lnk.label);
      applyLinkAttrs(a, lnk.url);
      linksEl.appendChild(a);
    });

    $("footer-copy").textContent = (footer && footer.copyright) || "";
    $("footer-note").textContent = (footer && footer.rightNote) || "";

    const footnoteEl = $("footnote-1");
    footnoteEl.innerHTML = "";
    if (hero && hero.nowBuilding && hero.nowBuilding.footnoteText) {
      const num = hero.nowBuilding.footnoteNumber || "1";
      const sup = createEl("sup", "", `${num} `);
      footnoteEl.appendChild(sup);

      const a = createEl("a", "", `${hero.nowBuilding.footnoteText} ↩`);
      applyLinkAttrs(a, hero.nowBuilding.footnoteUrl || "#top");
      footnoteEl.appendChild(a);
    }
  }

  // --------------------------------------------------------------------------
  // Boot
  // --------------------------------------------------------------------------
  function init() {
    initThemeToggle();
    renderProfileAndHero();
    renderDomainFilters();
    renderProjects();
    renderAwardsAndCerts();
    renderAbout();
    renderContactAndFooter();
    initModalEvents();
    handleHashRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
