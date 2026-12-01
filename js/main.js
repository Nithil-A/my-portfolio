(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const STORAGE_KEY = "mern_portfolio_custom_profile_v1";
  const THEME_KEY = "mern_portfolio_theme_v1";
  const THEMES = ["obsidian", "midnight", "light"];

  // Merge saved personalization if present
  let profile = { ...DATA.personalInfo };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      profile = { ...profile, ...JSON.parse(saved) };
    }
  } catch {
    // Ignore storage errors
  }

  /* ========================================================================
     1. Personal Info Hydration
     ======================================================================== */
  function renderProfileInfo() {
    document.getElementById("heroName").textContent = profile.name;
    document.getElementById("heroLocation").textContent = profile.location;
    document.getElementById("availabilityBadge").textContent = profile.availability;
    document.getElementById("aboutSummaryText").textContent = profile.summary;
    document.getElementById("footerOwner").textContent = profile.name;
    document.getElementById("navBrandText").textContent =
      profile.name !== DATA.personalInfo.name
        ? `${profile.name.toLowerCase().replace(/\s+/g, ".")}()`
        : profile.brandTag;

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
  function renderExperience() {
    const container = document.getElementById("experienceList");
    container.innerHTML = DATA.experiences
      .map(
        (exp) => `
        <article class="exp-card spotlight-card reveal">
          <span class="exp-node" aria-hidden="true"></span>
          <div class="exp-header">
            <div>
              <div class="exp-company-row">
                <h3 class="exp-company">${escapeHtml(exp.company)}</h3>
                <span class="exp-project-tag mono">${escapeHtml(exp.projectTag)}</span>
              </div>
              <div class="exp-role">${escapeHtml(exp.role)}</div>
            </div>
            <div class="exp-meta">
              <div class="exp-period mono">${escapeHtml(exp.period)}</div>
              <div>${escapeHtml(exp.location)}</div>
            </div>
          </div>

          <p class="exp-summary">${escapeHtml(exp.summary)}</p>

          <ul class="exp-bullets">
            ${exp.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>

          <div class="exp-tech">
            ${exp.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ========================================================================
     6. Corporate Travel CRM Interactive Workflow
     ======================================================================== */
  function initCrmWorkflow() {
    const track = document.getElementById("crmPipelineTrack");
    const actorEl = document.getElementById("inspectorActor");
    const titleEl = document.getElementById("inspectorTitle");
    const badgeEl = document.getElementById("inspectorBadge");
    const descEl = document.getElementById("inspectorDesc");
    const tagsEl = document.getElementById("inspectorTags");
    const logEl = document.getElementById("inspectorLog");
    const simBtn = document.getElementById("simulateCrmBtn");
    const simText = document.getElementById("simulateBtnText");

    let activeStep = 0;
    let simTimer = null;

    track.innerHTML = DATA.crmWorkflow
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

    const nodes = track.querySelectorAll(".pipe-node");

    function selectStep(idx) {
      activeStep = idx;
      const item = DATA.crmWorkflow[idx];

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

    nodes.forEach((node) => {
      node.addEventListener("click", () => {
        stopSimulation();
        selectStep(parseInt(node.dataset.step, 10));
      });
    });

    function stopSimulation() {
      if (simTimer) {
        clearInterval(simTimer);
        simTimer = null;
        simText.textContent = "Simulate Live Flow";
      }
    }

    simBtn.addEventListener("click", () => {
      if (simTimer) {
        stopSimulation();
        return;
      }
      simText.textContent = "Running Simulation...";
      selectStep(0);
      let step = 0;
      simTimer = setInterval(() => {
        step++;
        if (step >= DATA.crmWorkflow.length) {
          stopSimulation();
          showToast("Corporate Travel CRM lifecycle completed!");
          return;
        }
        selectStep(step);
      }, 1500);
    });

    selectStep(0);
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
      header.classList.toggle("scrolled", scrollY > 36);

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
     12. Theme Toggle, Mobile Drawer, Personalize Modal & Contact Form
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

  function initPersonalizeModal() {
    const modal = document.getElementById("personalizeModal");
    const openBtn = document.getElementById("personalizeBtn");
    const closeBtn = document.getElementById("closeModalBtn");
    const resetBtn = document.getElementById("resetPersonalizeBtn");
    const form = document.getElementById("personalizeForm");

    const fields = {
      name: document.getElementById("editName"),
      location: document.getElementById("editLocation"),
      email: document.getElementById("editEmail"),
      github: document.getElementById("editGithub"),
      linkedin: document.getElementById("editLinkedin")
    };

    function open() {
      fields.name.value = profile.name;
      fields.location.value = profile.location;
      fields.email.value = profile.email;
      fields.github.value = profile.github;
      fields.linkedin.value = profile.linkedin;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    function close() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });

    resetBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      profile = { ...DATA.personalInfo };
      renderProfileInfo();
      close();
      showToast("Restored default details");
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      profile = {
        ...profile,
        name: fields.name.value.trim() || DATA.personalInfo.name,
        location: fields.location.value.trim() || DATA.personalInfo.location,
        email: fields.email.value.trim() || DATA.personalInfo.email,
        github: fields.github.value.trim() || DATA.personalInfo.github,
        linkedin: fields.linkedin.value.trim() || DATA.personalInfo.linkedin
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      renderProfileInfo();
      close();
      showToast("Portfolio details updated!");
    });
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
    initPersonalizeModal();
    initContactForm();
  });
})();
