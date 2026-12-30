/* Study2Success — Individual Exam Guide Renderer (Sections A–M) */
(function () {
  const exams = window.STUDY2SUCCESS_EXAMS || [];
  const examId = window.S2S_EXAM_ID;
  const basePath = window.S2S_BASE_PATH || "..";
  const exam = exams.find((e) => e.examId === examId || e.slug === examId) || exams[0];

  let lang = localStorage.getItem("s2s_lang") || "en";
  let mockIdx = 0;
  let mockSelected = null;
  let mockScore = 0;
  let mockSeconds = 120;
  let mockTimer = null;

  function t(en, ta) {
    return lang === "ta" && ta ? ta : en;
  }

  function render() {
    if (!exam) return;
    document.title = `${exam.examName} — Study2Success Exam Guide`;

    const hero = document.getElementById("guideHero");
    if (hero) {
      hero.innerHTML = `
        <div class="container">
          <div class="breadcrumb">
            <a href="${basePath}/competitive-exams/">${t("Competitive Exams Hub", "போட்டித் தேர்வுகள் மையம்")}</a>
            <span>›</span>
            <span>${exam.category}</span>
            <span>›</span>
            <span>${exam.shortTag}</span>
          </div>
          <h1>${t(exam.examName, exam.examNameTa)}</h1>
          <p>${t(exam.purpose, exam.purposeTa)}</p>
          <div class="guide-meta-strip">
            <span class="guide-pill">🏛️ ${exam.authority}</span>
            <span class="guide-pill">📌 ${exam.notificationStatus}</span>
            <span class="guide-pill">✅ ${t("Last verified on:", "கடைசி சரிபார்ப்பு:")} ${exam.lastVerified}</span>
          </div>
        </div>`;
    }

    const body = document.getElementById("guideBody");
    if (!body) return;

    const officialBtns = (exam.officialLinks || []).map((l) =>
      `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${l.label} ↗</a>`
    ).join(" ");

    body.innerHTML = `
      <!-- SECTION A -->
      <section id="sec-overview" class="guide-card">
        <h2><span class="sec-tag">A</span> ${t("Exam Overview", "தேர்வு கண்ணோட்டம்")}</h2>
        <div class="info-grid">
          <div class="info-box"><label>${t("Full Examination Name", "முழுத் தேர்வு பெயர்")}</label><div>${exam.examName}</div></div>
          <div class="info-box"><label>${t("Conducting Authority", "நடத்தும் வாரியம்")}</label><div>${exam.authority}</div></div>
          <div class="info-box"><label>${t("Current Status", "தற்போதைய நிலை")}</label><div>${exam.notificationStatus}</div></div>
          <div class="info-box"><label>${t("Last Verified Date", "கடைசி சரிபார்ப்பு")}</label><div>${exam.lastVerified}</div></div>
        </div>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">${officialBtns}</div>
      </section>

      <!-- SECTION B -->
      <section id="sec-posts" class="guide-card">
        <h2><span class="sec-tag">B</span> ${t("Job Posts & Departments", "பணியிடங்கள் மற்றும் துறைகள்")}</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${t("Post Name", "பதவி")}</th><th>${t("Department / Stream", "துறை")}</th><th>${t("Key Note", "குறிப்பு")}</th></tr></thead>
            <tbody>
              ${(exam.posts || []).map((p) => `<tr><td><strong>${p.title}</strong></td><td>${p.dept}</td><td>${p.note}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- SECTION C -->
      <section id="sec-eligibility" class="guide-card">
        <h2><span class="sec-tag">C</span> ${t("Eligibility Criteria", "தகுதி விதிகள்")}</h2>
        <ul class="bullet-list">
          <li><strong>${t("Educational Qualification:", "கல்வித் தகுதி:")}</strong> ${t(exam.qualificationSummary, exam.qualificationSummaryTa)}</li>
          <li><strong>${t("Age Limits & Relaxations:", "வயது வரம்பு:")}</strong> ${exam.ageRules}</li>
        </ul>
        <div class="callout callout-warn">
          ${t("Always verify post-specific educational requirements, subject prerequisites, physical standards, and exact cut-off dates in the latest official notification before applying.", "விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அறிவிக்கையில் உள்ள கல்வித் தகுதி, வயது வரம்பு மற்றும் உடல் தகுதி விதிகளை கட்டாயம் சரிபார்க்கவும்.")}
        </div>
      </section>

      <!-- SECTION D -->
      <section id="sec-pattern" class="guide-card">
        <h2><span class="sec-tag">D</span> ${t("Exam Pattern", "தேர்வு முறை")}</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${t("Stage / Paper", "நிலை / தாள்")}</th>
                <th>${t("Questions", "கேள்விகள்")}</th>
                <th>${t("Marks", "மதிப்பெண்")}</th>
                <th>${t("Duration", "நேரம்")}</th>
                <th>${t("Language", "மொழி")}</th>
                <th>${t("Negative", "எதிர்மறை")}</th>
              </tr>
            </thead>
            <tbody>
              ${(exam.examPattern || []).map((r) => `
                <tr>
                  <td><strong>${r.stage}</strong></td>
                  <td>${r.questions}</td>
                  <td>${r.marks}</td>
                  <td>${r.duration}</td>
                  <td>${r.language}</td>
                  <td>${r.negative}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="callout">${exam.patternNote || ""}</div>
      </section>

      <!-- SECTION E -->
      <section id="sec-syllabus" class="guide-card">
        <h2><span class="sec-tag">E</span> ${t("Detailed Syllabus", "விரிவான பாடத்திட்டம்")}</h2>
        <div class="accordion">
          ${(exam.syllabus || []).map((s, i) => `
            <div class="acc-item ${i === 0 ? "open" : ""}">
              <button type="button" class="acc-trigger"><span>${s.title}</span><span class="acc-arrow">▾</span></button>
              <div class="acc-panel"><ul class="bullet-list">${(s.topics || []).map((tp) => `<li>${tp}</li>`).join("")}</ul></div>
            </div>`).join("")}
        </div>
      </section>

      <!-- SECTION F -->
      <section id="sec-selection" class="guide-card">
        <h2><span class="sec-tag">F</span> ${t("Selection Process", "தேர்வு செயல்முறை")}</h2>
        <ol class="bullet-list">
          ${(exam.selectionProcess || []).map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </section>

      <!-- SECTION G -->
      <section id="sec-salary" class="guide-card">
        <h2><span class="sec-tag">G</span> ${t("Salary & Benefits", "சம்பளம் மற்றும் சலுகைகள்")}</h2>
        <div class="info-grid">
          <div class="info-box"><label>${t("Pay Level / Structure", "ஊதிய நிலை")}</label><div>${exam.salary.level}</div></div>
          <div class="info-box"><label>${t("Important Note", "முக்கிய குறிப்பு")}</label><div>${exam.salary.note}</div></div>
        </div>
      </section>

      <!-- SECTION H -->
      <section id="sec-notification" class="guide-card">
        <h2><span class="sec-tag">H</span> ${t("Notification & Application", "அறிவிக்கை & விண்ணப்பம்")}</h2>
        <div class="info-grid">
          <div class="info-box"><label>${t("Current Status", "நிலை")}</label><div>${exam.notificationStatus}</div></div>
          <div class="info-box"><label>${t("Vacancies", "காலியிடங்கள்")}</label><div>${exam.vacancies}</div></div>
          <div class="info-box"><label>${t("Exam Schedule", "தேர்வு தேதி")}</label><div>${exam.examDate}</div></div>
          <div class="info-box"><label>${t("Official Application", "விண்ணப்பத் தளம்")}</label><div>${officialBtns}</div></div>
        </div>
      </section>

      <!-- SECTION I -->
      <section id="sec-papers" class="guide-card">
        <h2><span class="sec-tag">I</span> ${t("Previous Question Papers", "முந்தைய ஆண்டு வினாத்தாள்கள்")}</h2>
        <ul class="bullet-list">
          ${(exam.previousPapers || []).map((p) => `<li><strong><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.year} ↗</a></strong> — ${p.note}</li>`).join("")}
        </ul>
      </section>

      <!-- SECTION J -->
      <section id="sec-materials" class="guide-card">
        <h2><span class="sec-tag">J</span> ${t("Recommended Study Materials", "பரிந்துரைக்கப்பட்ட பாடப்புத்தகங்கள்")}</h2>
        <ul class="bullet-list">
          ${(exam.studyMaterials || []).map((m) => `<li>${m}</li>`).join("")}
        </ul>
      </section>

      <!-- SECTION K -->
      <section id="sec-mock" class="guide-card">
        <h2><span class="sec-tag">K</span> ${t("Interactive Practice Mock Test", "மாதிரித் தேர்வு பயிற்சி")}</h2>
        <div id="mockBox" class="mock-box"></div>
      </section>

      <!-- SECTION L -->
      <section id="sec-plan" class="guide-card">
        <h2><span class="sec-tag">L</span> ${t("30 / 60 / 90-Day Preparation Plan", "30 / 60 / 90 நாள் தயாரிப்புத் திட்டம்")}</h2>
        <div class="info-grid">
          <div class="info-box"><label>${t("30-Day Sprint", "30 நாள் திட்டம்")}</label><div>${exam.prepPlan.d30}</div></div>
          <div class="info-box"><label>${t("60-Day Foundation", "60 நாள் திட்டம்")}</label><div>${exam.prepPlan.d60}</div></div>
          <div class="info-box" style="grid-column:1 / -1;"><label>${t("90-Day Mastery", "90 நாள் முழுத் திட்டம்")}</label><div>${exam.prepPlan.d90}</div></div>
        </div>
      </section>

      <!-- SECTION M -->
      <section id="sec-faq" class="guide-card">
        <h2><span class="sec-tag">M</span> ${t("Frequently Asked Questions (FAQ)", "அடிக்கடி கேட்கப்படும் கேள்விகள்")}</h2>
        <div class="accordion">
          ${(exam.faqs || []).map((f, i) => `
            <div class="acc-item ${i === 0 ? "open" : ""}">
              <button type="button" class="acc-trigger"><span>${t(f.q, f.qTa)}</span><span class="acc-arrow">▾</span></button>
              <div class="acc-panel">${t(f.a, f.aTa)}</div>
            </div>`).join("")}
        </div>
      </section>
    `;

    // Bind accordions
    body.querySelectorAll(".acc-trigger").forEach((tr) => {
      tr.addEventListener("click", () => {
        tr.parentElement.classList.toggle("open");
      });
    });

    renderMock();
  }

  function renderMock() {
    const box = document.getElementById("mockBox");
    if (!box) return;
    const qs = exam.mockQuestions || [];
    if (qs.length === 0) {
      box.innerHTML = `<p>${t("Practice questions for this exam are being updated.", "மாதிரி வினாக்கள் விரைவில் சேர்க்கப்படும்.")}</p>`;
      return;
    }

    if (mockIdx >= qs.length) {
      clearInterval(mockTimer);
      box.innerHTML = `
        <div style="text-align:center;padding:12px;">
          <h3>${t("Practice Completed!", "பயிற்சி முடிந்தது!")}</h3>
          <p style="font-size:1.2rem;font-weight:800;color:var(--primary);margin:8px 0;">Score: ${mockScore} / ${qs.length}</p>
          <button type="button" class="btn btn-primary btn-sm" id="mockRestart">${t("Restart Practice", "மீண்டும் தொடங்கு")}</button>
        </div>`;
      document.getElementById("mockRestart")?.addEventListener("click", () => {
        mockIdx = 0; mockSelected = null; mockScore = 0; mockSeconds = 120;
        renderMock();
      });
      return;
    }

    const item = qs[mockIdx];
    const mins = String(Math.floor(mockSeconds / 60)).padStart(2, "0");
    const secs = String(mockSeconds % 60).padStart(2, "0");

    box.innerHTML = `
      <div class="mock-header">
        <strong>${t("Question", "கேள்வி")} ${mockIdx + 1} / ${qs.length}</strong>
        <span class="mock-timer" id="mockTimerDisplay">⏱ ${mins}:${secs}</span>
      </div>
      <div class="mock-question">${item.q}</div>
      <div class="mock-options">
        ${item.options.map((opt, idx) => {
          let cls = "mock-option";
          if (mockSelected !== null) {
            if (idx === item.answer) cls += " correct";
            else if (idx === mockSelected) cls += " wrong";
          }
          return `<button type="button" class="${cls}" data-opt="${idx}" ${mockSelected !== null ? "disabled" : ""}>${opt}</button>`;
        }).join("")}
      </div>
      ${mockSelected !== null ? `<div class="mock-explanation"><strong>${t("Explanation:", "விளக்கம்:")}</strong> ${item.explanation}</div>` : ""}
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        ${mockSelected !== null ? `<button type="button" class="btn btn-primary btn-sm" id="mockNext">${t("Next Question →", "அடுத்த கேள்வி →")}</button>` : ""}
      </div>
    `;

    box.querySelectorAll(".mock-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        mockSelected = Number(btn.dataset.opt);
        if (mockSelected === item.answer) mockScore++;
        renderMock();
      });
    });

    document.getElementById("mockNext")?.addEventListener("click", () => {
      mockIdx++; mockSelected = null;
      renderMock();
    });

    if (!mockTimer) {
      mockTimer = setInterval(() => {
        if (mockSeconds > 0) {
          mockSeconds--;
          const el = document.getElementById("mockTimerDisplay");
          if (el) {
            const m = String(Math.floor(mockSeconds / 60)).padStart(2, "0");
            const s = String(mockSeconds % 60).padStart(2, "0");
            el.textContent = `⏱ ${m}:${s}`;
          }
        }
      }, 1000);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        lang = btn.dataset.lang;
        localStorage.setItem("s2s_lang", lang);
        document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
        render();
      });
    });
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    render();
  });
})();
