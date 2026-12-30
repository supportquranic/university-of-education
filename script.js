const UE_PROGRAMS = [
  // Bachelor Programs (24)
  { name: "BS Computer Science", level: "bs", levelLabel: "BS / Bachelor", discipline: "cs", division: "Science & Technology", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Information Technology", level: "bs", levelLabel: "BS / Bachelor", discipline: "cs", division: "Science & Technology", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Chemistry", level: "bs", levelLabel: "BS / Bachelor", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Zoology", level: "bs", levelLabel: "BS / Bachelor", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Botany", level: "bs", levelLabel: "BS / Bachelor", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Physics", level: "bs", levelLabel: "BS / Bachelor", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Mathematics", level: "bs", levelLabel: "BS / Bachelor", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "B.Ed. (Hons)", level: "bs", levelLabel: "BS / Bachelor", discipline: "education", division: "Division of Education", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "B.Ed. Secondary (1.5 Years)", level: "bs", levelLabel: "BS / Bachelor", discipline: "education", division: "Division of Education", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "B.Ed. (Hons) Special Education", level: "bs", levelLabel: "BS / Bachelor", discipline: "education", division: "Division of Education", campuses: "township lowermall multan faisalabad" },
  { name: "B.Ed. (Hons) ELM", level: "bs", levelLabel: "BS / Bachelor", discipline: "education", division: "Division of Education", campuses: "township lowermall multan" },
  { name: "B.Ed. Secondary 1.5 (ELM)", level: "bs", levelLabel: "BS / Bachelor", discipline: "education", division: "Division of Education", campuses: "township lowermall" },
  { name: "BS Physical Education and Sports Sciences", level: "bs", levelLabel: "BS / Bachelor", discipline: "education", division: "Division of Education", campuses: "township lowermall multan" },
  { name: "BBA", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Management & Admin Science", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Business Analytics", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Management & Admin Science", campuses: "township lowermall" },
  { name: "BS Public Administration", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Management & Admin Science", campuses: "township lowermall" },
  { name: "BS Economics", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Arts & Social Sciences", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Economics and Finance", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Management & Admin Science", campuses: "township lowermall" },
  { name: "BS English", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Arts & Social Sciences", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Urdu", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Islamic & Oriental Learning", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS History", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Arts & Social Sciences", campuses: "township lowermall multan" },
  { name: "BS Islamic Studies", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Islamic & Oriental Learning", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BFA Painting", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Arts & Social Sciences", campuses: "bankroad lowermall" },
  { name: "BFA Graphic Design", level: "bs", levelLabel: "BS / Bachelor", discipline: "business", division: "Arts & Social Sciences", campuses: "bankroad lowermall" },

  // Post-ADP Programs (13)
  { name: "BS Information Technology (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "cs", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Botany (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Chemistry (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Mathematics (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Physics (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Zoology (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "B.Ed. (Hons) (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "education", division: "Division of Education", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "B.Ed. (Hons) - ELM (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "education", division: "Division of Education", campuses: "township lowermall" },
  { name: "BBA (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "business", division: "Management & Admin Science", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Economics (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "business", division: "Arts & Social Sciences", campuses: "township bankroad lowermall multan faisalabad" },
  { name: "BS Economics and Finance (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "business", division: "Management & Admin Science", campuses: "township lowermall" },
  { name: "BS English (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "business", division: "Arts & Social Sciences", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "BS Urdu (Post ADP)", level: "adp", levelLabel: "Post-ADP", discipline: "business", division: "Islamic & Oriental Learning", campuses: "township bankroad lowermall multan faisalabad" },

  // MS / MPhil Programs (17)
  { name: "MS Computer Science", level: "ms", levelLabel: "MS / MPhil", discipline: "cs", division: "Science & Technology", campuses: "township multan faisalabad" },
  { name: "MS Information Technology", level: "ms", levelLabel: "MS / MPhil", discipline: "cs", division: "Science & Technology", campuses: "township multan faisalabad" },
  { name: "MS Mathematics", level: "ms", levelLabel: "MS / MPhil", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "MS Physics", level: "ms", levelLabel: "MS / MPhil", discipline: "sciences", division: "Science & Technology", campuses: "township multan faisalabad dgkhan attock" },
  { name: "MS Chemistry", level: "ms", levelLabel: "MS / MPhil", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "MS Zoology", level: "ms", levelLabel: "MS / MPhil", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad dgkhan vehari" },
  { name: "MS Botany", level: "ms", levelLabel: "MS / MPhil", discipline: "sciences", division: "Science & Technology", campuses: "township bankroad multan faisalabad vehari" },
  { name: "MPhil Education", level: "ms", levelLabel: "MS / MPhil", discipline: "education", division: "Division of Education", campuses: "township bankroad lowermall multan faisalabad dgkhan vehari jauharabad attock" },
  { name: "MPhil Educational Leadership and Policy Studies", level: "ms", levelLabel: "MS / MPhil", discipline: "education", division: "Division of Education", campuses: "township" },
  { name: "MPhil Special Education", level: "ms", levelLabel: "MS / MPhil", discipline: "education", division: "Division of Education", campuses: "township" },
  { name: "MBA", level: "ms", levelLabel: "MS / MPhil", discipline: "business", division: "Management & Admin Science", campuses: "township lowermall multan faisalabad" },
  { name: "MS Management Sciences", level: "ms", levelLabel: "MS / MPhil", discipline: "business", division: "Management & Admin Science", campuses: "township lowermall" },
  { name: "MPhil Economics", level: "ms", levelLabel: "MS / MPhil", discipline: "business", division: "Arts & Social Sciences", campuses: "township lowermall multan" },
  { name: "MPhil English (Linguistics)", level: "ms", levelLabel: "MS / MPhil", discipline: "business", division: "Arts & Social Sciences", campuses: "township bankroad lowermall multan faisalabad" },
  { name: "MPhil Urdu", level: "ms", levelLabel: "MS / MPhil", discipline: "business", division: "Islamic & Oriental Learning", campuses: "township bankroad lowermall multan faisalabad" },
  { name: "MPhil Islamic Studies", level: "ms", levelLabel: "MS / MPhil", discipline: "business", division: "Islamic & Oriental Learning", campuses: "township bankroad lowermall multan" },
  { name: "MPhil in History, Arts & Cultural Heritage", level: "ms", levelLabel: "MS / MPhil", discipline: "business", division: "Arts & Social Sciences", campuses: "lowermall" },

  // PhD Programs (14)
  { name: "PhD Education", level: "phd", levelLabel: "PhD", discipline: "education", division: "Division of Education", campuses: "township bankroad multan" },
  { name: "PhD Special Education", level: "phd", levelLabel: "PhD", discipline: "education", division: "Division of Education", campuses: "township" },
  { name: "PhD Educational Leadership and Policy Studies", level: "phd", levelLabel: "PhD", discipline: "education", division: "Division of Education", campuses: "township" },
  { name: "PhD Zoology", level: "phd", levelLabel: "PhD", discipline: "sciences", division: "Science & Technology", campuses: "township" },
  { name: "PhD Chemistry", level: "phd", levelLabel: "PhD", discipline: "sciences", division: "Science & Technology", campuses: "township" },
  { name: "PhD Botany", level: "phd", levelLabel: "PhD", discipline: "sciences", division: "Science & Technology", campuses: "township" },
  { name: "PhD Physics", level: "phd", levelLabel: "PhD", discipline: "sciences", division: "Science & Technology", campuses: "township" },
  { name: "PhD Mathematics", level: "phd", levelLabel: "PhD", discipline: "sciences", division: "Science & Technology", campuses: "township" },
  { name: "PhD Management Sciences", level: "phd", levelLabel: "PhD", discipline: "business", division: "Management & Admin Science", campuses: "township" },
  { name: "PhD Economics", level: "phd", levelLabel: "PhD", discipline: "business", division: "Arts & Social Sciences", campuses: "township" },
  { name: "PhD Urdu", level: "phd", levelLabel: "PhD", discipline: "business", division: "Islamic & Oriental Learning", campuses: "township lowermall" },
  { name: "PhD English (Linguistics)", level: "phd", levelLabel: "PhD", discipline: "business", division: "Arts & Social Sciences", campuses: "township" },
  { name: "PhD in History, Arts & Cultural Heritage", level: "phd", levelLabel: "PhD", discipline: "business", division: "Arts & Social Sciences", campuses: "lowermall" },
  { name: "PhD Islamic Studies", level: "phd", levelLabel: "PhD", discipline: "business", division: "Islamic & Oriental Learning", campuses: "township" }
];

document.addEventListener("DOMContentLoaded", () => {
  // 1: Screen loads without bar -> 2: Green bar slides down -> 3: Text slides down
  const utilityBar = document.querySelector(".utility-bar");
  if (utilityBar) {
    setTimeout(() => {
      utilityBar.classList.add("is-bar-open");
      document.body.classList.add("utility-open");
    }, 450);

    setTimeout(() => {
      utilityBar.classList.add("is-text-visible");
    }, 850);
  }

  const centerNav = document.querySelector(".hero-center-nav");
  if (centerNav) {
    setTimeout(() => {
      centerNav.classList.add("is-nav-visible");
    }, utilityBar ? 950 : 250);
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero slider
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  let currentSlide = 0;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === currentSlide));
  }

  document.querySelectorAll("#prevSlide, .prev-slide-btn").forEach((btn) => {
    btn.addEventListener("click", () => showSlide(currentSlide - 1));
  });

  document.querySelectorAll("#nextSlide, .next-slide-btn").forEach((btn) => {
    btn.addEventListener("click", () => showSlide(currentSlide + 1));
  });

  // Custom Dropdowns + Live Program Finder
  const finderForm = document.getElementById("programFinderForm");
  const searchInput = document.getElementById("programSearchInput");
  const levelDropdown = document.getElementById("levelDropdown");
  const campusDropdown = document.getElementById("campusDropdown");
  const disciplineGrid = document.getElementById("programCardsGrid");
  const wheelWrap = document.getElementById("programWheelWrap");
  const resultsGrid = document.getElementById("programResultsGrid");
  const statusBar = document.getElementById("finderStatusBar");
  const resetBtn = document.getElementById("resetFinderBtn");

  let activeDiscipline = "all";

  function updateWheelPerspective() {
    if (!resultsGrid || !wheelWrap || wheelWrap.style.display === "none") return;
    const items = Array.from(resultsGrid.querySelectorAll(".wheel-item"));
    if (!items.length) return;

    const containerRect = resultsGrid.getBoundingClientRect();
    const centerY = containerRect.top + containerRect.height / 2;

    let closest = null;
    let closestDist = Infinity;

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const itemCenter = rect.top + rect.height / 2;
      const dist = Math.abs(itemCenter - centerY);
      const norm = Math.min(dist / (containerRect.height * 0.55), 1);

      const scale = 1.06 - norm * 0.28;
      const opacity = 1 - norm * 0.68;
      const zIndex = Math.round((1 - norm) * 20) + 1;

      item.style.transform = `scale(${scale.toFixed(3)})`;
      item.style.opacity = opacity.toFixed(2);
      item.style.zIndex = String(zIndex);

      if (dist < closestDist) {
        closestDist = dist;
        closest = item;
      }
    });

    items.forEach((item) => item.classList.toggle("is-center", item === closest));
  }

  if (resultsGrid) {
    let wheelIndex = 0;
    let wheelLockUntil = 0;

    resultsGrid.addEventListener(
      "scroll",
      () => {
        closeAllDropdowns();
        requestAnimationFrame(updateWheelPerspective);
      },
      { passive: true }
    );

    resultsGrid.addEventListener(
      "wheel",
      (e) => {
        const items = Array.from(resultsGrid.querySelectorAll(".wheel-item"));
        if (!items.length || Math.abs(e.deltaY) < 4) return;

        const dir = e.deltaY > 0 ? 1 : -1;
        const currentIdx = items.findIndex((it) => it.classList.contains("is-center"));
        const baseIdx = currentIdx >= 0 ? currentIdx : wheelIndex;
        const nextIdx = baseIdx + dir;

        if (nextIdx < 0 || nextIdx >= items.length) return;

        e.preventDefault();
        const now = performance.now();
        if (now < wheelLockUntil) return;
        wheelLockUntil = now + 110;
        wheelIndex = nextIdx;

        const target = items[nextIdx];
        const targetTop = target.offsetTop - (resultsGrid.clientHeight - target.offsetHeight) / 2;
        resultsGrid.scrollTo({ top: targetTop, behavior: "smooth" });
      },
      { passive: false }
    );
  }

  window.addEventListener("scroll", () => closeAllDropdowns(), { passive: true });

  function closeAllDropdowns(except = null) {
    document.querySelectorAll(".custom-select.is-open").forEach((dd) => {
      if (dd !== except) {
        dd.classList.remove("is-open");
        dd.querySelector(".custom-select-trigger")?.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll(".custom-select").forEach((dropdown) => {
    const trigger = dropdown.querySelector(".custom-select-trigger");
    const labelEl = dropdown.querySelector(".custom-select-label");
    const options = dropdown.querySelectorAll(".custom-option");

    trigger?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains("is-open");
      closeAllDropdowns(dropdown);
      dropdown.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        dropdown.dataset.value = opt.dataset.val;
        if (labelEl) labelEl.textContent = opt.textContent;
        options.forEach((o) => o.classList.remove("is-selected"));
        opt.classList.add("is-selected");
        closeAllDropdowns();
        renderPrograms();
      });
    });
  });

  document.addEventListener("click", () => closeAllDropdowns());

  function renderPrograms() {
    if (!disciplineGrid || !resultsGrid) return;

    const query = (searchInput?.value || "").trim().toLowerCase();
    const level = levelDropdown?.dataset.value || "all";
    const campus = campusDropdown?.dataset.value || "all";

    const isFiltering = Boolean(query) || level !== "all" || campus !== "all" || activeDiscipline !== "all";

    if (!isFiltering) {
      disciplineGrid.style.display = "flex";
      if (wheelWrap) wheelWrap.style.display = "none";
      if (statusBar) statusBar.style.display = "none";
      return;
    }

    const matches = UE_PROGRAMS.filter((prog) => {
      const matchQuery = !query || prog.name.toLowerCase().includes(query) || prog.division.toLowerCase().includes(query);
      const matchLevel = level === "all" || prog.level === level;
      const matchCampus = campus === "all" || prog.campuses.includes(campus);
      const matchDisc = activeDiscipline === "all" || prog.discipline === activeDiscipline;
      return matchQuery && matchLevel && matchCampus && matchDisc;
    });

    disciplineGrid.style.display = "none";
    if (wheelWrap) wheelWrap.style.display = "block";
    if (statusBar) {
      statusBar.style.display = "flex";
    }

    if (!matches.length) {
      resultsGrid.innerHTML = `
        <div class="clean-card" style="width:100%;">
          <span class="card-badge">No Match</span>
          <h3>No matching degree programs found</h3>
          <p>Try clearing a filter or searching a broader term like BS, MPhil, PhD, Education, or Computer.</p>
        </div>`;
      return;
    }

    const shortLevel = { bs: "BS", adp: "ADP", ms: "MS", phd: "PhD" };
    resultsGrid.innerHTML = matches
      .map(
        (p) => `
        <a href="https://ue.edu.pk/degreeprograms.php" target="_blank" rel="noopener" class="wheel-item">
          <span class="wheel-item-left">
            <span class="wheel-icon lvl-${p.level}">${shortLevel[p.level] || p.levelLabel}</span>
            <span class="wheel-title">${p.name}</span>
          </span>
          <span class="wheel-arrow">&rarr;</span>
        </a>`
      )
      .join("");

    resultsGrid.querySelectorAll(".wheel-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!item.classList.contains("is-center")) {
          e.preventDefault();
          item.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    const items = Array.from(resultsGrid.querySelectorAll(".wheel-item"));
    const midIdx = items.length >= 5 ? 2 : Math.floor((items.length - 1) / 2);
    const targetItem = items[midIdx];
    if (targetItem) {
      resultsGrid.scrollTop =
        targetItem.offsetTop - (resultsGrid.clientHeight - targetItem.offsetHeight) / 2;
    } else {
      resultsGrid.scrollTop = 0;
    }
    updateWheelPerspective();
    requestAnimationFrame(updateWheelPerspective);
  }

  function resetAllFilters() {
    activeDiscipline = "all";
    if (searchInput) searchInput.value = "";
    [levelDropdown, campusDropdown].forEach((dd) => {
      if (!dd) return;
      dd.dataset.value = "all";
      const firstOpt = dd.querySelector('.custom-option[data-val="all"]');
      if (firstOpt) {
        dd.querySelector(".custom-select-label").textContent = firstOpt.textContent;
        dd.querySelectorAll(".custom-option").forEach((o) => o.classList.remove("is-selected"));
        firstOpt.classList.add("is-selected");
      }
    });
    renderPrograms();
  }

  if (finderForm) {
    finderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      renderPrograms();
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderPrograms);
  if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

  document.querySelectorAll("#programCardsGrid [data-discipline]").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      activeDiscipline = card.dataset.discipline;
      renderPrograms();
    });
  });

  // Divisions & Campuses tabs with smooth sliding pill
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabGlider = document.getElementById("tabGlider");
  const tabGrids = {
    divisions: document.getElementById("tab-divisions"),
    campuses: document.getElementById("tab-campuses"),
  };

  function positionTabGlider(activeBtn, instant = false) {
    if (!tabGlider || !activeBtn) return;
    if (instant) tabGlider.style.transition = "none";
    tabGlider.style.width = `${activeBtn.offsetWidth}px`;
    tabGlider.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    if (instant) {
      tabGlider.getBoundingClientRect();
      tabGlider.style.transition = "";
    }
  }

  const placeCards = document.querySelectorAll("#explore .place-card");
  let placeObserver = null;

  function revealPlaceCard(card) {
    card.classList.remove("is-settled");
    card.classList.add("is-visible");
    setTimeout(() => {
      card.classList.add("is-settled");
    }, 1150);
  }

  function observeActiveTabCards() {
    if (!placeCards.length) return;
    if ("IntersectionObserver" in window) {
      if (placeObserver) placeObserver.disconnect();
      placeObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            revealPlaceCard(entry.target);
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      document.querySelectorAll("#explore .tab-grid.is-active .place-card").forEach((card) => {
        if (!card.classList.contains("is-visible")) {
          placeObserver.observe(card);
        }
      });
    } else {
      placeCards.forEach((c) => c.classList.add("is-visible", "is-settled"));
    }
  }

  function activateTab(tabName) {
    let activeBtn = null;
    tabButtons.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active) activeBtn = btn;
    });
    positionTabGlider(activeBtn);
    Object.entries(tabGrids).forEach(([key, grid]) => {
      if (grid) grid.classList.toggle("is-active", key === tabName);
    });
    const activeGrid = tabGrids[tabName];
    if (activeGrid) {
      activeGrid.querySelectorAll(".place-card").forEach((card) => {
        card.classList.remove("is-visible", "is-settled");
      });
      activeGrid.getBoundingClientRect();
      observeActiveTabCards();
    }
  }

  observeActiveTabCards();

  const initialTabBtn = document.querySelector(".tab-btn.is-active");
  if (initialTabBtn) positionTabGlider(initialTabBtn, true);

  window.addEventListener("resize", () => {
    const current = document.querySelector(".tab-btn.is-active");
    if (current) positionTabGlider(current, true);
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  // Fast Stat Counter (1 -> Target on Scroll)
  const statEls = document.querySelectorAll(".stat-num[data-target]");
  if ("IntersectionObserver" in window && statEls.length) {
    const statObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target);
          const suffix = el.dataset.suffix || "";
          const duration = 650;
          const start = performance.now();

          function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.max(1, Math.round(1 + (target - 1) * eased));
            el.textContent = current.toLocaleString() + suffix;
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = target.toLocaleString() + suffix;
            }
          }

          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.25 }
    );

    statEls.forEach((el) => statObserver.observe(el));
  }

  // Staggered Scroll-In Reveal for Discipline Pills (Replays on each scroll visit)
  if (disciplineGrid) {
    if ("IntersectionObserver" in window) {
      let pillSettleTimer = null;
      const pillObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              clearTimeout(pillSettleTimer);
              disciplineGrid.classList.remove("is-animated", "is-visible");
              disciplineGrid.getBoundingClientRect();
              disciplineGrid.classList.add("is-visible");
              pillSettleTimer = setTimeout(() => {
                disciplineGrid.classList.add("is-animated");
              }, 1650);
            } else {
              clearTimeout(pillSettleTimer);
              disciplineGrid.classList.remove("is-visible", "is-animated");
            }
          });
        },
        { threshold: 0.12 }
      );
      pillObserver.observe(disciplineGrid);
    } else {
      disciplineGrid.classList.add("is-visible", "is-animated");
    }
  }

  // Staggered Scroll-In Reveal for Scholarship Posters (Replays on each scroll visit)
  const posterGrid = document.querySelector(".poster-grid");
  if (posterGrid) {
    if ("IntersectionObserver" in window) {
      let posterSettleTimer = null;
      const posterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              clearTimeout(posterSettleTimer);
              posterGrid.classList.remove("is-settled", "is-visible");
              posterGrid.getBoundingClientRect();
              posterGrid.classList.add("is-visible");
              posterSettleTimer = setTimeout(() => {
                posterGrid.classList.add("is-settled");
              }, 1300);
            } else {
              clearTimeout(posterSettleTimer);
              posterGrid.classList.remove("is-visible", "is-settled");
            }
          });
        },
        { threshold: 0.12 }
      );
      posterObserver.observe(posterGrid);
    } else {
      posterGrid.classList.add("is-visible", "is-settled");
    }
  }

  // Notifications Panel Modal (Auto-open after intro + Utility Bar toggle)
  const notifModal = document.getElementById("notificationsModal");
  const notifBody = notifModal?.querySelector(".notif-body");
  const openNotifBtn = document.getElementById("openNotificationsBtn");
  const closeNotifBtn = document.getElementById("closeNotificationsBtn");

  function openNotifModal() {
    if (!notifModal) return;
    notifModal.classList.add("is-open");
    notifModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("notif-open");
  }

  function closeNotifModal() {
    if (!notifModal) return;
    notifModal.classList.remove("is-open");
    notifModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("notif-open");
  }

  if (notifModal) {
    setTimeout(openNotifModal, 3500);

    openNotifBtn?.addEventListener("click", openNotifModal);
    closeNotifBtn?.addEventListener("click", closeNotifModal);

    notifModal.addEventListener("click", (e) => {
      if (e.target === notifModal) closeNotifModal();
    });

    notifModal.addEventListener(
      "wheel",
      (e) => {
        if (!notifModal.classList.contains("is-open") || !notifBody) return;
        if (!notifBody.contains(e.target)) {
          e.preventDefault();
          notifBody.scrollTop += e.deltaY;
        }
      },
      { passive: false }
    );

    notifModal.querySelectorAll(".notif-scroll-link").forEach((link) => {
      link.addEventListener("click", closeNotifModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && notifModal.classList.contains("is-open")) {
        closeNotifModal();
      }
    });
  }

  // UE University Assistant Chatbox
  const chatToggle = document.getElementById("ueChatToggle");
  const chatPanel = document.getElementById("ueChatPanel");
  const chatClose = document.getElementById("ueChatClose");
  const chatNew = document.getElementById("ueChatNew");
  const chatEmpty = document.getElementById("ueChatEmpty");
  const chatForm = document.getElementById("ueChatForm");
  const chatInput = document.getElementById("ueChatInput");
  const chatMessages = document.getElementById("ueChatMessages");
  const chatChips = document.querySelectorAll(".chat-chip");

  function setChatOpen(open) {
    if (!chatPanel || !chatToggle) return;
    chatPanel.classList.toggle("is-open", open);
    chatPanel.setAttribute("aria-hidden", String(!open));
    chatToggle.setAttribute("aria-expanded", String(open));
    if (open) setTimeout(() => chatInput?.focus(), 120);
  }

  chatToggle?.addEventListener("click", () => {
    const isOpen = chatPanel?.classList.contains("is-open");
    setChatOpen(!isOpen);
  });

  chatClose?.addEventListener("click", () => setChatOpen(false));

  function getUEAnswer(rawQuery) {
    const q = rawQuery.toLowerCase().trim();

    if (/(scholarship|peef|ehsaas|uembs|need-based|financial|aid|fee)/.test(q)) {
      return `UE offers 4 major scholarships:<br>• <strong>UEMBS Merit</strong> (semester-wise merit awards)<br>• <strong>PEEF</strong> (Punjab Educational Endowment Fund)<br>• <strong>10% Need-Based Quota</strong><br>• <strong>Ehsaas Undergraduate Scholarship</strong><br><a href="#scholarships">View Scholarship Posters &rarr;</a>`;
    }

    if (/(campus|campuses|lahore|township|bank road|lower mall|multan|faisalabad|vehari|attock|dg khan|jauharabad)/.test(q)) {
      return `UE has <strong>9 constituent campuses</strong> across Punjab: Township (Main, Lahore), Bank Road (Lahore), Lower Mall (Lahore), Multan, Faisalabad, DG Khan, Vehari, Jauharabad, and Attock.<br><a href="#explore">Explore All 9 Campuses &rarr;</a>`;
    }

    if (/(division|divisions|faculty|faculties)/.test(q)) {
      return `UE has <strong>5 Academic Divisions</strong>: Science &amp; Technology, Education, Arts &amp; Social Sciences, Management &amp; Administrative Science, and Islamic &amp; Oriental Learning.<br><a href="#explore">View Divisions &rarr;</a>`;
    }

    if (/(admission|apply|spring|2027|merit list|date|deadline)/.test(q)) {
      return `<strong>Admissions Spring 2027</strong> are open across BS, Post-ADP, MS/MPhil, and PhD programs.<br><a href="admissions.html">Go to Admissions Page &rarr;</a>`;
    }

    if (/(ums|lms|portal|email|library|result|exam)/.test(q)) {
      return `Quick portal links:<br>• <a href="http://ums.ue.edu.pk/" target="_blank" rel="noopener">UMS Portal</a><br>• <a href="http://Lms.ue.edu.pk/" target="_blank" rel="noopener">LMS</a><br>• <a href="http://gmail.ue.edu.pk/" target="_blank" rel="noopener">UE Email</a><br>• <a href="http://centrallibrary.ue.edu.pk:8000/" target="_blank" rel="noopener">Central Library</a>`;
    }

    // Search official UE_PROGRAMS dynamically
    const keywords = q
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !["do", "you", "offer", "is", "are", "the", "in", "for", "about", "tell", "me", "what", "which", "programs", "degree", "degrees", "ue"].includes(w));

    if (keywords.length) {
      const matched = UE_PROGRAMS.filter((p) => {
        const hay = `${p.name} ${p.levelLabel} ${p.division}`.toLowerCase();
        return keywords.every((kw) => hay.includes(kw));
      });
      const fallback = matched.length
        ? matched
        : UE_PROGRAMS.filter((p) => {
            const hay = `${p.name} ${p.levelLabel} ${p.division}`.toLowerCase();
            return keywords.some((kw) => hay.includes(kw));
          });

      if (fallback.length) {
        const top = fallback.slice(0, 5).map((p) => `• <strong>${p.name}</strong> (${p.division})`).join("<br>");
        const extra = fallback.length > 5 ? `<br><em>+ ${fallback.length - 5} more matching programs.</em>` : "";
        return `Found <strong>${fallback.length}</strong> official UE program${fallback.length === 1 ? "" : "s"}:<br>${top}${extra}<br><a href="#programs">Browse in Program Finder &rarr;</a>`;
      }
    }

    if (/(hello|hi|salam|assalam|hey)/.test(q)) {
      return `Wa-Alaikum-Assalam! Ask me about any UE degree program (e.g. <em>BS Computer Science</em>, <em>BFA Graphic Design</em>, <em>B.Ed</em>), our 9 campuses, admissions, or scholarships.`;
    }

    return `I can help with UE's <strong>68+ degree programs</strong>, <strong>9 campuses</strong>, <strong>5 divisions</strong>, <strong>Spring 2027 admissions</strong>, <strong>scholarships</strong>, and <strong>UMS/LMS portals</strong>. Try asking about a specific program like <em>BS IT</em> or <em>BFA Painting</em>!`;
  }

  function appendChatMessage(html, type) {
    if (!chatMessages) return;
    if (chatEmpty) chatEmpty.classList.add("is-hidden");
    const msg = document.createElement("div");
    msg.className = `chat-msg ${type === "user" ? "chat-user" : "chat-bot"}`;
    if (type === "user") {
      msg.textContent = html;
    } else {
      msg.innerHTML = html;
    }
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  chatNew?.addEventListener("click", () => {
    if (!chatMessages) return;
    chatMessages.querySelectorAll(".chat-msg").forEach((m) => m.remove());
    if (chatEmpty) chatEmpty.classList.remove("is-hidden");
    chatInput?.focus();
  });

  function handleUserQuestion(text) {
    const clean = text.trim();
    if (!clean) return;
    appendChatMessage(clean, "user");
    const reply = getUEAnswer(clean);
    setTimeout(() => appendChatMessage(reply, "bot"), 220);
  }

  chatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!chatInput) return;
    const val = chatInput.value;
    chatInput.value = "";
    handleUserQuestion(val);
  });

  chatChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      handleUserQuestion(chip.dataset.q || chip.textContent || "");
    });
  });

  // Alumni Accordion: reliable hover/tap expansion on all 4 cards
  const alumniCards = document.querySelectorAll(".alumni-accordion .alumni-card");
  if (alumniCards.length) {
    const setExpandedAlumni = (target) => {
      alumniCards.forEach((c) => c.classList.toggle("is-expanded", c === target));
    };
    alumniCards.forEach((card) => {
      card.addEventListener("mouseenter", () => setExpandedAlumni(card));
      card.addEventListener("click", () => setExpandedAlumni(card));
    });
  }
});
