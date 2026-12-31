/* Study2Success — Competitive Exams Hub Logic (with Indexed Fuzzy Search) */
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

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[-_/.,():;!?]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function compact(str) {
    return normalize(str).replace(/\s+/g, "");
  }

  // Qualification & common-search alias map so natural queries work accurately
  const QUAL_ALIASES = {
    "10th": ["10th", "10th pass", "sslc", "class 10", "matric", "matriculation", "tenth"],
    "12th": ["12th", "12th pass", "hsc", "class 12", "10+2", "10 2", "plus two", "twelfth", "intermediate"],
    "iti": ["iti", "ncvt", "scvt", "trade"],
    "diploma": ["diploma", "polytechnic"],
    "degree": ["degree", "graduate", "graduation", "bachelor", "ug", "any degree"],
    "subject-ug": ["subject degree", "engineering", "b e", "b tech", "b sc", "nursing", "science degree"],
    "pg": ["pg", "postgraduate", "post graduate", "master", "m sc", "m a", "m com", "m ed"],
    "professional": ["professional", "b ed", "d el ed", "gnm", "b sc nursing", "b e", "b tech"]
  };

  const CATEGORY_ALIASES = {
    "Tamil Nadu": ["tamil nadu", "tn", "state govt", "tn govt"],
    "Central Government": ["central", "central govt", "all india", "india"],
    "Railway": ["railway", "railways", "rrb", "train", "loco"],
    "Banking": ["banking", "bank", "banks", "ibps", "sbi", "rbi", "po", "clerk"],
    "Defence": ["defence", "defense", "army", "navy", "air force", "agniveer", "nda", "cds"],
    "Teaching": ["teaching", "teacher", "tet", "ctet", "tntet", "school", "pg assistant"],
    "Insurance & Finance": ["insurance", "finance", "nabard", "lic", "sebi"]
  };

  const SUGGESTION_TERMS = [
    "TNPSC", "Group 1", "Group 2", "Group 2A", "Group 4", "CTS",
    "TRB", "TNTET", "PG Assistant", "Teacher",
    "TNUSRB", "Police SI", "Sub-Inspector", "Police Constable",
    "MRB", "Staff Nurse", "Nurse",
    "UPSC", "IAS", "IPS", "NDA",
    "SSC", "SSC CGL", "SSC CHSL", "SSC MTS",
    "Railway", "RRB NTPC", "RRB ALP", "RRB Group D",
    "Banking", "IBPS PO", "SBI PO", "RBI Grade B",
    "Defence", "Army Agniveer", "CTET", "NABARD",
    "10th Pass", "12th Pass", "ITI", "Diploma", "Degree"
  ];

  // Fast Levenshtein distance for basic typo tolerance (e.g., TNPSCE -> TNPSC)
  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 99;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  // Build search index once on page load
  const searchIndex = exams.map((e) => {
    const qualAliasList = [];
    (e.qualifications || []).forEach((q) => {
      if (QUAL_ALIASES[q]) qualAliasList.push(...QUAL_ALIASES[q]);
    });
    const catAliasList = CATEGORY_ALIASES[e.category] || [];
    const postText = (e.posts || []).map((p) => `${p.title} ${p.dept} ${p.note || ""}`).join(" ");
    const syllabusText = (e.syllabus || []).map((s) => `${s.title} ${(s.topics || []).join(" ")}`).join(" ");
    const titleNorm = normalize(`${e.examName} ${e.examNameTa || ""} ${e.shortTag || ""} ${e.slug || ""}`);
    const authNorm = normalize(`${e.authority} ${e.subCategory || ""} ${e.category} ${catAliasList.join(" ")}`);
    const postNorm = normalize(postText);
    const qualNorm = normalize(`${e.qualificationSummary} ${e.qualificationSummaryTa || ""} ${qualAliasList.join(" ")}`);
    const extraNorm = normalize(`${e.purpose || ""} ${e.purposeTa || ""} ${syllabusText}`);

    // Extra role-specific synonyms for high-precision matching
    const synonyms = [];
    if (e.slug === "tnusrb-si") synonyms.push("police si", "sub inspector", "si police", "tn police si");
    if (e.slug === "tnusrb-constable") synonyms.push("police constable", "pc", "fireman", "jail warder");
    if (e.slug === "trb-tntet" || e.slug === "trb-pg-assistant" || e.slug === "ctet") synonyms.push("teacher", "teaching", "tet");
    if (e.slug === "rrb-ntpc") synonyms.push("railway ntpc", "ntpc", "station master");
    if (e.slug === "rrb-group-d") synonyms.push("group d", "railway group d", "level 1");
    if (e.slug === "rrb-alp") synonyms.push("alp", "loco pilot", "railway alp");
    if (e.slug === "mrb-nurse") synonyms.push("nurse", "staff nurse", "medical", "pharmacist");
    if (e.slug === "tnpsc-group-4") synonyms.push("group4", "vao", "junior assistant", "typist");
    if (e.slug === "tnpsc-group-2" || e.slug === "tnpsc-group-2a") synonyms.push("group2", "group 2");
    if (e.slug === "tnpsc-group-1") synonyms.push("group1", "deputy collector", "dsp");
    if (e.slug === "upsc-civil-services") synonyms.push("ias", "ips", "ifs", "civil services", "upsc cse");
    if (e.slug === "ssc-cgl") synonyms.push("cgl", "ssc cgl", "income tax inspector", "gst inspector");
    if (e.slug === "ssc-chsl") synonyms.push("chsl", "ssc chsl", "ldc", "deo");
    if (e.slug === "ssc-mts") synonyms.push("mts", "ssc mts", "havaldar");
    if (e.slug === "ibps-po" || e.slug === "sbi-po" || e.slug === "rbi-grade-b") synonyms.push("bank", "banking", "bank po");

    const synNorm = normalize(synonyms.join(" "));
    const fullNorm = `${titleNorm} ${synNorm} ${authNorm} ${postNorm} ${qualNorm} ${extraNorm}`;
    const fullCompact = compact(fullNorm);
    const words = Array.from(new Set(titleNorm.split(" ").concat(authNorm.split(" ")).concat(synNorm.split(" ")))).filter((w) => w.length >= 3);

    return {
      exam: e,
      titleNorm,
      titleCompact: compact(titleNorm),
      synNorm,
      authNorm,
      postNorm,
      qualNorm,
      extraNorm,
      fullNorm,
      fullCompact,
      words
    };
  });

  function findClosestSuggestion(rawQuery) {
    const q = normalize(rawQuery);
    if (!q || q.length < 3) return null;
    let best = null;
    let bestDist = 3;
    for (const term of SUGGESTION_TERMS) {
      const tn = normalize(term);
      const d = levenshtein(q, tn);
      if (d > 0 && d < bestDist) {
        bestDist = d;
        best = term;
      }
    }
    return best;
  }

  function searchAndRank(rawQuery) {
    const qNorm = normalize(rawQuery);
    const qComp = compact(rawQuery);
    if (!qNorm) return { results: exams, fuzzySuggestion: null };

    const tokens = qNorm.split(" ").filter(Boolean);
    const scored = [];

    for (const item of searchIndex) {
      let score = 0;

      // Exact/phrase boosts
      if (item.titleNorm.includes(qNorm) || item.titleCompact.includes(qComp)) score += 100;
      if (item.synNorm.includes(qNorm)) score += 85;
      if (item.postNorm.includes(qNorm)) score += 70;
      if (item.authNorm.includes(qNorm)) score += 60;
      if (item.qualNorm.includes(qNorm)) score += 50;
      if (item.fullCompact.includes(qComp)) score += 45;

      // Token-by-token check (all tokens must match somewhere for multi-word queries)
      if (score === 0 && tokens.length > 0) {
        const allMatch = tokens.every((tk) => item.fullNorm.includes(tk) || item.fullCompact.includes(tk));
        if (allMatch) {
          score += 35 + tokens.filter((tk) => item.titleNorm.includes(tk) || item.synNorm.includes(tk)).length * 15;
        }
      }

      if (score > 0) {
        scored.push({ exam: item.exam, score });
      }
    }

    if (scored.length > 0) {
      scored.sort((a, b) => b.score - a.score);
      return { results: scored.map((s) => s.exam), fuzzySuggestion: null };
    }

    // Typo tolerance fallback (e.g., TNPSCE -> TNPSC)
    const suggestion = findClosestSuggestion(rawQuery);
    if (suggestion) {
      const retry = searchAndRank(suggestion);
      return { results: retry.results, fuzzySuggestion: suggestion };
    }

    return { results: [], fuzzySuggestion: null };
  }

  function statusBadgeClass(status) {
    const s = (status || "").toLowerCase();
    if (s.includes("open")) return "badge-status-open";
    if (s.includes("closing")) return "badge-status-closing";
    if (s.includes("released")) return "badge-status-released";
    if (s.includes("scheduled")) return "badge-status-scheduled";
    return "badge-status-awaiting";
  }

  function buildExamCardHTML(e) {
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
          <a href="${link}" class="btn btn-primary btn-sm">${t("View Exam Guide →", "முழு வழிகாட்டி →")}</a>
        </div>
      </article>`;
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
    renderSearchAndDirectory();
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
        renderSearchAndDirectory();
        document.getElementById("examDirectory")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderSearchAndDirectory() {
    const clearBtn = document.getElementById("examSearchClear");
    if (clearBtn) clearBtn.hidden = !state.search.trim();

    const { results: searchMatches, fuzzySuggestion } = searchAndRank(state.search);
    const hasSearch = state.search.trim().length > 0;

    // 1. Live Search Results Banner directly below hero
    const srSection = document.getElementById("searchResultsSection");
    const srGrid = document.getElementById("searchResultsGrid");
    const srHeading = document.getElementById("searchResultsHeading");
    const srNote = document.getElementById("searchSuggestionNote");

    if (srSection && srGrid && srHeading) {
      if (hasSearch) {
        srSection.hidden = false;
        srHeading.textContent = state.lang === "ta"
          ? `"${state.search.trim()}" — ${searchMatches.length} தேர்வுகள் கிடைத்துள்ளன`
          : `${searchMatches.length} ${searchMatches.length === 1 ? "result" : "results"} for "${state.search.trim()}"`;

        if (srNote) {
          if (fuzzySuggestion) {
            srNote.hidden = false;
            srNote.textContent = state.lang === "ta"
              ? `சரியான பொருத்தம் இல்லை; "${fuzzySuggestion}" தொடர்பான தேர்வுகள் காட்டப்படுகின்றன.`
              : `No exact match found. Showing closest matches for "${fuzzySuggestion}".`;
          } else {
            srNote.hidden = true;
          }
        }

        srGrid.innerHTML = searchMatches.length > 0
          ? searchMatches.map(buildExamCardHTML).join("")
          : `<div class="empty-state"><h3>${t("No matching exams found", "பொருந்தும் தேர்வுகள் எதுவும் இல்லை")}</h3><p>${t("Try searching TNPSC, Group 4, SSC CGL, Railway NTPC, Police SI, 10th Pass, or Banking.", "TNPSC, Group 4, SSC CGL, Railway NTPC, Police SI அல்லது Banking எனத் தேடவும்.")}</p><button type="button" class="btn btn-primary btn-sm" style="margin-top:12px;" id="emptyResetBtn">${t("Reset Search", "தேடலை மீட்டமை")}</button></div>`;

        document.getElementById("emptyResetBtn")?.addEventListener("click", resetSearch);
      } else {
        srSection.hidden = true;
      }
    }

    // 2. Main Directory Grid (filtered by search + qualification + category)
    const dirGrid = document.getElementById("examGrid");
    const countEl = document.getElementById("resultsCount");
    if (!dirGrid) return;

    const filtered = searchMatches.filter((e) => {
      if (state.qual !== "all" && !e.qualifications.includes(state.qual)) return false;
      if (state.category !== "all" && e.category !== state.category) return false;
      return true;
    });

    if (countEl) {
      countEl.textContent = state.lang === "ta"
        ? `${filtered.length} தேர்வு வழிகாட்டிகள் கிடைத்துள்ளன`
        : `Showing ${filtered.length} of ${exams.length} exam guides`;
    }

    dirGrid.innerHTML = filtered.length > 0
      ? filtered.map(buildExamCardHTML).join("")
      : `<div class="empty-state"><h3>${t("No matching exams found", "பொருந்தும் தேர்வுகள் எதுவும் இல்லை")}</h3><p>${t("Try clearing your filters or searching another term.", "வடிகட்டியை நீக்கி மீண்டும் முயற்சிக்கவும்.")}</p></div>`;
  }

  function resetSearch() {
    state.search = "";
    const input = document.getElementById("examSearchInput");
    if (input) {
      input.value = "";
      input.focus();
    }
    renderSearchAndDirectory();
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

  function executeSearchAndScroll() {
    const searchInput = document.getElementById("examSearchInput");
    state.search = searchInput ? searchInput.value : "";
    renderSearchAndDirectory();
    const target = state.search.trim()
      ? document.getElementById("searchResultsSection")
      : document.getElementById("examDirectory");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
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

    // Search input (live typing + Enter key)
    const searchInput = document.getElementById("examSearchInput");
    const searchBtn = document.getElementById("examSearchBtn");
    const clearBtn = document.getElementById("examSearchClear");
    const resetBtn = document.getElementById("resetSearchBtn");

    if (searchInput) {
      searchInput.addEventListener("input", (ev) => {
        state.search = ev.target.value;
        renderSearchAndDirectory();
      });
      searchInput.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          executeSearchAndScroll();
        }
      });
    }

    if (searchBtn) {
      searchBtn.addEventListener("click", executeSearchAndScroll);
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", resetSearch);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", resetSearch);
    }

    // Suggested search chips
    document.querySelectorAll(".suggest-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const term = chip.dataset.suggest || chip.textContent;
        if (searchInput) searchInput.value = term;
        state.search = term;
        renderSearchAndDirectory();
        document.getElementById("searchResultsSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Category filter chips
    document.querySelectorAll("#categoryFilters .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#categoryFilters .filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.category = chip.dataset.category;
        renderSearchAndDirectory();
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
        renderSearchAndDirectory();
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
