(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const THEME_KEY = "mern_portfolio_theme_v1";
  const THEMES = ["obsidian", "midnight", "light"];
  const profile = DATA.personalInfo;

  /* ========================================================================
     1. Personal Info Hydration
     ======================================================================== */
  function renderProfileInfo() {
    document.getElementById("heroName").textContent = profile.name;
    document.getElementById("heroLocation").textContent = profile.location;
    document.getElementById("availabilityBadge").textContent = profile.availability;
    document.getElementById("aboutSummaryText").textContent = profile.summary;
    document.getElementById("footerOwner").textContent = profile.name;
    document.getElementById("navBrandText").textContent = profile.brandTag;
    const brandScrollEl = document.getElementById("navBrandScrollText");
    if (brandScrollEl) {
      const tags = profile.brandScrollTags || ["Backend Developer"];
      brandScrollEl.textContent = tags[0];
    }

    const linksEl = document.getElementById("contactLinks");
    const items = [
      { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
      { label: "Location", value: profile.location, href: "#contact" },
      { label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github },
      { label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\//, ""), href: profile.linkedin }
    ];

    linksEl.innerHTML = items
      .map(
        (item) => `
        <a class="contact-link-item" href="${escapeHtml(item.href)}" ${
          item.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""
        }>
          <div>
            <div class="contact-link-label mono">${escapeHtml(item.label)}</div>
            <div class="contact-link-val">${escapeHtml(item.value)}</div>
          </div>
          <span class="mono" style="color: var(--accent-2);">↗</span>
        </a>
      `
      )
      .join("");
  }

  /* ========================================================================
     2. Animated Stats Counters
     ======================================================================== */
  function renderStats() {
    const row = document.getElementById("statsRow");
    row.innerHTML = DATA.stats
      .map(
        (stat, idx) => `
        <div class="stat-box">
          <div class="stat-val" data-target="${stat.value}" data-decimals="${stat.decimals}" data-suffix="${stat.suffix}" id="statVal${idx}">
            0${stat.suffix}
          </div>
          <div class="stat-label">${escapeHtml(stat.label)}</div>
        </div>
      `
      )
      .join("");

    const statEls = row.querySelectorAll(".stat-val");
    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals, 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = `${current.toFixed(decimals)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };

    statEls.forEach((el, i) => setTimeout(() => animateCounter(el), 350 + i * 110));
  }

  /* ========================================================================
     3. Typing Role Effect
     ======================================================================== */
  function initTypingEffect() {
    const target = document.getElementById("typingTarget");
    const roles = DATA.typingRoles;
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function loop() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(loop, 1800);
          return;
        }
        setTimeout(loop, 48);
      } else {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(loop, 320);
          return;
        }
        setTimeout(loop, 24);
      }
    }
    loop();
  }

  /* ========================================================================
     4. Interactive API Terminal Playground
     ======================================================================== */
  function initTerminalPlayground() {
    const tabs = document.querySelectorAll(".term-tab");
    const methodEl = document.getElementById("httpMethod");
    const urlEl = document.getElementById("endpointUrl");
    const statusEl = document.getElementById("httpStatus");
    const codeEl = document.getElementById("terminalCode");
    const copyBtn = document.getElementById("copyJsonBtn");
    let currentKey = "profile";

    function highlightJson(obj) {
      const json = JSON.stringify(obj, null, 2);
      return escapeHtml(json).replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?)/g,
        (match) => {
          if (/:$/.test(match)) {
            return `<span class="json-key">${match}</span>`;
          }
          return `<span class="json-string">${match}</span>`;
        }
      );
    }

    function renderEndpoint(key) {
      currentKey = key;
      const spec = DATA.apiPlayground[key];
      codeEl.classList.add("switching");

      setTimeout(() => {
        methodEl.textContent = spec.method;
        urlEl.textContent = spec.endpoint;
        statusEl.textContent = `${spec.status} · ${spec.latency}`;
        codeEl.innerHTML = highlightJson(spec.payload);
        codeEl.classList.remove("switching");
      }, 150);
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderEndpoint(tab.dataset.endpoint);
      });
    });

    copyBtn.addEventListener("click", async () => {
      const raw = JSON.stringify(DATA.apiPlayground[currentKey].payload, null, 2);
      try {
        await navigator.clipboard.writeText(raw);
        showToast("JSON payload copied to clipboard");
      } catch {
        showToast("Copied JSON preview");
      }
    });

    renderEndpoint("profile");
  }

  /* ========================================================================
     5. Experience Timeline
     ======================================================================== */
  function formatHighlightText(text) {
    const idx = text.indexOf(":");
    if (idx > 0 && idx < 56) {
      const label = text.slice(0, idx + 1);
      const rest = text.slice(idx + 1);
      return `<strong class="bullet-lead">${escapeHtml(label)}</strong>${escapeHtml(rest)}`;
    }
    return escapeHtml(text);
  }

  function renderExperience() {
    const container = document.getElementById("experienceList");
    container.innerHTML = DATA.experiences
      .map((exp) => {
        const projectTitleHtml = exp.projectTitle
          ? `<div class="exp-project-title mono">${escapeHtml(exp.projectTitle)}</div>`
          : "";

        const apisHtml =
          exp.externalApis && exp.externalApis.length
            ? `
            <div class="exp-apis-row">
              <span class="exp-apis-label mono">External APIs Integrated:</span>
              ${exp.externalApis
                .map((api) => `<span class="api-pill mono">${escapeHtml(api)}</span>`)
                .join("")}
            </div>
          `
            : "";

        const workflowHtml =
          exp.workflow && exp.workflow.length
            ? `
            <div class="exp-workflow-block">
              <button
                type="button"
                class="workflow-toggle-btn mono"
                aria-expanded="false"
                data-workflow-toggle="${escapeHtml(exp.id)}"
              >
                <span>Application &amp; Booking Workflow (${exp.workflow.length} Stages)</span>
                <span class="workflow-chevron" aria-hidden="true">▾</span>
              </button>
              <div class="workflow-drawer" id="workflow-${escapeHtml(exp.id)}" aria-hidden="true">
                <div class="workflow-drawer-inner">
                  <ol class="exp-workflow-list">
                    ${exp.workflow
                      .map(
                        (step, idx) => `
                        <li class="exp-workflow-step">
                          <span class="wf-step-num mono">0${idx + 1}</span>
                          <div>
                            <div class="wf-step-title">${escapeHtml(step.title)}</div>
                            <p class="wf-step-detail">${escapeHtml(step.detail)}</p>
                          </div>
                        </li>
                      `
                      )
                      .join("")}
                  </ol>
                </div>
              </div>
            </div>
          `
            : "";

        const projectsHtml =
          exp.projects && exp.projects.length
            ? `
            <div class="exp-projects-grid">
              ${exp.projects
                .map(
                  (proj) => `
                  <div class="exp-project-card">
                    <div class="exp-project-header">
                      <h4 class="exp-project-name">${escapeHtml(proj.title)}</h4>
                    </div>
                    <ul class="exp-bullets">
                      ${proj.highlights.map((item) => `<li>${formatHighlightText(item)}</li>`).join("")}
                    </ul>
                    <div class="exp-tech">
                      ${proj.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          `
            : "";

        const bulletsHtml =
          exp.highlights && exp.highlights.length
            ? `
            <ul class="exp-bullets">
              ${exp.highlights.map((item) => `<li>${formatHighlightText(item)}</li>`).join("")}
            </ul>
          `
            : "";

        const techHtml =
          exp.tech && exp.tech.length
            ? `
            <div class="exp-tech">
              ${exp.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}
            </div>
          `
            : "";

        return `
        <article class="exp-card spotlight-card reveal">
          <span class="exp-node" aria-hidden="true"></span>
          <div class="exp-header">
            <div>
              <div class="exp-company-row">
                <h3 class="exp-company">${escapeHtml(exp.company)}</h3>
                <span class="exp-project-tag mono">${escapeHtml(exp.projectTag)}</span>
              </div>
              <div class="exp-role">${escapeHtml(exp.role)}</div>
              ${projectTitleHtml}
            </div>
            <div class="exp-meta">
              <div class="exp-period mono">${escapeHtml(exp.period)}</div>
              <div>${escapeHtml(exp.location)}</div>
            </div>
          </div>

          ${apisHtml}

          <p class="exp-summary">${escapeHtml(exp.summary)}</p>

          ${projectsHtml}
          ${bulletsHtml}
          ${workflowHtml}
          ${techHtml}
        </article>
      `;
      })
      .join("");

    container.querySelectorAll("[data-workflow-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const drawer = document.getElementById(`workflow-${btn.dataset.workflowToggle}`);
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isOpen));
        btn.classList.toggle("open", !isOpen);
        drawer.classList.toggle("open", !isOpen);
        drawer.setAttribute("aria-hidden", String(isOpen));
      });
    });
  }

  /* ========================================================================
     6. Corporate Travel CRM Interactive Workflow & Microservice Explorer
     ======================================================================== */
  function initCrmWorkflow() {
    const viewTabs = document.querySelectorAll("[data-crm-view]");
    const paneFlow = document.getElementById("crmPaneFlow");
    const paneModules = document.getElementById("crmPaneModules");

    const track = document.getElementById("crmPipelineTrack");
    const actorEl = document.getElementById("inspectorActor");
    const titleEl = document.getElementById("inspectorTitle");
    const badgeEl = document.getElementById("inspectorBadge");
    const descEl = document.getElementById("inspectorDesc");
    const tagsEl = document.getElementById("inspectorTags");
    const logEl = document.getElementById("inspectorLog");
    const simBtn = document.getElementById("simulateCrmBtn");
    const simText = document.getElementById("simulateBtnText");

    const infraStrip = document.getElementById("crmInfraStrip");
    const servicesStrip = document.getElementById("crmServicesStrip");
    const suppliersStrip = document.getElementById("crmSuppliersStrip");
    const modulesGrid = document.getElementById("crmModulesGrid");
    const modBadgeEl = document.getElementById("modInspectorBadge");
    const modTitleEl = document.getElementById("modInspectorTitle");
    const modSubEl = document.getElementById("modInspectorSub");
    const modSummaryEl = document.getElementById("modInspectorSummary");
    const modCapsEl = document.getElementById("modInspectorCaps");
    const modTagsEl = document.getElementById("modInspectorTags");

    if (servicesStrip && DATA.crmServices) {
      servicesStrip.innerHTML = DATA.crmServices
        .map((svc) => `<span class="service-pill">${escapeHtml(svc)}</span>`)
        .join("");
    }

    if (suppliersStrip && DATA.crmSuppliers) {
      suppliersStrip.innerHTML = DATA.crmSuppliers
        .map((sup) => `<span class="supplier-pill mono">${escapeHtml(sup)}</span>`)
        .join("");
    }

    let currentView = "booking";
    let simTimer = null;

    function getFlowItems() {
      return currentView === "enquiry" ? DATA.crmEnquiryWorkflow : DATA.crmWorkflow;
    }

    function stopSimulation() {
      if (simTimer) {
        clearInterval(simTimer);
        simTimer = null;
      }
      simText.textContent =
        currentView === "enquiry" ? "Simulate Enquiry Flow" : "Simulate Live Flow";
    }

    function selectStep(idx) {
      const items = getFlowItems();
      const item = items[idx];
      if (!item) return;

      const nodes = track.querySelectorAll(".pipe-node");
      nodes.forEach((node, i) => {
        node.classList.toggle("active", i === idx);
        node.classList.toggle("completed", i < idx);
      });

      actorEl.textContent = `Step ${item.step} · ${item.actor}`;
      titleEl.textContent = item.title;
      badgeEl.textContent = item.badge;
      descEl.textContent = item.description;
      tagsEl.innerHTML = item.services
        .map((s) => `<span class="tech-chip">${escapeHtml(s)}</span>`)
        .join("");
      logEl.textContent = item.log;
    }

    function renderFlowPipeline() {
      const items = getFlowItems();
      track.classList.toggle("cols-4", items.length === 4);
      track.innerHTML = items
        .map(
          (item, idx) => `
          <button type="button" class="pipe-node ${idx === 0 ? "active" : ""}" data-step="${idx}">
            <span class="pipe-step-num mono">0${item.step}</span>
            <span class="pipe-actor mono">${escapeHtml(item.actor)}</span>
            <div class="pipe-title">${escapeHtml(item.title)}</div>
          </button>
        `
        )
        .join("");

      track.querySelectorAll(".pipe-node").forEach((node) => {
        node.addEventListener("click", () => {
          stopSimulation();
          selectStep(parseInt(node.dataset.step, 10));
        });
      });

      selectStep(0);
    }

    function selectModule(idx) {
      const mod = DATA.crmModules[idx];
      if (!mod) return;

      modulesGrid.querySelectorAll(".module-card").forEach((card, i) => {
        card.classList.toggle("active", i === idx);
      });

      modBadgeEl.textContent = mod.badge;
      modTitleEl.textContent = mod.name;
      modSubEl.textContent = mod.subtitle;
      modSummaryEl.textContent = mod.summary;
      modCapsEl.innerHTML = mod.capabilities
        .map((cap) => `<li>${formatHighlightText(cap)}</li>`)
        .join("");
      modTagsEl.innerHTML = mod.tags
        .map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`)
        .join("");
    }

    function renderModulesView() {
      infraStrip.innerHTML = DATA.crmInfra
        .map(
          (item) => `
          <div class="infra-pill-card">
            <span class="infra-label mono">${escapeHtml(item.label)}</span>
            <div class="infra-value">${escapeHtml(item.value)}</div>
          </div>
        `
        )
        .join("");

      modulesGrid.innerHTML = DATA.crmModules
        .map(
          (mod, idx) => `
          <button type="button" class="module-card ${idx === 0 ? "active" : ""}" data-mod-idx="${idx}">
            <span class="pipe-step-num mono">0${idx + 1}</span>
            <span class="pipe-actor mono">${escapeHtml(mod.subtitle)}</span>
            <div class="pipe-title">${escapeHtml(mod.name)}</div>
          </button>
        `
        )
        .join("");

      modulesGrid.querySelectorAll(".module-card").forEach((card) => {
        card.addEventListener("click", () => {
          selectModule(parseInt(card.dataset.modIdx, 10));
        });
      });

      selectModule(0);
    }

    viewTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const nextView = tab.dataset.crmView;
        if (nextView === currentView) return;

        stopSimulation();
        currentView = nextView;

        viewTabs.forEach((t) => {
          const isActive = t.dataset.crmView === nextView;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });

        const showModules = nextView === "modules";
        paneFlow.hidden = showModules;
        paneModules.hidden = !showModules;
        paneFlow.classList.toggle("active", !showModules);
        paneModules.classList.toggle("active", showModules);

        if (!showModules) {
          stopSimulation();
          renderFlowPipeline();
        }
      });
    });

    simBtn.addEventListener("click", () => {
      if (simTimer) {
        stopSimulation();
        return;
      }
      const items = getFlowItems();
      simText.textContent = "Running Simulation...";
      selectStep(0);
      let step = 0;
      simTimer = setInterval(() => {
        step++;
        if (step >= items.length) {
          stopSimulation();
          showToast(
            currentView === "enquiry"
              ? "AI Enquiry → Quotation lifecycle completed!"
              : "Corporate Travel CRM lifecycle completed!"
          );
          return;
        }
        selectStep(step);
      }, 1500);
    });

    renderFlowPipeline();
    renderModulesView();
  }

  /* ========================================================================
     7. Filterable Skills Grid
     ======================================================================== */
  function initSkillsMatrix() {
    const grid = document.getElementById("skillsGrid");
    const buttons = document.querySelectorAll(".filter-btn");

    function renderSkills(filter) {
      const filtered =
        filter === "all"
          ? DATA.skills
          : DATA.skills.filter((s) => s.category === filter);

      grid.innerHTML = filtered
        .map(
          (skill, idx) => `
          <div class="skill-card spotlight-card" style="animation-delay: ${idx * 35}ms">
            <div class="skill-top">
              <span class="skill-cat-dot" data-cat="${escapeHtml(skill.category)}"></span>
              <span class="skill-level mono">${escapeHtml(skill.level)}</span>
            </div>
            <div class="skill-name">${escapeHtml(skill.name)}</div>
          </div>
        `
        )
        .join("");

      bindSpotlightCards();
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderSkills(btn.dataset.filter);
      });
    });

    renderSkills("all");
  }

  /* ========================================================================
     8. Education Cards
     ======================================================================== */
  function renderEducation() {
    const grid = document.getElementById("educationGrid");
    grid.innerHTML = DATA.education
      .map(
        (edu) => `
        <article class="edu-card spotlight-card reveal">
          <span class="edu-period mono">${escapeHtml(edu.period)}</span>
          <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
          <div class="edu-inst">${escapeHtml(edu.institution)}</div>
          <div class="edu-loc mono">${escapeHtml(edu.location)}</div>
          <p class="edu-detail">${escapeHtml(edu.detail)}</p>
        </article>
      `
      )
      .join("");
  }

  /* ========================================================================
     9. Scroll Observers, Timeline Progress & Navbar Active Link
     ======================================================================== */
  function initScrollChoreography() {
    const header = document.getElementById("siteHeader");
    const brandScrollEl = document.getElementById("navBrandScrollText");
    const scrollTags =
      profile.brandScrollTags && profile.brandScrollTags.length
        ? profile.brandScrollTags
        : ["Backend Developer"];
    let scrollTagIdx = 0;
    let brandCycleTimer = null;
    let brandSwapTimeout = null;

    function stopBrandCycle() {
      if (brandCycleTimer) {
        clearInterval(brandCycleTimer);
        brandCycleTimer = null;
      }
      if (brandSwapTimeout) {
        clearTimeout(brandSwapTimeout);
        brandSwapTimeout = null;
      }
      if (brandScrollEl) {
        brandScrollEl.classList.remove("is-exiting", "is-entering");
        scrollTagIdx = 0;
        brandScrollEl.textContent = scrollTags[0];
      }
    }

    function startBrandCycle() {
      if (!brandScrollEl || brandCycleTimer || scrollTags.length <= 1) return;
      brandCycleTimer = setInterval(() => {
        if (!header.classList.contains("scrolled")) return;
        brandScrollEl.classList.add("is-exiting");
        brandSwapTimeout = setTimeout(() => {
          scrollTagIdx = (scrollTagIdx + 1) % scrollTags.length;
          brandScrollEl.textContent = scrollTags[scrollTagIdx];
          brandScrollEl.classList.remove("is-exiting");
          brandScrollEl.classList.add("is-entering");
          void brandScrollEl.offsetWidth;
          brandScrollEl.classList.remove("is-entering");
        }, 230);
      }, 2400);
    }

    const progress = document.getElementById("scrollProgress");
    const railFill = document.getElementById("timelineRailFill");
    const timelineWrapper = document.querySelector(".timeline-wrapper");
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      const isScrolled = scrollY > 36;
      header.classList.toggle("scrolled", isScrolled);
      if (isScrolled) {
        startBrandCycle();
      } else {
        stopBrandCycle();
      }

      // Timeline rail fill
      if (timelineWrapper && railFill) {
        const rect = timelineWrapper.getBoundingClientRect();
        const viewMid = window.innerHeight * 0.65;
        const passed = viewMid - rect.top;
        const ratio = Math.min(1, Math.max(0, passed / rect.height));
        railFill.style.height = `${ratio * 100}%`;
      }

      // Active nav highlight
      let currentId = "about";
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop - 160) {
          currentId = sec.id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === currentId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ========================================================================
     10. Spotlight Cards, Cursor Glow & Magnetic Buttons
     ======================================================================== */
  function bindSpotlightCards() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initCursorEffects() {
    const glow = document.getElementById("cursorGlow");
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener(
        "mousemove",
        (e) => {
          glow.style.opacity = "1";
          glow.style.left = `${e.clientX}px`;
          glow.style.top = `${e.clientY}px`;
        },
        { passive: true }
      );
    }

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ========================================================================
     11. Animated Node-Graph Canvas Background
     ======================================================================== */
  function initNetworkCanvas() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.getElementById("bgNetworkCanvas");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(58, Math.floor((width * height) / 24000));
    const mouse = { x: -9999, y: -9999 };
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.1
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const nodeColor = isLight ? "rgba(2, 132, 199, 0.45)" : "rgba(56, 189, 248, 0.55)";

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * (isLight ? 0.18 : 0.22);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isLight
              ? `rgba(5, 150, 105, ${alpha})`
              : `rgba(16, 185, 129, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (mDist < 170) {
          const alpha = (1 - mDist / 170) * 0.35;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(draw);
    }

    draw();
  }

  /* ========================================================================
     12. Theme Toggle, Mobile Drawer & Contact Form
     ======================================================================== */
  function initThemeToggle() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme && THEMES.includes(savedTheme)) {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "obsidian";
      const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      showToast(`Theme switched to ${next}`);
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    const links = drawer.querySelectorAll(".mobile-link");

    function close() {
      toggle.classList.remove("open");
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
    }

    toggle.addEventListener("click", () => {
      const open = !drawer.classList.contains("open");
      toggle.classList.toggle("open", open);
      drawer.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    });

    links.forEach((l) => l.addEventListener("click", close));
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const statusMsg = document.getElementById("formStatusMsg");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !subject || !message) {
        statusMsg.style.color = "#f59e0b";
        statusMsg.textContent = "Please fill in all fields before sending.";
        return;
      }

      statusMsg.style.color = "var(--accent-1)";
      statusMsg.textContent = `Message prepared for ${profile.name}! Opening mail draft...`;
      showToast("Inquiry ready! Opening email client...");

      const mailto = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(
        `[Portfolio] ${subject}`
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

      window.location.href = mailto;
      form.reset();
    });
  }

  /* ========================================================================
     Helpers
     ======================================================================== */
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ========================================================================
     Boot
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    renderProfileInfo();
    renderStats();
    renderExperience();
    renderEducation();
    initTypingEffect();
    initTerminalPlayground();
    initCrmWorkflow();
    initSkillsMatrix();
    initScrollChoreography();
    bindSpotlightCards();
    initCursorEffects();
    initNetworkCanvas();
    initThemeToggle();
    initMobileMenu();
    initContactForm();
  });
})();
