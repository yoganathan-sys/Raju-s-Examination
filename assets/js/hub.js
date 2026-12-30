/* Study2Success — Competitive Exams Hub Logic */
(function () {
  const exams = window.STUDY2SUCCESS_EXAMS || [];
  const quals = window.S2S_QUALIFICATIONS || [];
  const basePath = window.S2S_BASE_PATH || "..";

  let state = {
    lang: localStorage.getItem("s2s_lang") || "en",
    search: "",
    qual: "all",
    category: "all",
    notifCategory: "all"
  };

  function t(en, ta) {
    return state.lang === "ta" && ta ? ta : en;
  }

  function applyLangUI() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    document.querySelectorAll("[data-en]").forEach((el) => {
      el.textContent = t(el.dataset.en, el.dataset.ta);
    });
    document.querySelectorAll("[data-ph-en]").forEach((el) => {
      el.placeholder = t(el.dataset.phEn, el.dataset.phTa);
    });
    renderQualifications();
    renderExams();
    renderNotifications();
  }

  function renderQualifications() {
    const grid = document.getElementById("qualGrid");
    if (!grid) return;
    const allCard = `
      <button type="button" class="qual-card ${state.qual === "all" ? "active" : ""}" data-qual="all">
        <span class="qual-icon">✨</span>
        <strong>${t("All Qualifications", "அனைத்து தகுதிகளும்")}</strong>
        <span>${t("Show every exam pathway", "அனைத்து தேர்வுகளையும் காண்க")}</span>
      </button>`;
    const cards = quals.map((q) => `
      <button type="button" class="qual-card ${state.qual === q.id ? "active" : ""}" data-qual="${q.id}">
        <span class="qual-icon">${q.icon}</span>
        <strong>${t(q.label, q.labelTa)}</strong>
        <span>${q.desc}</span>
      </button>
    `).join("");
    grid.innerHTML = allCard + cards;
    grid.querySelectorAll(".qual-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.qual = btn.dataset.qual;
        renderQualifications();
        renderExams();
        document.getElementById("examDirectory")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function statusBadgeClass(status) {
    const s = (status || "").toLowerCase();
    if (s.includes("open")) return "badge-status-open";
    if (s.includes("closing")) return "badge-status-closing";
    if (s.includes("released")) return "badge-status-released";
    if (s.includes("scheduled")) return "badge-status-scheduled";
    return "badge-status-awaiting";
  }

  function getFilteredExams() {
    const q = state.search.trim().toLowerCase();
    return exams.filter((e) => {
      if (state.qual !== "all" && !e.qualifications.includes(state.qual)) return false;
      if (state.category !== "all" && e.category !== state.category) return false;
      if (!q) return true;
      const haystack = [
        e.examName,
        e.examNameTa,
        e.authority,
        e.category,
        e.subCategory,
        e.qualificationSummary,
        e.purpose,
        ...(e.posts || []).map((p) => p.title + " " + p.dept)
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderExams() {
    const grid = document.getElementById("examGrid");
    const countEl = document.getElementById("resultsCount");
    if (!grid) return;

    const list = getFilteredExams();
    if (countEl) {
      countEl.textContent = state.lang === "ta"
        ? `${list.length} தேர்வு வழிகாட்டிகள் கிடைத்துள்ளன`
        : `Showing ${list.length} of ${exams.length} exam guides`;
    }

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state"><h3>${t("No matching exams found", "பொருந்தும் தேர்வுகள் எதுவும் இல்லை")}</h3><p>${t("Try clearing your search or selecting 'All Qualifications'.", "தேடலை மாற்றி அல்லது 'அனைத்து தகுதிகளும்' என்பதைத் தேர்ந்தெடுக்கவும்.")}</p></div>`;
      return;
    }

    grid.innerHTML = list.map((e) => {
      const link = `${basePath}/${e.slug}/`;
      const isTN = e.category === "Tamil Nadu";
      return `
        <article class="exam-card">
          <div class="exam-card-top">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="badge ${isTN ? "badge-tn" : "badge-cat"}">${e.shortTag}</span>
              <span class="badge badge-cat">${e.category}</span>
            </div>
            <span class="badge ${statusBadgeClass(e.notificationStatus)}">${e.notificationStatus}</span>
          </div>
          <div>
            <h3><a href="${link}">${t(e.examName, e.examNameTa)}</a></h3>
            <div class="authority">${e.authority}</div>
          </div>
          <div class="exam-card-meta">
            <div><strong>${t("Eligibility:", "தகுதி:")}</strong><span>${t(e.qualificationSummary, e.qualificationSummaryTa)}</span></div>
            <div><strong>${t("Posts:", "பணிகள்:")}</strong><span>${(e.posts || []).map((p) => p.title).slice(0, 2).join(", ")}${e.posts.length > 2 ? "…" : ""}</span></div>
          </div>
          <div class="exam-card-footer">
            <span class="verified-tag">${t("Verified:", "சரிபார்ப்பு:")} ${e.lastVerified}</span>
            <a href="${link}" class="btn btn-primary btn-sm">${t("View Full Guide →", "முழு வழிகாட்டி →")}</a>
          </div>
        </article>`;
    }).join("");
  }

  function renderNotifications() {
    const tbody = document.getElementById("notifTableBody");
    if (!tbody) return;
    const list = exams.filter((e) => state.notifCategory === "all" || e.category === state.notifCategory);
    tbody.innerHTML = list.map((e) => {
      const officialUrl = (e.officialLinks && e.officialLinks[0] && e.officialLinks[0].url) || "#";
      return `
        <tr>
          <td><strong><a href="${basePath}/${e.slug}/">${t(e.examName, e.examNameTa)}</a></strong><br><small style="color:var(--text-muted)">${e.authority}</small></td>
          <td>${e.category}</td>
          <td>${e.vacancies}</td>
          <td>${e.examDate}</td>
          <td><span class="badge ${statusBadgeClass(e.notificationStatus)}">${e.notificationStatus}</span></td>
          <td><a href="${officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${t("Official Portal ↗", "அதிகாரப்பூர்வ தளம் ↗")}</a></td>
        </tr>`;
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Language toggle
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem("s2s_lang", state.lang);
        applyLangUI();
      });
    });

    // Search input
    const searchInput = document.getElementById("examSearchInput");
    const searchBtn = document.getElementById("examSearchBtn");
    if (searchInput) {
      searchInput.addEventListener("input", (ev) => {
        state.search = ev.target.value;
        renderExams();
      });
    }
    if (searchBtn) {
      searchBtn.addEventListener("click", () => {
        state.search = searchInput ? searchInput.value : "";
        renderExams();
        document.getElementById("examDirectory")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    // Category filter chips
    document.querySelectorAll("#categoryFilters .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#categoryFilters .filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.category = chip.dataset.category;
        renderExams();
      });
    });

    // Notification filter chips
    document.querySelectorAll("#notifFilters .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#notifFilters .filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.notifCategory = chip.dataset.category;
        renderNotifications();
      });
    });

    // Category cards jump
    document.querySelectorAll(".cat-card[data-jump-cat]").forEach((card) => {
      card.addEventListener("click", () => {
        const cat = card.dataset.jumpCat;
        state.category = cat;
        document.querySelectorAll("#categoryFilters .filter-chip").forEach((c) => {
          c.classList.toggle("active", c.dataset.category === cat);
        });
        renderExams();
        document.getElementById("examDirectory")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Mobile menu
    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    }

    // Populate stat count
    const statExams = document.getElementById("statExamCount");
    if (statExams) statExams.textContent = `${exams.length}+`;

    applyLangUI();
  });
})();
