/* =====================================================================
   Study2Success — Structured Government Exams Database
   All entries reference official recruitment authorities.
   Where live cycle notifications are not yet verified from the current
   official PDF, status is marked "Awaiting Official Notification".
   Last verified: 2026-12-31
   ===================================================================== */

window.STUDY2SUCCESS_EXAMS = [
  // ===================== PHASE 1: TNPSC =====================
  {
    examId: "tnpsc-group-4",
    slug: "tnpsc-group-4",
    examName: "TNPSC Group 4 (CCSE-IV)",
    examNameTa: "TNPSC குரூப் 4 (CCSE-IV)",
    shortTag: "TNPSC",
    authority: "Tamil Nadu Public Service Commission (TNPSC)",
    category: "Tamil Nadu",
    subCategory: "TNPSC",
    qualifications: ["10th", "12th", "iti", "diploma", "degree"],
    qualificationSummary: "SSLC (Class 10) minimum for most posts; typing/shorthand or degree/diploma required for specific posts (e.g., Typist, Steno-Typist).",
    qualificationSummaryTa: "பெரும்பாலான பணியிடங்களுக்கு SSLC (10ஆம் வகுப்பு) குறைந்தபட்சம்; தட்டச்சர், சுருக்கெழுத்தர் போன்ற குறிப்பிட்ட பணிகளுக்கு கூடுதல் தகுதிகள் தேவை.",
    ageRules: "Post-wise age limits apply (generally 18/21 to 32 for general category, with statutory relaxations for SC/ST/MBC/BC/BCM/DW/PwBD). Always verify the latest official notification.",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per TNPSC Annual Planner",
    lastVerified: "2026-12-31",
    purpose: "Direct recruitment to Combined Civil Services Examination-IV posts including Village Administrative Officer (VAO), Junior Assistant, Bill Collector, Field Assistant, Typist, and Steno-Typist across Tamil Nadu Government Departments.",
    purposeTa: "தமிழ்நாடு அரசுத் துறைகளில் கிராம நிர்வாக அலுவலர் (VAO), இளநிலை உதவியாளர், தட்டச்சர், சுருக்கெழுத்தர் உள்ளிட்ட பணியிடங்களுக்கான நேரடி ஆட்சேர்ப்பு தேர்வு.",
    posts: [
      { title: "Village Administrative Officer (VAO)", dept: "Revenue Administration", note: "SSLC + Tamil knowledge; separate age limit applies." },
      { title: "Junior Assistant (Non-Security & Security)", dept: "Various TN Govt Departments", note: "SSLC minimum; basic computer knowledge preferred." },
      { title: "Bill Collector, Grade-I", dept: "Revenue / Municipal", note: "SSLC minimum." },
      { title: "Typist & Steno-Typist Grade-III", dept: "Various TN Govt Departments", note: "SSLC + Government Technical Exam in Typewriting / Shorthand." },
      { title: "Forest Guard / Forest Watcher", dept: "TN Forest Department", note: "SSLC/HSC + physical standards as notified." }
    ],
    examPattern: [
      { stage: "Part A — Tamil Eligibility-cum-Scoring Test", questions: "100", marks: "150", duration: "3 Hours (Combined)", language: "Tamil", negative: "No" },
      { stage: "Part B — General Studies (75 Qs) + Aptitude & Mental Ability (25 Qs)", questions: "100", marks: "150", duration: "3 Hours (Combined)", language: "English & Tamil", negative: "No" }
    ],
    patternNote: "Total 200 objective questions for 300 marks in a single 3-hour session (SSLC standard). Minimum qualifying score rules apply as per the official TNPSC notification (including Tamil Eligibility-cum-Scoring Test criteria).",
    syllabus: [
      {
        title: "Part A: General Tamil (பொதுத் தமிழ் — SSLC Standard)",
        topics: ["இலக்கணம் (Grammar: பிரித்தெழுதுக, பொருந்தாச் சொல், சந்திப்பிழை, எதிர்ச்சொல், ஓரெழுத்து ஒருமொழி)", "இலக்கியம் (Literature: திருக்குறள், அறநூல்கள், சங்க இலக்கியம், காப்பியங்கள், சிற்றிலக்கியங்கள்)", "தமிழ் அறிஞர்களும் தமிழ்த் தொண்டும் (Tamil Scholars & Contributions to Tamil)"]
      },
      {
        title: "Part B: General Studies (Unit I – VIII)",
        topics: ["General Science (Physics, Chemistry, Biology — SSLC level)", "Current Events (State, National & International)", "Geography of India & Tamil Nadu", "History & Culture of India and Tamil Nadu (Unit 8: TN Heritage & Freedom Movement)", "Indian Polity & Constitution", "Indian Economy & Development Administration in Tamil Nadu (Unit 9)"]
      },
      {
        title: "Part B: Aptitude & Mental Ability (SSLC Standard)",
        topics: ["Simplification, Percentage, HCF & LCM", "Ratio & Proportion, Simple & Compound Interest", "Area & Volume, Time & Work", "Logical Reasoning, Puzzles, Dice, Number Series"]
      }
    ],
    selectionProcess: [
      "Single-stage Written Examination (OMR-based Objective Type)",
      "Onscreen Certificate Verification (based on rank & communal reservation)",
      "Physical Certificate Verification & Counselling",
      "Final Post Allotment & Appointment Order"
    ],
    salary: {
      level: "Pay Level 8 / 10 (Post-wise, TN Revised Pay Rules)",
      note: "Exact basic pay, DA, HRA, and allowances depend on the specific post allotted and place of posting under current Tamil Nadu Government service rules."
    },
    previousPapers: [
      { year: "Official TNPSC Question Papers Archive", url: "https://www.tnpsc.gov.in/english/previous_questions.html", note: "Download official CCSE-IV papers and tentative/final answer keys." }
    ],
    studyMaterials: [
      "TN Samacheer Kalvi Textbooks (Classes 6 to 10 — Tamil, Science, Social Science, Maths)",
      "Official TNPSC Group 4 Syllabus PDF (Latest Notification)",
      "Thirukkural & Tamil Nadu Unit 8/9 focused revision notes",
      "Previous 5 years official Group 4 question paper analysis"
    ],
    prepPlan: {
      d30: "Revise Samacheer 6–10 Tamil grammar & literature, complete core Aptitude topics, and solve 5 previous-year papers under timed conditions.",
      d60: "Finish all General Studies Samacheer books (6–10), cover 6 months of Tamil Nadu current affairs, and take weekly full-length 200-question mock tests.",
      d90: "Complete two full cycles of General Tamil + GS + Aptitude, maintain an error notebook for weak topics, and revise Unit 8 & 9 facts daily."
    },
    mockQuestions: [
      {
        q: "In TNPSC Group 4 (CCSE-IV), how many total questions are asked in the combined 3-hour written exam?",
        options: ["150 questions", "200 questions", "250 questions", "300 questions"],
        answer: 1,
        explanation: "The exam consists of 200 objective questions (100 in Part A Tamil Eligibility-cum-Scoring Test + 100 in Part B GS & Aptitude) for 300 marks."
      },
      {
        q: "Which of the following is mandatory for the post of Typist in TNPSC Group 4?",
        options: ["Postgraduate Degree", "Government Technical Examination in Typewriting", "Physical Endurance Test", "Engineering Diploma"],
        answer: 1,
        explanation: "Along with SSLC, candidates applying for Typist posts must possess the prescribed Government Technical Examination qualification in Typewriting."
      }
    ],
    officialLinks: [
      { label: "TNPSC Official Website", url: "https://www.tnpsc.gov.in/" },
      { label: "TNPSC Notifications Portal", url: "https://www.tnpsc.gov.in/English/Notification1.aspx" },
      { label: "TNPSC Previous Question Papers", url: "https://www.tnpsc.gov.in/english/previous_questions.html" }
    ],
    faqs: [
      { q: "Is SSLC (10th pass) sufficient for all TNPSC Group 4 posts?", qTa: "அனைத்து TNPSC குரூப் 4 பணியிடங்களுக்கும் 10ஆம் வகுப்பு போதுமா?", a: "No. SSLC is the minimum for posts like Junior Assistant, VAO, and Bill Collector. Posts like Typist and Steno-Typist require additional technical qualifications (Typewriting/Shorthand).", aTa: "இல்லை. இளநிலை உதவியாளர், VAO போன்ற பணிகளுக்கு 10ஆம் வகுப்பு போதும். தட்டச்சர் மற்றும் சுருக்கெழுத்தர் பணிகளுக்கு கூடுதல் தட்டச்சு/சுருக்கெழுத்து தகுதிகள் அவசியம்." },
      { q: "Is there negative marking in TNPSC Group 4?", qTa: "குரூப் 4 தேர்வில் எதிர்மறை மதிப்பெண் (Negative Marking) உள்ளதா?", a: "No. As per TNPSC's Group 4 scheme, there is no negative marking for wrong answers.", aTa: "இல்லை. TNPSC குரூப் 4 தேர்வில் தவறான பதில்களுக்கு எதிர்மறை மதிப்பெண் இல்லை." },
      { q: "Is there an interview for TNPSC Group 4?", qTa: "குரூப் 4 தேர்வில் நேர்முகத் தேர்வு உள்ளதா?", a: "No. Selection is based on the single written exam followed by certificate verification and counselling.", aTa: "இல்லை. எழுத்துத் தேர்வு, சான்றிதழ் சரிபார்ப்பு மற்றும் கலந்தாய்வு மூலம் மட்டுமே தேர்வு செய்யப்படுகிறது." }
    ]
  },

  {
    examId: "tnpsc-group-1",
    slug: "tnpsc-group-1",
    examName: "TNPSC Group 1 (CCSE-I)",
    examNameTa: "TNPSC குரூப் 1 (CCSE-I)",
    shortTag: "TNPSC",
    authority: "Tamil Nadu Public Service Commission (TNPSC)",
    category: "Tamil Nadu",
    subCategory: "TNPSC",
    qualifications: ["degree", "pg"],
    qualificationSummary: "Any recognised Bachelor's Degree (subject to post-specific preferences/physical standards where notified).",
    qualificationSummaryTa: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகப் பட்டம் (குறிப்பிட்ட பணிகளுக்கு உடல் தகுதி விதிகள் பொருந்தும்).",
    ageRules: "Post-wise age limits apply (typically 21 to 34 years for general category with statutory relaxations for reserved categories). Verify exact cut-off date in the official notification.",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per TNPSC Annual Planner",
    lastVerified: "2026-12-31",
    purpose: "Recruitment to top Group-I administrative services of Tamil Nadu including Deputy Collector, Deputy Superintendent of Police (DSP), Assistant Commissioner (Commercial Taxes), and District Registrar.",
    purposeTa: "துணை ஆட்சியர், காவல் துணைக் கண்காணிப்பாளர் (DSP), வணிகவரி உதவி ஆணையர், மாவட்ட பதிவாளர் உள்ளிட்ட உயர்மட்ட தமிழ்நாடு அரசு நிர்வாகப் பணியிடங்களுக்கான தேர்வு.",
    posts: [
      { title: "Deputy Collector", dept: "Tamil Nadu Civil Service", note: "Any recognised degree." },
      { title: "Deputy Superintendent of Police (Category-I)", dept: "Tamil Nadu Police Service", note: "Any degree + physical standards." },
      { title: "Assistant Commissioner (Commercial Taxes)", dept: "Commercial Taxes Dept", note: "Preference for B.Com / BL / Economics where notified." },
      { title: "Deputy Registrar of Co-operative Societies", dept: "Co-operation Dept", note: "Any recognised degree." },
      { title: "District Officer (Fire & Rescue Services)", dept: "Fire & Rescue Services", note: "Any degree + physical standards." }
    ],
    examPattern: [
      { stage: "Preliminary Exam (Objective)", questions: "200", marks: "300", duration: "3 Hours", language: "English & Tamil", negative: "No" },
      { stage: "Main Written Exam (Paper I — Tamil Eligibility)", questions: "Descriptive", marks: "100 (Qualifying)", duration: "3 Hours", language: "Tamil", negative: "N/A" },
      { stage: "Main Written Exam (Papers II, III & IV — GS)", questions: "Descriptive", marks: "750 (250 × 3)", duration: "3 Hours each", language: "English & Tamil", negative: "N/A" },
      { stage: "Interview / Personality Test", questions: "Oral", marks: "100", duration: "—", language: "English / Tamil", negative: "N/A" }
    ],
    patternNote: "Mains Paper I (Tamil Eligibility Test) is qualifying in nature (minimum 40 marks out of 100). Final ranking is based on Mains GS Papers (750) + Interview (100) = 850 marks.",
    syllabus: [
      { title: "Prelims — General Studies (Degree Standard)", topics: ["General Science, Current Events, Geography, History & Culture of India", "Indian Polity, Indian Economy, Indian National Movement", "Unit 8: History, Culture, Heritage & Socio-Political Movements in TN", "Unit 9: Development Administration in Tamil Nadu"] },
      { title: "Prelims — Aptitude & Mental Ability", topics: ["Simplification, Percentage, HCF/LCM, Ratio & Proportion", "Simple/Compound Interest, Area, Volume, Time & Work", "Logical Reasoning, Puzzles, Dice, Visual Reasoning"] },
      { title: "Mains — Papers II, III & IV", topics: ["Paper II: Modern History of India, Social Issues, General Aptitude", "Paper III: Indian Polity, Science & Technology, Tamil Society & Culture", "Paper IV: Geography, Environment, Biodiversity & Indian Economy"] }
    ],
    selectionProcess: ["Preliminary Examination (Screening)", "Main Written Examination (Descriptive)", "Oral Test / Interview", "Document Verification & Final Merit List"],
    salary: { level: "Pay Level 22 (TN Revised Pay Rules)", note: "Exact in-hand salary depends on DA, HRA, CCA, and service allowances." },
    previousPapers: [{ year: "TNPSC Official Question Papers", url: "https://www.tnpsc.gov.in/english/previous_questions.html", note: "Access official Group 1 Prelims & Mains papers." }],
    studyMaterials: ["Samacheer Kalvi Classes 6–12 (History, Polity, Economy, Geography)", "M. Laxmikanth — Indian Polity", "Spectrum Modern India", "TN Economic Survey & State Budget Highlights"],
    prepPlan: {
      d30: "Map the Prelims + Mains syllabus, finish Indian Polity & TN Unit 8/9 core notes, and solve 3 past Prelims papers.",
      d60: "Complete Modern History, Economy, Geography, and daily answer writing (2 descriptive answers/day).",
      d90: "Full-length Prelims mock tests + Mains Paper II/III/IV structured answer writing and Tamil Eligibility practice."
    },
    mockQuestions: [
      { q: "What are the total marks considered for the final ranking in TNPSC Group 1?", options: ["300 marks", "750 marks", "850 marks", "1000 marks"], answer: 2, explanation: "Final merit is based on Mains GS Papers II, III & IV (750 marks) + Interview (100 marks) = 850 marks." }
    ],
    officialLinks: [
      { label: "TNPSC Official Website", url: "https://www.tnpsc.gov.in/" },
      { label: "TNPSC Notifications", url: "https://www.tnpsc.gov.in/English/Notification1.aspx" }
    ],
    faqs: [
      { q: "Is Mains Paper I (Tamil Eligibility) counted in final merit?", qTa: "மெயின்ஸ் தாள் I (தமிழ் தகுதித் தேர்வு) இறுதித் தரவரிசையில் சேர்க்கப்படுமா?", a: "No. It is qualifying in nature; candidates must secure minimum qualifying marks for Papers II–IV to be evaluated.", aTa: "இல்லை. இது தகுதித் தேர்வு மட்டுமே; தாள் II–IV மதிப்பீடு செய்ய குறைந்தபட்ச தகுதி மதிப்பெண் பெற வேண்டும்." }
    ]
  },

  {
    examId: "tnpsc-group-2",
    slug: "tnpsc-group-2",
    examName: "TNPSC Group 2 (CCSE-II — Interview Posts)",
    examNameTa: "TNPSC குரூப் 2 (நேர்முகத் தேர்வு பணியிடங்கள்)",
    shortTag: "TNPSC",
    authority: "Tamil Nadu Public Service Commission (TNPSC)",
    category: "Tamil Nadu",
    subCategory: "TNPSC",
    qualifications: ["degree", "pg"],
    qualificationSummary: "Any recognised Bachelor's Degree (specific posts may require Commerce, Law, or other prescribed degrees).",
    qualificationSummaryTa: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகப் பட்டம் (சில பணிகளுக்கு குறிப்பிட்ட பட்டப்படிப்பு தேவைப்படலாம்).",
    ageRules: "Post-wise age limits apply (verify the official notification for exact upper/lower limits and category relaxations).",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per TNPSC Annual Planner",
    lastVerified: "2026-12-31",
    purpose: "Recruitment to Executive / Interview posts in Tamil Nadu such as Deputy Commercial Tax Officer, Sub-Registrar Grade-II, Probation Officer, and Assistant Section Officer.",
    purposeTa: "துணை வணிகவரி அலுவலர், சார்பதிவாளர் நிலை-II, நன்னடத்தை அலுவலர் போன்ற நேர்முகத் தேர்வு பணியிடங்களுக்கான தேர்வு.",
    posts: [
      { title: "Deputy Commercial Tax Officer", dept: "Commercial Taxes", note: "Any recognised degree (preference rules apply)." },
      { title: "Sub-Registrar, Grade-II", dept: "Registration Department", note: "Any recognised degree." },
      { title: "Probation Officer", dept: "Prisons & Correctional Services", note: "Prescribed degree." },
      { title: "Junior Employment Officer", dept: "Employment & Training", note: "Any recognised degree." }
    ],
    examPattern: [
      { stage: "Preliminary Exam (Common for Gr 2 & 2A)", questions: "200", marks: "300", duration: "3 Hours", language: "English & Tamil", negative: "No" },
      { stage: "Main Exam — Paper I (Tamil Eligibility)", questions: "Descriptive", marks: "100 (Qualifying)", duration: "3 Hours", language: "Tamil", negative: "N/A" },
      { stage: "Main Exam — Paper II (General Studies)", questions: "Descriptive", marks: "300", duration: "3 Hours", language: "English & Tamil", negative: "N/A" },
      { stage: "Interview", questions: "Oral", marks: "40", duration: "—", language: "English / Tamil", negative: "N/A" }
    ],
    patternNote: "Verify the latest notification for any updates to Group 2 vs Group 2A Mains structure.",
    syllabus: [
      { title: "Prelims — Language (100 Qs) + GS (75 Qs) + Aptitude (25 Qs)", topics: ["General Tamil or General English (SSLC Standard)", "General Studies (Degree Standard) including TN Unit 8 & 9", "Aptitude & Mental Ability (SSLC Standard)"] },
      { title: "Mains — Tamil Eligibility & General Studies", topics: ["Translation, Precis Writing, Comprehension, Hints Development, Essay", "Role & Impact of Science & Technology, Administration of Union & States", "Socio-Economic Issues in India / Tamil Nadu & Current Issues"] }
    ],
    selectionProcess: ["Preliminary Examination", "Main Written Examination", "Interview (for Group 2 Interview Posts)", "Certificate Verification & Counselling"],
    salary: { level: "Pay Level 18 (Post-wise, TN Revised Pay Rules)", note: "Varies by post and place of posting." },
    previousPapers: [{ year: "TNPSC Archive", url: "https://www.tnpsc.gov.in/english/previous_questions.html", note: "Official CCSE-II question papers." }],
    studyMaterials: ["Samacheer Kalvi Classes 6–12", "TNPSC Unit 8 & 9 focused notes", "Previous Mains descriptive papers"],
    prepPlan: {
      d30: "Complete Prelims Language (Tamil/English) and core Aptitude.",
      d60: "Finish General Studies + TN History/Admin + start descriptive writing.",
      d90: "Full Prelims mocks and weekly Mains Paper I & II practice."
    },
    mockQuestions: [
      { q: "What is the nature of the TNPSC Group 2 Preliminary exam?", options: ["Descriptive", "Objective (200 questions, 300 marks)", "Oral Interview", "Typing Test"], answer: 1, explanation: "The common Prelims for Group 2 & 2A is an objective exam of 200 questions for 300 marks." }
    ],
    officialLinks: [
      { label: "TNPSC Official Website", url: "https://www.tnpsc.gov.in/" },
      { label: "TNPSC Notifications", url: "https://www.tnpsc.gov.in/English/Notification1.aspx" }
    ],
    faqs: [
      { q: "Do Group 2 and Group 2A share a common Preliminary exam?", qTa: "குரூப் 2 மற்றும் 2A-க்கு பொதுவான முதல்நிலைத் தேர்வு உள்ளதா?", a: "Yes, TNPSC conducts a common Preliminary examination for Combined Civil Services Examination-II (Group 2 & 2A).", aTa: "ஆம், குரூப் 2 மற்றும் 2A பணியிடங்களுக்கு பொதுவான முதல்நிலைத் தேர்வு நடத்தப்படுகிறது." }
    ]
  },

  {
    examId: "tnpsc-group-2a",
    slug: "tnpsc-group-2a",
    examName: "TNPSC Group 2A (Non-Interview Posts)",
    examNameTa: "TNPSC குரூப் 2A (நேர்முகத் தேர்வு இல்லாதவை)",
    shortTag: "TNPSC",
    authority: "Tamil Nadu Public Service Commission (TNPSC)",
    category: "Tamil Nadu",
    subCategory: "TNPSC",
    qualifications: ["degree", "pg"],
    qualificationSummary: "Any recognised Bachelor's Degree (specific technical/commerce requirements apply to certain posts).",
    qualificationSummaryTa: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகப் பட்டம்.",
    ageRules: "Post-wise age limits apply as per the official CCSE-II notification.",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per TNPSC Annual Planner",
    lastVerified: "2026-12-31",
    purpose: "Recruitment to non-interview administrative posts such as Assistant in various departments, Revenue Assistant, Senior Inspector of Co-operative Societies, and Assistant Inspector of Labour.",
    purposeTa: "பல்வேறு துறைகளில் உதவியாளர், வருவாய் உதவியாளர், கூட்டுறவு சங்கங்களின் முதுநிலை ஆய்வாளர் உள்ளிட்ட நேர்முகத் தேர்வு இல்லாத பணியிடங்கள்.",
    posts: [
      { title: "Assistant (Secretariat / Various Depts)", dept: "TN Govt Departments", note: "Any recognised degree." },
      { title: "Senior Inspector of Co-operative Societies", dept: "Co-operation Dept", note: "Any recognised degree." },
      { title: "Revenue Assistant", dept: "Revenue Administration", note: "Any recognised degree." }
    ],
    examPattern: [
      { stage: "Preliminary Exam (Common)", questions: "200", marks: "300", duration: "3 Hours", language: "English & Tamil", negative: "No" },
      { stage: "Mains — Paper I (Tamil Eligibility)", questions: "Descriptive", marks: "100 (Qualifying)", duration: "3 Hours", language: "Tamil", negative: "N/A" },
      { stage: "Mains — Paper II (General Studies / Reasoning)", questions: "200 (Objective)", marks: "300", duration: "3 Hours", language: "English & Tamil", negative: "No" }
    ],
    patternNote: "Group 2A non-interview posts do not have an oral interview stage. Always confirm the latest CCSE-II scheme in the official notification.",
    syllabus: [
      { title: "Prelims Syllabus", topics: ["Same common Preliminary syllabus as TNPSC Group 2."] },
      { title: "Mains Objective Paper (Group 2A)", topics: ["General Studies (Degree Standard)", "General Intelligence & Reasoning", "Language (General Tamil / General English)"] }
    ],
    selectionProcess: ["Common Preliminary Exam", "Mains Exam (Group 2A)", "Certificate Verification & Counselling"],
    salary: { level: "Pay Level 10 (TN Revised Pay Rules)", note: "Varies by department and post." },
    previousPapers: [{ year: "TNPSC Archive", url: "https://www.tnpsc.gov.in/english/previous_questions.html", note: "Official CCSE-II papers." }],
    studyMaterials: ["Samacheer Kalvi 6–12", "Reasoning & Aptitude practice workbooks", "Current Affairs"],
    prepPlan: {
      d30: "Strengthen Prelims Language & Reasoning.",
      d60: "Cover Degree-level GS & Tamil Nadu Administration.",
      d90: "Timed full mocks + error revision."
    },
    mockQuestions: [
      { q: "Is there an oral interview for TNPSC Group 2A posts?", options: ["Yes, 100 marks", "Yes, 40 marks", "No interview stage", "Only for Secretariat posts"], answer: 2, explanation: "Group 2A specifically covers Non-Interview posts." }
    ],
    officialLinks: [
      { label: "TNPSC Official Website", url: "https://www.tnpsc.gov.in/" }
    ],
    faqs: [
      { q: "What is the main difference between Group 2 and Group 2A?", qTa: "குரூப் 2 மற்றும் குரூப் 2A இடையே உள்ள முக்கிய வேறுபாடு என்ன?", a: "Group 2 includes Interview posts (with an oral test), while Group 2A consists of Non-Interview posts.", aTa: "குரூப் 2 நேர்முகத் தேர்வு உள்ள பணியிடங்களைக் கொண்டது; குரூப் 2A நேர்முகத் தேர்வு இல்லாத பணியிடங்களைக் கொண்டது." }
    ]
  },

  {
    examId: "tnpsc-cts-degree",
    slug: "tnpsc-cts-degree",
    examName: "TNPSC Combined Technical Services (Degree Level)",
    examNameTa: "TNPSC ஒருங்கிணைந்த தொழில்நுட்பப் பணிகள் (பட்டப் படிப்பு நிலை)",
    shortTag: "TNPSC",
    authority: "Tamil Nadu Public Service Commission (TNPSC)",
    category: "Tamil Nadu",
    subCategory: "TNPSC",
    qualifications: ["subject-ug", "degree", "professional", "pg"],
    qualificationSummary: "Post-specific technical/engineering/science/professional degree (e.g., B.E./B.Tech, B.Sc, B.Com, M.Sc, etc.) as specified in the notification.",
    qualificationSummaryTa: "அறிவிக்கையில் குறிப்பிடப்பட்டுள்ள துறை சார்ந்த பொறியியல் / அறிவியல் / தொழில்முறை பட்டம்.",
    ageRules: "Post-wise age limits apply; refer to the exact official CTS notification.",
    featured: false,
    popular: false,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per TNPSC Annual Planner",
    lastVerified: "2026-12-31",
    purpose: "Consolidated recruitment for degree-level technical and specialist posts across Tamil Nadu government departments and public sector undertakings.",
    purposeTa: "தமிழ்நாடு அரசுத் துறைகளில் பட்டப்படிப்பு நிலை தொழில்நுட்பப் பணியிடங்களுக்கான ஒருங்கிணைந்த தேர்வு.",
    posts: [
      { title: "Assistant Engineer (Civil / Electrical / Mechanical)", dept: "PWD / Highways / TNEB / Corporations", note: "Relevant B.E./B.Tech degree." },
      { title: "Statistical Inspector / Junior Analyst / Specialist Roles", dept: "Various TN Departments", note: "Subject-specific degree." }
    ],
    examPattern: [
      { stage: "Paper I — Tamil Eligibility (100 Qs) + GS (75 Qs) + Aptitude (25 Qs)", questions: "200", marks: "300", duration: "3 Hours", language: "English & Tamil", negative: "No" },
      { stage: "Paper II — Subject Paper (Degree Standard)", questions: "200", marks: "300", duration: "3 Hours", language: "English / Tamil (as notified)", negative: "No" }
    ],
    patternNote: "Check post-specific interview or non-interview status in the official CTS notification.",
    syllabus: [
      { title: "Paper I", topics: ["Mandatory Tamil Eligibility Test (SSLC Standard)", "General Studies & Aptitude & Mental Ability"] },
      { title: "Paper II (Subject-Specific)", topics: ["Prescribed University Degree-level syllabus for the candidate's engineering/science/professional discipline."] }
    ],
    selectionProcess: ["Paper I & Paper II Written Exams", "Interview (for Interview Posts only)", "Certificate Verification"],
    salary: { level: "Pay Level 10–22 (Post-wise)", note: "Depends on specific technical post and department." },
    previousPapers: [{ year: "TNPSC Archive", url: "https://www.tnpsc.gov.in/english/previous_questions.html", note: "Download subject-wise official papers." }],
    studyMaterials: ["Standard university textbooks for your core discipline", "TNPSC General Studies & Tamil Eligibility notes"],
    prepPlan: {
      d30: "Revise core engineering/degree fundamentals and formulas.",
      d60: "Practice subject-wise MCQs + Tamil Eligibility test.",
      d90: "Full-length Paper I & Paper II mock tests."
    },
    mockQuestions: [
      { q: "Is a general BA/BSc degree eligible for all TNPSC CTS Degree Level posts?", options: ["Yes, for all posts", "No, each post requires a specific subject/technical degree", "Only SSLC is required", "Only PG is eligible"], answer: 1, explanation: "Combined Technical Services posts require post-specific technical or subject-matter degrees." }
    ],
    officialLinks: [
      { label: "TNPSC Official Website", url: "https://www.tnpsc.gov.in/" }
    ],
    faqs: [
      { q: "Can I apply for multiple posts in TNPSC CTS?", qTa: "TNPSC CTS-இல் பல பணியிடங்களுக்கு விண்ணப்பிக்கலாமா?", a: "Yes, provided you satisfy the exact educational qualification and age limit for each selected post.", aTa: "ஆம், ஒவ்வொரு பணியிடத்திற்கும் உரிய கல்வித் தகுதி மற்றும் வயது வரம்பை பூர்த்தி செய்தால் விண்ணப்பிக்கலாம்." }
    ]
  },

  {
    examId: "tnpsc-cts-diploma-iti",
    slug: "tnpsc-cts-diploma-iti",
    examName: "TNPSC Combined Technical Services (Diploma / ITI Level)",
    examNameTa: "TNPSC ஒருங்கிணைந்த தொழில்நுட்பப் பணிகள் (டிப்ளமோ / ITI நிலை)",
    shortTag: "TNPSC",
    authority: "Tamil Nadu Public Service Commission (TNPSC)",
    category: "Tamil Nadu",
    subCategory: "TNPSC",
    qualifications: ["diploma", "iti"],
    qualificationSummary: "Relevant Diploma (Polytechnic) or ITI / NTC certificate in the notified trade (e.g., Draughtsman, Surveyor, Electrician, Fitter, etc.).",
    qualificationSummaryTa: "அறிவிக்கப்பட்ட துறையில் டிப்ளமோ அல்லது ITI / NTC சான்றிதழ்.",
    ageRules: "Post-wise age limits apply per the official notification.",
    featured: false,
    popular: false,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per TNPSC Annual Planner",
    lastVerified: "2026-12-31",
    purpose: "Consolidated recruitment for Diploma and ITI-level technical posts such as Junior Draughting Officer, Surveyor, Field Surveyor, Overseer, and Electrician.",
    purposeTa: "இளநிலை வரைவாளர், நில அளவையர், ஓவர்சீயர் உள்ளிட்ட டிப்ளமோ மற்றும் ITI நிலை தொழில்நுட்பப் பணியிடங்கள்.",
    posts: [
      { title: "Junior Draughting Officer / Overseer", dept: "PWD / Highways / RDPR", note: "Diploma in Civil Engineering or relevant trade." },
      { title: "Field Surveyor / Draughtsman", dept: "Survey & Settlement Dept", note: "Diploma / ITI Survey / Draughtsman Civil." }
    ],
    examPattern: [
      { stage: "Paper I — Tamil Eligibility + GS + Aptitude", questions: "200", marks: "300", duration: "3 Hours", language: "English & Tamil", negative: "No" },
      { stage: "Paper II — Trade / Diploma Subject Paper", questions: "200", marks: "300", duration: "3 Hours", language: "English / Tamil", negative: "No" }
    ],
    patternNote: "Check exact subject standard (Diploma vs ITI) in the official notification.",
    syllabus: [
      { title: "Paper I", topics: ["Tamil Eligibility-cum-Scoring Test", "General Studies & Aptitude"] },
      { title: "Paper II", topics: ["Core Diploma/ITI syllabus for the applied trade."] }
    ],
    selectionProcess: ["Written Examination", "Certificate Verification & Counselling"],
    salary: { level: "Pay Level 8–11 (Post-wise)", note: "Varies by post and department." },
    previousPapers: [{ year: "TNPSC Archive", url: "https://www.tnpsc.gov.in/english/previous_questions.html", note: "Official technical papers." }],
    studyMaterials: ["Polytechnic / NCVT ITI Trade Textbooks", "Samacheer Kalvi Tamil & GS"],
    prepPlan: {
      d30: "Revise core trade theory & formulas.",
      d60: "Solve past technical MCQs + Paper I GS.",
      d90: "Timed full mocks."
    },
    mockQuestions: [
      { q: "Which qualification is typical for TNPSC CTS Diploma/ITI level posts?", options: ["Only 10th pass", "Relevant Diploma or ITI trade certificate", "Any BA degree", "MBBS"], answer: 1, explanation: "Candidates must hold the specific Diploma or ITI certificate notified for the post." }
    ],
    officialLinks: [{ label: "TNPSC Official Website", url: "https://www.tnpsc.gov.in/" }],
    faqs: [
      { q: "Is an ITI candidate eligible for Diploma-only posts?", qTa: "டிப்ளமோ மட்டும் கோரும் பணிகளுக்கு ITI படித்தவர்கள் விண்ணப்பிக்கலாமா?", a: "No, unless the official notification explicitly lists ITI as an equivalent qualification for that post.", aTa: "இல்லை, அறிவிக்கையில் ITI இணைத் தகுதியாகக் குறிப்பிடப்பட்டிருந்தால் மட்டுமே விண்ணப்பிக்கலாம்." }
    ]
  },

  // ===================== PHASE 2: TRB, TNUSRB, MRB =====================
  {
    examId: "trb-tntet",
    slug: "trb-tntet",
    examName: "TRB TNTET (Paper I & Paper II)",
    examNameTa: "TRB TNTET (தாள் I & தாள் II)",
    shortTag: "TRB",
    authority: "Teachers Recruitment Board (TRB), Tamil Nadu",
    category: "Tamil Nadu",
    subCategory: "TRB",
    qualifications: ["12th", "diploma", "subject-ug", "professional"],
    qualificationSummary: "Paper I (Classes 1–5): D.El.Ed / D.T.Ed with required HSC marks. Paper II (Classes 6–8): Graduation + B.Ed / D.El.Ed as per NCTE & TRB rules.",
    qualificationSummaryTa: "தாள் I: D.El.Ed / D.T.Ed. தாள் II: பட்டம் + B.Ed / D.El.Ed (NCTE & TRB விதிகளின்படி).",
    ageRules: "As prescribed in the official TNTET notification (check for any age relaxation or no-upper-limit provisions).",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Eligibility Test (Not a Direct Job)",
    examDate: "As per TRB Annual Planner",
    lastVerified: "2026-12-31",
    purpose: "IMPORTANT: TNTET is a Teacher Eligibility Test, NOT an appointment guarantee. Qualifying TNTET makes candidates eligible to apply for subsequent TRB/Government/Aided school teacher recruitment exams.",
    purposeTa: "முக்கியம்: TNTET என்பது ஆசிரியர் தகுதித் தேர்வு மட்டுமே; நேரடி பணி நியமன உத்தரவாதம் அல்ல.",
    posts: [
      { title: "Secondary Grade Teacher Eligibility (Paper I)", dept: "Classes 1 to 5", note: "Qualifies for SGT recruitment." },
      { title: "Graduate Teacher / BT Assistant Eligibility (Paper II)", dept: "Classes 6 to 8", note: "Qualifies for BT Assistant recruitment." }
    ],
    examPattern: [
      { stage: "Paper I (Classes 1–5)", questions: "150", marks: "150", duration: "3 Hours", language: "Tamil & English", negative: "No" },
      { stage: "Paper II (Classes 6–8)", questions: "150", marks: "150", duration: "3 Hours", language: "Tamil & English", negative: "No" }
    ],
    patternNote: "Both papers have 150 MCQs for 150 marks: Child Development & Pedagogy (30), Language I (30), Language II English (30), and Maths/EVS (60 for Paper I) OR Maths & Science / Social Science (60 for Paper II).",
    syllabus: [
      { title: "Child Development & Pedagogy (30 Marks)", topics: ["Growth & Development, Learning Theories", "Inclusive Education, Teaching Methodology"] },
      { title: "Language I (Tamil) & Language II (English)", topics: ["Comprehension, Grammar, Pedagogy of Language Development"] },
      { title: "Core Subject (60 Marks)", topics: ["Paper I: Mathematics & Environmental Studies", "Paper II: Maths & Science OR Social Science (Classes 6–8 Samacheer standard)"] }
    ],
    selectionProcess: ["Written Examination (OMR/CBT as notified)", "Award of TNTET Eligibility Certificate", "Separate Direct Recruitment Exam (SGT / BT Assistant) for appointment"],
    salary: { level: "Eligibility Certificate (No Direct Salary)", note: "Salary applies only after selection in a separate teacher recruitment (e.g., SGT or BT Assistant)." },
    previousPapers: [{ year: "TRB Official Portal", url: "https://www.trb.tn.gov.in/", note: "Official notifications, syllabi, and answer keys." }],
    studyMaterials: ["Samacheer Kalvi Classes 1–8 Textbooks", "Child Development & Pedagogy Notes", "B.Ed / D.El.Ed Methodology Books"],
    prepPlan: {
      d30: "Complete Child Development & Pedagogy + Language I & II.",
      d60: "Revise Samacheer Science/Social/Maths books thoroughly.",
      d90: "Attempt 150-mark full mock tests weekly."
    },
    mockQuestions: [
      { q: "Does qualifying TNTET guarantee immediate appointment as a government school teacher?", options: ["Yes, automatic appointment", "No, it is an eligibility test only", "Only for Paper I", "Only for private schools"], answer: 1, explanation: "TNTET is a mandatory eligibility test; candidates must subsequently qualify in the separate teacher recruitment process." }
    ],
    officialLinks: [{ label: "TRB Official Website", url: "https://www.trb.tn.gov.in/" }],
    faqs: [
      { q: "What is the difference between TNTET and BT Assistant recruitment?", qTa: "TNTET மற்றும் BT Assistant பணி நியமனத்திற்கு இடையே உள்ள வேறுபாடு என்ன?", a: "TNTET only certifies teacher eligibility. BT Assistant / Graduate Teacher recruitment is a separate competitive selection exam for actual vacancies.", aTa: "TNTET தகுதியை மட்டுமே சான்றளிக்கிறது. BT Assistant என்பது காலியிடங்களை நிரப்பும் தனி போட்டித் தேர்வாகும்." }
    ]
  },

  {
    examId: "trb-pg-assistant",
    slug: "trb-pg-assistant",
    examName: "TRB PG Assistant (Post Graduate Teachers)",
    examNameTa: "TRB முதுகலைப் பட்டதாரி ஆசிரியர் (PG Assistant)",
    shortTag: "TRB",
    authority: "Teachers Recruitment Board (TRB), Tamil Nadu",
    category: "Tamil Nadu",
    subCategory: "TRB",
    qualifications: ["pg", "professional"],
    qualificationSummary: "Postgraduate degree in the relevant subject + B.Ed (from a recognised university).",
    qualificationSummaryTa: "சம்பந்தப்பட்ட பாடத்தில் முதுகலைப் பட்டம் (PG) + B.Ed.",
    ageRules: "As specified in the official TRB PG Assistant notification.",
    featured: false,
    popular: false,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per TRB Annual Planner",
    lastVerified: "2026-12-31",
    purpose: "Direct recruitment of Post Graduate Assistants / Physical Education Directors Grade-I in Tamil Nadu Higher Secondary Schools.",
    purposeTa: "தமிழ்நாடு மேல்நிலைப் பள்ளிகளில் முதுகலைப் பட்டதாரி ஆசிரியர்கள் நேரடி நியமனம்.",
    posts: [
      { title: "PG Assistant (Various Subjects)", dept: "School Education Department", note: "PG in subject + B.Ed." },
      { title: "Physical Director Grade-I", dept: "School Education Department", note: "M.P.Ed as notified." }
    ],
    examPattern: [
      { stage: "Part A — Tamil Eligibility Test", questions: "30", marks: "50 (Qualifying)", duration: "30 Min", language: "Tamil", negative: "No" },
      { stage: "Part B — Main Subject + Education Methodology + GK", questions: "150", marks: "150", duration: "3 Hours", language: "English & Tamil", negative: "No" }
    ],
    patternNote: "Part A is qualifying (40% minimum). Main Subject carries the highest weightage (110 marks).",
    syllabus: [
      { title: "Main Subject (110 Marks)", topics: ["PG-level syllabus of the candidate's discipline (Tamil, English, Maths, Physics, Chemistry, Biology, Commerce, History, etc.)."] },
      { title: "Educational Methodology (30 Marks) & GK (10 Marks)", topics: ["Philosophical, Sociological & Psychological foundations of Education, Current Affairs & Tamil Nadu GK."] }
    ],
    selectionProcess: ["Written Exam (CBT/OMR)", "Certificate Verification", "Provisional Selection List"],
    salary: { level: "Pay Level 18 (TN Revised Pay Rules)", note: "Subject to current service rules and allowances." },
    previousPapers: [{ year: "TRB Portal", url: "https://www.trb.tn.gov.in/", note: "Official syllabus and notifications." }],
    studyMaterials: ["PG Core Textbooks", "Classes 11 & 12 Samacheer Textbooks", "Educational Methodology notes"],
    prepPlan: {
      d30: "Complete +1/+2 core concepts.",
      d60: "Finish PG-level units and solve MCQs.",
      d90: "Full mock tests + Tamil Eligibility practice."
    },
    mockQuestions: [
      { q: "What is the minimum qualifying requirement for TRB PG Assistant?", options: ["Any UG degree", "12th pass", "PG in relevant subject + B.Ed", "Only D.El.Ed"], answer: 2, explanation: "Candidates must hold a Postgraduate degree in the relevant subject along with B.Ed." }
    ],
    officialLinks: [{ label: "TRB Official Website", url: "https://www.trb.tn.gov.in/" }],
    faqs: [
      { q: "Is TNTET required for PG Assistant?", qTa: "PG Assistant பணிக்கு TNTET தேவையா?", a: "No. TNTET is for Classes 1–8 (SGT/BT Assistant), whereas PG Assistant is for Higher Secondary Classes 11–12.", aTa: "இல்லை. TNTET 1–8 வகுப்புகளுக்கு மட்டுமே." }
    ]
  },

  {
    examId: "tnusrb-si",
    slug: "tnusrb-si",
    examName: "TNUSRB Sub-Inspector of Police (SI)",
    examNameTa: "TNUSRB காவல் சார்பு ஆய்வாளர் (SI)",
    shortTag: "TNUSRB",
    authority: "Tamil Nadu Uniformed Services Recruitment Board (TNUSRB)",
    category: "Tamil Nadu",
    subCategory: "TNUSRB",
    qualifications: ["degree", "pg"],
    qualificationSummary: "Any recognised Bachelor's Degree + physical & medical standards specified in the notification.",
    qualificationSummaryTa: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகப் பட்டம் + அறிவிக்கப்பட்ட உடல் தகுதி.",
    ageRules: "General category and departmental quota age limits differ; always check the current official TNUSRB notification.",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "Awaiting Notification",
    lastVerified: "2026-12-31",
    purpose: "Direct recruitment of Sub-Inspectors of Police (Taluk, Armed Reserve, and Tamil Nadu Special Police) and Station Officers where combined.",
    purposeTa: "தமிழ்நாடு காவல் துறையில் தாலுகா, ஆயுதப்படை மற்றும் சிறப்புக் காவல் படை சார்பு ஆய்வாளர் நேரடி நியமனம்.",
    posts: [
      { title: "Sub-Inspector of Police (Taluk / AR / TSP)", dept: "TN Police Department", note: "Any recognised degree + PET/PMT." },
      { title: "Station Officer (when notified)", dept: "Fire & Rescue Services", note: "Degree + physical standards." }
    ],
    examPattern: [
      { stage: "Part I — Tamil Eligibility Test", questions: "100", marks: "100 (Qualifying 40%)", duration: "100 Min", language: "Tamil", negative: "No" },
      { stage: "Part II — Main Written Exam (GK + Psychology)", questions: "140 (Open Quota)", marks: "70", duration: "2.5 Hours", language: "Tamil & English", negative: "No" },
      { stage: "PMT / ET / PET", questions: "Physical", marks: "15 (Max)", duration: "—", language: "—", negative: "—"},
      { stage: "Viva-Voce (Interview)", questions: "Oral", marks: "10", duration: "—", language: "Tamil / English", negative: "—" }
    ],
    patternNote: "Departmental candidates have a separate mark distribution. Verify exact physical standards (height, chest, running, long jump/rope climbing) per the latest notification.",
    syllabus: [
      { title: "General Knowledge", topics: ["General Science, History, Geography, Economics, Indian Polity, Current Affairs & TN History"] },
      { title: "Psychology & Logical Analysis", topics: ["Logical Analysis, Numerical Analysis, Communication Skills, Information Handling Ability, Mental Ability"] }
    ],
    selectionProcess: ["Written Exam (Tamil Eligibility + Main)", "Physical Measurement Test (PMT) & Endurance Test (ET)", "Physical Efficiency Test (PET)", "Certificate Verification & Viva-Voce", "Medical Examination"],
    salary: { level: "Pay Level 13 (TN Revised Pay Rules)", note: "Plus uniformed service allowances as applicable." },
    previousPapers: [{ year: "TNUSRB Official Portal", url: "https://www.tnusrb.tn.gov.in/", note: "Official notifications and model papers." }],
    studyMaterials: ["Samacheer Kalvi 6–10", "TNUSRB Psychology & Reasoning Workbook", "Daily Physical Fitness Routine"],
    prepPlan: {
      d30: "Start running/endurance training alongside Samacheer GK.",
      d60: "Complete Psychology & Tamil Eligibility practice.",
      d90: "Timed full mocks + mock PET trials."
    },
    mockQuestions: [
      { q: "What is the minimum qualifying score in the TNUSRB Tamil Eligibility Test?", options: ["30%", "35%", "40%", "50%"], answer: 2, explanation: "Candidates must score at least 40% in the Tamil Eligibility Test for their Main paper to be evaluated." }
    ],
    officialLinks: [{ label: "TNUSRB Official Portal", url: "https://www.tnusrb.tn.gov.in/" }],
    faqs: [
      { q: "Are physical standards identical for men and women?", qTa: "ஆண்களுக்கும் பெண்களுக்கும் உடல் தகுதி அளவுகள் ஒன்றா?", a: "No. Height, endurance, and physical efficiency events differ for male, female, and transgender candidates as specified in the notification.", aTa: "இல்லை. ஆண், பெண் மற்றும் திருநங்கைகளுக்கு தனித்தனி அளவுகோல்கள் உள்ளன." }
    ]
  },

  {
    examId: "tnusrb-constable",
    slug: "tnusrb-constable",
    examName: "TNUSRB Police Constable Grade II",
    examNameTa: "TNUSRB இரண்டாம் நிலை காவலர் (PC)",
    shortTag: "TNUSRB",
    authority: "Tamil Nadu Uniformed Services Recruitment Board (TNUSRB)",
    category: "Tamil Nadu",
    subCategory: "TNUSRB",
    qualifications: ["10th", "12th"],
    qualificationSummary: "SSLC (Class 10 pass) minimum + prescribed physical standards.",
    qualificationSummaryTa: "SSLC (10ஆம் வகுப்பு) தேர்ச்சி + உடல் தகுதி.",
    ageRules: "Verify exact age block and category relaxations in the latest official TNUSRB notification.",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "Awaiting Notification",
    lastVerified: "2026-12-31",
    purpose: "Common recruitment for Police Constable Grade II, Jail Warder Grade II, and Firemen in Tamil Nadu.",
    purposeTa: "இரண்டாம் நிலை காவலர், சிறைக் காவலர் மற்றும் தீயணைப்பாளர் பொது ஆட்சேர்ப்பு.",
    posts: [
      { title: "Police Constable Grade II (AR / TSP)", dept: "TN Police", note: "SSLC pass + PMT/ET/PET." },
      { title: "Jail Warder Grade II", dept: "Prisons Dept", note: "SSLC pass + PMT/ET/PET." },
      { title: "Fireman", dept: "Fire & Rescue Services", note: "SSLC pass + PMT/ET/PET." }
    ],
    examPattern: [
      { stage: "Part I — Tamil Eligibility Test", questions: "80", marks: "80 (Qualifying 40%)", duration: "80 Min", language: "Tamil", negative: "No" },
      { stage: "Part II — Main Written Exam (GK & Psychology)", questions: "70", marks: "70", duration: "80 Min", language: "Tamil", negative: "No" },
      { stage: "PET (Physical Efficiency Test)", questions: "Events", marks: "24", duration: "—", language: "—", negative: "—" }
    ],
    patternNote: "NCC/NSS/Sports special marks apply as per official notification.",
    syllabus: [
      { title: "General Knowledge & Psychology", topics: ["SSLC-level Science, Social Science, Current Affairs, Basic Reasoning & Mental Ability."] }
    ],
    selectionProcess: ["Written Exam", "PMT / ET / PET", "Special Marks & Certificate Verification", "Medical Examination"],
    salary: { level: "Pay Level 5 (TN Revised Pay Rules)", note: "Subject to current service rules." },
    previousPapers: [{ year: "TNUSRB Official Portal", url: "https://www.tnusrb.tn.gov.in/", note: "Official portal." }],
    studyMaterials: ["Samacheer Kalvi 6–10 Books", "Daily Running & Endurance Training"],
    prepPlan: {
      d30: "Build stamina + Samacheer Science & Social.",
      d60: "Finish Psychology + Tamil Eligibility.",
      d90: "Mock tests + timed 1500m/400m runs."
    },
    mockQuestions: [
      { q: "What is the minimum educational qualification for TNUSRB Police Constable Grade II?", options: ["8th pass", "SSLC (10th pass)", "12th pass", "Any Degree"], answer: 1, explanation: "SSLC (Class 10 pass) is the minimum educational qualification." }
    ],
    officialLinks: [{ label: "TNUSRB Official Portal", url: "https://www.tnusrb.tn.gov.in/" }],
    faqs: [
      { q: "Does TNUSRB Constable have an interview?", qTa: "காவலர் தேர்வில் நேர்முகத் தேர்வு உள்ளதா?", a: "No. Selection is through written exam, physical tests, special marks, and medical check.", aTa: "இல்லை." }
    ]
  },

  {
    examId: "mrb-nurse",
    slug: "mrb-nurse",
    examName: "MRB Staff Nurse & Medical Posts",
    examNameTa: "MRB செவிலியர் (Staff Nurse) மற்றும் மருத்துவப் பணிகள்",
    shortTag: "MRB",
    authority: "Medical Services Recruitment Board (MRB), Tamil Nadu",
    category: "Tamil Nadu",
    subCategory: "MRB",
    qualifications: ["diploma", "subject-ug", "professional"],
    qualificationSummary: "Degree/Diploma in Nursing (GNM / B.Sc Nursing) + Registration with Tamil Nadu Nurses and Midwives Council.",
    qualificationSummaryTa: "GNM / B.Sc நர்சிங் + தமிழ்நாடு செவிலியர் மற்றும் மருத்துவச்சிகள் கவுன்சில் பதிவு.",
    ageRules: "Post-wise age limits apply per the official MRB notification.",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "Awaiting Notification",
    lastVerified: "2026-12-31",
    purpose: "Recruitment of Nurses, Pharmacists, Lab Technicians, Health Inspectors, and Assistant Surgeons under Tamil Nadu Health & Family Welfare Department.",
    purposeTa: "தமிழ்நாடு மருத்துவப் பணியாளர் தேர்வு வாரியம் (MRB) மூலம் செவிலியர் மற்றும் மருத்துவத் துறை பணியிடங்கள்.",
    posts: [
      { title: "Staff Nurse", dept: "Health & Family Welfare", note: "GNM / B.Sc Nursing + Council Registration." },
      { title: "Pharmacist / Lab Technician / Health Inspector", dept: "Health & Family Welfare", note: "Post-specific diploma/degree + registration." }
    ],
    examPattern: [
      { stage: "Tamil Eligibility Test (where applicable)", questions: "As notified", marks: "Qualifying", duration: "As notified", language: "Tamil", negative: "No" },
      { stage: "Subject Exam OR Academic Weightage", questions: "Post-specific", marks: "100", duration: "2 Hours (if written)", language: "English", negative: "No" }
    ],
    patternNote: "IMPORTANT: MRB does NOT use a single common exam pattern for every post. Some posts use written/CBT exams while others use academic weightage + certificate verification.",
    syllabus: [
      { title: "Nursing Subject (Staff Nurse)", topics: ["Anatomy, Physiology, Medical-Surgical Nursing, Midwifery, Community Health, Pediatrics, Mental Health"] }
    ],
    selectionProcess: ["CBT/Written Exam OR Academic Weightage (post-specific)", "Certificate Verification", "Final Selection & Counselling"],
    salary: { level: "Contractual consolidated pay or Pay Level as notified", note: "Verify exact scale in the current MRB notification." },
    previousPapers: [{ year: "MRB Official Portal", url: "https://www.mrb.tn.gov.in/", note: "Official notifications & instructions." }],
    studyMaterials: ["GNM / B.Sc Nursing Core Textbooks", "Tamil Nadu Council Exam Notes"],
    prepPlan: {
      d30: "Revise Anatomy, Physiology & Fundamentals.",
      d60: "Cover Medical-Surgical, OBG & Community Health.",
      d90: "Practice nursing MCQs + Tamil Eligibility."
    },
    mockQuestions: [
      { q: "Is council registration mandatory for MRB Staff Nurse recruitment?", options: ["No", "Yes, with TN Nurses and Midwives Council", "Optional after joining", "Only for men"], answer: 1, explanation: "Valid registration with the Tamil Nadu Nurses and Midwives Council is mandatory." }
    ],
    officialLinks: [{ label: "MRB Official Website", url: "https://www.mrb.tn.gov.in/" }],
    faqs: [
      { q: "Do all MRB posts conduct a written exam?", qTa: "அனைத்து MRB பணிகளுக்கும் எழுத்துத் தேர்வு உண்டா?", a: "No. Some posts use written/CBT exams while others select based on academic weightage and certificate verification.", aTa: "இல்லை. சில பணியிடங்கள் கல்வி மதிப்பெண் அடிப்படையிலும் நிரப்பப்படுகின்றன." }
    ]
  },

  // ===================== PHASE 3: UPSC, SSC, RAILWAYS =====================
  {
    examId: "upsc-civil-services",
    slug: "upsc-civil-services",
    examName: "UPSC Civil Services Examination (IAS / IPS / IFS)",
    examNameTa: "UPSC குடிமைப் பணிகள் தேர்வு (IAS / IPS / IFS)",
    shortTag: "UPSC",
    authority: "Union Public Service Commission (UPSC)",
    category: "Central Government",
    subCategory: "UPSC",
    qualifications: ["degree", "pg"],
    qualificationSummary: "Any recognised Bachelor's Degree from a university in India (or equivalent).",
    qualificationSummaryTa: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகப் பட்டம்.",
    ageRules: "21 to 32 years for General category (as on 1st August of exam year), with relaxations for OBC (3 yrs), SC/ST (5 yrs), PwBD, etc. Attempt limits apply.",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per UPSC Annual Calendar",
    lastVerified: "2026-12-31",
    purpose: "All-India recruitment for IAS, IPS, IFS, IRS, and other Group A & B Central Civil Services.",
    purposeTa: "இந்திய ஆட்சிப் பணி (IAS), காவல் பணி (IPS), வெளியுறவுப் பணி (IFS) உள்ளிட்ட அகில இந்திய குடிமைப் பணிகள்.",
    posts: [
      { title: "Indian Administrative Service (IAS)", dept: "All-India Service", note: "Any recognised degree." },
      { title: "Indian Police Service (IPS)", dept: "All-India Service", note: "Any degree + physical standards." },
      { title: "Indian Foreign Service (IFS)", dept: "Central Service Group A", note: "Any recognised degree." },
      { title: "Indian Revenue Service (IRS)", dept: "Central Service Group A", note: "Any recognised degree." }
    ],
    examPattern: [
      { stage: "Prelims — GS Paper I", questions: "100", marks: "200", duration: "2 Hours", language: "English & Hindi", negative: "Yes (1/3rd)" },
      { stage: "Prelims — CSAT Paper II (Qualifying 33%)", questions: "80", marks: "200", duration: "2 Hours", language: "English & Hindi", negative: "Yes (1/3rd)" },
      { stage: "Mains — 9 Papers (2 Qualifying + 7 Merit)", questions: "Descriptive", marks: "1750 (Merit)", duration: "3 Hours each", language: "English / 8th Schedule incl. Tamil", negative: "N/A" },
      { stage: "Personality Test (Interview)", questions: "Oral", marks: "275", duration: "—", language: "Chosen Language", negative: "N/A" }
    ],
    patternNote: "Final rank is calculated out of 2025 marks (Mains 1750 + Interview 275). Note: Prelims is offered in English & Hindi only; Mains can be written in Tamil or English.",
    syllabus: [
      { title: "Prelims GS I & CSAT", topics: ["Current Events, History, Geography, Polity, Economy, Environment, General Science", "Comprehension, Logical Reasoning, Quantitative Aptitude (CSAT)"] },
      { title: "Mains (Essay, GS I–IV, Optional I–II)", topics: ["GS I: Heritage, History & Geography", "GS II: Governance, Polity, IR", "GS III: Economy, S&T, Environment, Internal Security", "GS IV: Ethics, Integrity & Aptitude", "One Optional Subject (2 papers)"] }
    ],
    selectionProcess: ["Preliminary Examination", "Main Written Examination", "Personality Test (Interview)", "Final Merit List & Service Allocation"],
    salary: { level: "Pay Level 10 (7th CPC starting entry level)", note: "Basic pay + DA, HRA, TA and allowances per Central Government rules." },
    previousPapers: [{ year: "UPSC Official Archive", url: "https://www.upsc.gov.in/examinations/previous-question-papers", note: "Download official Prelims & Mains papers." }],
    studyMaterials: ["NCERT Classes 6–12", "M. Laxmikanth — Indian Polity", "Spectrum Modern India", "The Hindu / Indian Express daily"],
    prepPlan: {
      d30: "Complete NCERTs (History, Polity, Geography, Economy).",
      d60: "Standard reference books + daily newspaper notes.",
      d90: "Optional subject completion + Prelims mocks + Mains answer writing."
    },
    mockQuestions: [
      { q: "In UPSC CSE, how many marks constitute the final merit list (Mains + Interview)?", options: ["1000", "1750", "2025", "2500"], answer: 2, explanation: "Mains Merit Papers (1750) + Interview (275) = 2025 marks." }
    ],
    officialLinks: [
      { label: "UPSC Official Website", url: "https://www.upsc.gov.in/" },
      { label: "UPSC Examination Calendar", url: "https://www.upsc.gov.in/examination-calendar/" }
    ],
    faqs: [
      { q: "Can I write UPSC Mains in Tamil?", qTa: "UPSC மெயின்ஸ் தேர்வை தமிழில் எழுதலாமா?", a: "Yes. Mains can be written in any language listed in the Eighth Schedule of the Constitution, including Tamil. However, Prelims is only in English and Hindi.", aTa: "ஆம், மெயின்ஸ் தேர்வை தமிழில் எழுதலாம். ஆனால் முதல்நிலைத் தேர்வு (Prelims) ஆங்கிலம் மற்றும் இந்தியில் மட்டுமே உள்ளது." }
    ]
  },

  {
    examId: "ssc-cgl",
    slug: "ssc-cgl",
    examName: "SSC CGL (Combined Graduate Level)",
    examNameTa: "SSC CGL (ஒருங்கிணைந்த பட்டதாரி நிலைத் தேர்வு)",
    shortTag: "SSC",
    authority: "Staff Selection Commission (SSC)",
    category: "Central Government",
    subCategory: "SSC",
    qualifications: ["degree", "pg"],
    qualificationSummary: "Any recognised Bachelor's Degree (specific subject/percentage rules apply for JSO / AAO posts).",
    qualificationSummaryTa: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகப் பட்டம்.",
    ageRules: "Post-wise age limits (typically 18–27, 18–30, or 20–30 years) with statutory category relaxations.",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per SSC Exam Calendar",
    lastVerified: "2026-12-31",
    purpose: "Recruitment to Group B & C posts in Central Government Ministries, Departments, and Offices (e.g., Income Tax Inspector, GST Inspector, ASO in CSS/MEA).",
    purposeTa: "மத்திய அரசு அமைச்சகங்கள் மற்றும் துறைகளில் வருமான வரி ஆய்வாளர், GST ஆய்வாளர், ASO போன்ற பணியிடங்கள்.",
    posts: [
      { title: "Inspector (Income Tax / GST / Excise / Examiner)", dept: "CBDT / CBIC", note: "Any degree." },
      { title: "Assistant Section Officer (ASO)", dept: "CSS / MEA / Railways", note: "Any degree." },
      { title: "Auditor / Accountant", dept: "CAG / CGDA", note: "Any degree." }
    ],
    examPattern: [
      { stage: "Tier-I (CBT — Qualifying)", questions: "100", marks: "200", duration: "60 Min", language: "English & Hindi", negative: "Yes (0.50)" },
      { stage: "Tier-II Paper I (Maths, Reasoning, English, GA, Computer)", questions: "150 + DEST", marks: "390 (Merit)", duration: "2h 15m + 15m", language: "English & Hindi", negative: "Yes (1 mark)" }
    ],
    patternNote: "Tier-II also includes Computer Knowledge Module and Data Entry Speed Test (DEST) as qualifying sections.",
    syllabus: [
      { title: "Quantitative Aptitude & Reasoning", topics: ["Arithmetic, Algebra, Geometry, Trigonometry, Mensuration, Statistics", "Analogies, Series, Coding-Decoding, Syllogism, Spatial Orientation"] },
      { title: "English & General Awareness", topics: ["Reading Comprehension, Grammar, Vocabulary, Error Spotting", "History, Polity, Geography, Economy, Science & Current Affairs"] }
    ],
    selectionProcess: ["Tier-I CBT", "Tier-II CBT + DEST", "Document Verification by User Department"],
    salary: { level: "Pay Level 4 to Level 8 (7th CPC)", note: "Varies by post allotted and city classification (X/Y/Z)." },
    previousPapers: [{ year: "SSC Official Portal", url: "https://ssc.gov.in/", note: "Official calendar & notices." }],
    studyMaterials: ["Quantitative Aptitude (Arithmetic + Advance Maths)", "English Grammar & Vocabulary", "Lucent GK + Current Affairs"],
    prepPlan: {
      d30: "Complete Arithmetic basics & English grammar rules.",
      d60: "Finish Advance Maths (Geometry/Trig/Algebra) & Reasoning.",
      d90: "Daily Tier-I & Tier-II timed mocks + typing speed practice."
    },
    mockQuestions: [
      { q: "Is SSC CGL offered in Tamil language?", options: ["Yes", "No, English & Hindi only", "Only Tier-II", "Only Tier-I"], answer: 1, explanation: "SSC CGL is conducted in English and Hindi (unlike SSC MTS/CHSL which include regional languages in recent cycles — always verify the latest notice)." }
    ],
    officialLinks: [
      { label: "SSC Official Website", url: "https://ssc.gov.in/" },
      { label: "SSC Exam Calendar", url: "https://ssc.gov.in/for-candidates/examination-calendar" }
    ],
    faqs: [
      { q: "Is there an interview in SSC CGL?", qTa: "SSC CGL தேர்வில் நேர்முகத் தேர்வு உள்ளதா?", a: "No. SSC CGL has no interview stage.", aTa: "இல்லை." }
    ]
  },

  {
    examId: "ssc-chsl",
    slug: "ssc-chsl",
    examName: "SSC CHSL (10+2 Level)",
    examNameTa: "SSC CHSL (12ஆம் வகுப்பு நிலைத் தேர்வு)",
    shortTag: "SSC",
    authority: "Staff Selection Commission (SSC)",
    category: "Central Government",
    subCategory: "SSC",
    qualifications: ["12th", "diploma", "degree"],
    qualificationSummary: "Class 12 / HSC pass from a recognised board (Mathematics required for certain DEO posts in specific Ministries).",
    qualificationSummaryTa: "12ஆம் வகுப்பு (HSC) தேர்ச்சி.",
    ageRules: "18 to 27 years (general category) with statutory category relaxations.",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per SSC Exam Calendar",
    lastVerified: "2026-12-31",
    purpose: "Recruitment for Lower Division Clerk (LDC), Junior Secretariat Assistant (JSA), and Data Entry Operator (DEO) in Central Government offices.",
    purposeTa: "மத்திய அரசு அலுவலகங்களில் LDC, JSA மற்றும் DEO பணியிடங்கள்.",
    posts: [
      { title: "Lower Division Clerk (LDC) / JSA", dept: "Central Ministries", note: "12th pass + Typing test." },
      { title: "Data Entry Operator (DEO)", dept: "Central Ministries", note: "12th pass + Skill test." }
    ],
    examPattern: [
      { stage: "Tier-I (CBT)", questions: "100", marks: "200", duration: "60 Min", language: "English, Hindi & Regional Languages", negative: "Yes (0.50)" },
      { stage: "Tier-II (CBT + Skill/Typing Test)", questions: "135 + Skill", marks: "360 (Merit)", duration: "2h 15m + Skill", language: "English, Hindi & Regional", negative: "Yes (1 mark)" }
    ],
    patternNote: "Verify regional language availability in the latest official SSC CHSL notification.",
    syllabus: [
      { title: "Subjects", topics: ["English Language, General Intelligence, Quantitative Aptitude, General Awareness, Computer Proficiency"] }
    ],
    selectionProcess: ["Tier-I CBT", "Tier-II CBT", "Skill / Typing Test", "Document Verification"],
    salary: { level: "Pay Level 2 to Level 5 (7th CPC)", note: "Depends on post and city category." },
    previousPapers: [{ year: "SSC Official Portal", url: "https://ssc.gov.in/", note: "Official notices." }],
    studyMaterials: ["NCERT Maths (6–10)", "English Grammar", "Typing Practice Software"],
    prepPlan: { d30: "Basics of Maths & Reasoning.", d60: "English + GA + daily typing.", d90: "Full CBT mocks." },
    mockQuestions: [
      { q: "What is the minimum educational qualification for SSC CHSL?", options: ["10th pass", "12th pass (HSC)", "Graduation", "Postgraduation"], answer: 1, explanation: "SSC CHSL is a 10+2 (Class 12) level examination." }
    ],
    officialLinks: [{ label: "SSC Official Website", url: "https://ssc.gov.in/" }],
    faqs: [
      { q: "Is typing test mandatory for LDC/JSA?", qTa: "LDC/JSA பணிக்கு தட்டச்சுத் தேர்வு கட்டாயமா?", a: "Yes, qualifying the typing test is mandatory.", aTa: "ஆம், கட்டாயம்." }
    ]
  },

  {
    examId: "ssc-mts",
    slug: "ssc-mts",
    examName: "SSC MTS & Havaldar (10th Level)",
    examNameTa: "SSC MTS & ஹவால்தார் (10ஆம் வகுப்பு நிலை)",
    shortTag: "SSC",
    authority: "Staff Selection Commission (SSC)",
    category: "Central Government",
    subCategory: "SSC",
    qualifications: ["10th", "12th", "iti"],
    qualificationSummary: "Matriculation (Class 10 / SSLC pass) from a recognised board.",
    qualificationSummaryTa: "10ஆம் வகுப்பு (SSLC) தேர்ச்சி.",
    ageRules: "18–25 or 18–27 years depending on post/department, with statutory relaxations.",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest Notification",
    examDate: "As per SSC Exam Calendar",
    lastVerified: "2026-12-31",
    purpose: "Recruitment for Multi-Tasking (Non-Technical) Staff and Havaldar (CBIC & CBN) across Central Government offices.",
    purposeTa: "மத்திய அரசு அலுவலகங்களில் பல்திறன் பணியாளர் (MTS) மற்றும் ஹவால்தார் பணியிடங்கள்.",
    posts: [
      { title: "Multi-Tasking Staff (MTS)", dept: "Central Ministries", note: "10th pass." },
      { title: "Havaldar", dept: "CBIC & CBN", note: "10th pass + PET/PST." }
    ],
    examPattern: [
      { stage: "Session I (Maths & Reasoning — Qualifying)", questions: "40", marks: "120", duration: "45 Min", language: "Incl. Tamil", negative: "No" },
      { stage: "Session II (General Awareness & English — Merit)", questions: "50", marks: "150", duration: "45 Min", language: "Incl. Tamil (for GA)", negative: "Yes (1 mark)" }
    ],
    patternNote: "Final merit for MTS is based on Session II only. Havaldar candidates must also clear PET/PST.",
    syllabus: [
      { title: "Core Areas", topics: ["Numerical & Mathematical Ability, Reasoning, General Awareness, English Language & Comprehension"] }
    ],
    selectionProcess: ["Computer Based Examination (Session I & II)", "PET/PST (Havaldar only)", "Document Verification"],
    salary: { level: "Pay Level 1 (7th CPC)", note: "Plus DA, HRA, TA as applicable." },
    previousPapers: [{ year: "SSC Portal", url: "https://ssc.gov.in/", note: "Official notices." }],
    studyMaterials: ["Samacheer/NCERT 6–10 Maths & GK", "Basic English Vocabulary"],
    prepPlan: { d30: "GA + English core.", d60: "Session I practice + revision.", d90: "Timed CBT mocks." },
    mockQuestions: [
      { q: "Is there negative marking in SSC MTS Session I?", options: ["Yes, 1 mark", "Yes, 0.50 mark", "No negative marking", "Yes, 2 marks"], answer: 2, explanation: "Session I has no negative marking; Session II carries negative marking of 1 mark per wrong answer." }
    ],
    officialLinks: [{ label: "SSC Official Website", url: "https://ssc.gov.in/" }],
    faqs: [
      { q: "Can I write SSC MTS in Tamil?", qTa: "SSC MTS தேர்வை தமிழில் எழுதலாமா?", a: "Yes, SSC MTS CBT is conducted in Hindi, English, and 13 regional languages including Tamil (except the English language section).", aTa: "ஆம், ஆங்கிலப் பகுதியைத் தவிர தமிழில் எழுதலாம்." }
    ]
  },

  {
    examId: "rrb-ntpc",
    slug: "rrb-ntpc",
    examName: "RRB NTPC (Graduate & Undergraduate)",
    examNameTa: "RRB NTPC (பட்டதாரி & 12ஆம் வகுப்பு நிலை)",
    shortTag: "Railway",
    authority: "Railway Recruitment Boards (RRB Chennai for TN)",
    category: "Railway",
    subCategory: "RRB",
    qualifications: ["12th", "degree", "pg"],
    qualificationSummary: "Undergraduate posts (e.g., Commercial cum Ticket Clerk, Junior Clerk): Class 12. Graduate posts (e.g., Station Master, Goods Train Manager): Any recognised degree.",
    qualificationSummaryTa: "இளநிலை பணிகளுக்கு 12ஆம் வகுப்பு; பட்டதாரி பணிகளுக்கு அங்கீகரிக்கப்பட்ட பட்டம்.",
    ageRules: "Post-level age limits apply (verify exact notification on RRB Chennai / regional RRB portal).",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest CEN Notification",
    examDate: "As per RRB Schedule",
    lastVerified: "2026-12-31",
    purpose: "Recruitment to Non-Technical Popular Categories (NTPC) across Indian Railways zones including Southern Railway (RRB Chennai).",
    purposeTa: "இந்திய ரயில்வேயில் (RRB சென்னை உட்பட) தொழில்நுட்பம் அல்லாத முக்கியப் பணியிடங்கள்.",
    posts: [
      { title: "Station Master / Goods Train Manager", dept: "Indian Railways (Graduate)", note: "Any degree + CBAT for SM." },
      { title: "Commercial cum Ticket Clerk / Junior Clerk", dept: "Indian Railways (12th)", note: "12th pass." }
    ],
    examPattern: [
      { stage: "CBT-1 (Screening)", questions: "100", marks: "100", duration: "90 Min", language: "Incl. Tamil", negative: "Yes (1/3rd)" },
      { stage: "CBT-2 (Merit)", questions: "120", marks: "120", duration: "90 Min", language: "Incl. Tamil", negative: "Yes (1/3rd)" },
      { stage: "CBAT / Typing Skill Test", questions: "Post-specific", marks: "Qualifying / Weightage", duration: "—", language: "—", negative: "—" }
    ],
    patternNote: "Subjects: General Awareness, Mathematics, General Intelligence & Reasoning.",
    syllabus: [
      { title: "Mathematics & Reasoning", topics: ["Number System, Decimals, Percentages, Ratio, Time & Work, SI/CI, Geometry", "Analogies, Series, Coding, Syllogism, Venn Diagrams, Data Sufficiency"] },
      { title: "General Awareness", topics: ["Current Events, Indian History & Freedom Struggle, Polity, Geography, Economy, General Science, Railways Facts"] }
    ],
    selectionProcess: ["CBT-1", "CBT-2", "CBAT (Station Master) / Typing Test (Clerk posts)", "Document Verification & Medical Exam"],
    salary: { level: "Pay Level 2 to Level 6 (7th CPC)", note: "Plus Railway allowances as applicable." },
    previousPapers: [{ year: "RRB Chennai Portal", url: "https://www.rrbchennai.gov.in/", note: "Official CEN notifications for Tamil Nadu candidates." }],
    studyMaterials: ["NCERT Science & Maths (6–10)", "R.S. Aggarwal Reasoning & Aptitude", "Current Affairs"],
    prepPlan: { d30: "Complete Maths & Reasoning basics.", d60: "General Science & GA revision.", d90: "Timed CBT-1 & CBT-2 mocks." },
    mockQuestions: [
      { q: "Which regional RRB portal serves Tamil Nadu candidates?", options: ["RRB Mumbai", "RRB Chennai", "RRB Kolkata", "RRB Bhopal"], answer: 1, explanation: "RRB Chennai (rrbchennai.gov.in) is the official regional board serving Tamil Nadu." }
    ],
    officialLinks: [
      { label: "RRB Chennai Official Website", url: "https://www.rrbchennai.gov.in/" },
      { label: "Indian Railways Portal", url: "https://indianrailways.gov.in/" }
    ],
    faqs: [
      { q: "Can I write RRB NTPC in Tamil?", qTa: "RRB NTPC தேர்வை தமிழில் எழுதலாமா?", a: "Yes. RRB NTPC CBT is offered in Tamil along with English, Hindi, and other scheduled languages.", aTa: "ஆம், தமிழில் எழுதலாம்." }
    ]
  },

  {
    examId: "rrb-alp",
    slug: "rrb-alp",
    examName: "RRB ALP (Assistant Loco Pilot)",
    examNameTa: "RRB உதவி லோகோ பைலட் (ALP)",
    shortTag: "Railway",
    authority: "Railway Recruitment Boards (RRB Chennai)",
    category: "Railway",
    subCategory: "RRB",
    qualifications: ["10th", "iti", "diploma", "subject-ug"],
    qualificationSummary: "Matriculation / SSLC + ITI (NCVT/SCVT) in notified trade OR Diploma / Degree in Mechanical, Electrical, Electronics, or Automobile Engineering.",
    qualificationSummaryTa: "10ஆம் வகுப்பு + குறிப்பிட்ட ITI சான்றிதழ் அல்லது பொறியியல் டிப்ளமோ/பட்டம்.",
    ageRules: "Verify exact age block and medical category (A-1 vision standard) in the latest CEN notification.",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest CEN Notification",
    examDate: "As per RRB Schedule",
    lastVerified: "2026-12-31",
    purpose: "Recruitment of Assistant Loco Pilots across Indian Railways.",
    purposeTa: "இந்திய ரயில்வேயில் உதவி லோகோ பைலட் நேரடி ஆட்சேர்ப்பு.",
    posts: [{ title: "Assistant Loco Pilot (ALP)", dept: "Indian Railways", note: "A-1 Medical fitness mandatory." }],
    examPattern: [
      { stage: "CBT-1 (Screening)", questions: "75", marks: "75", duration: "60 Min", language: "Incl. Tamil", negative: "Yes (1/3rd)" },
      { stage: "CBT-2 Part A (Merit)", questions: "100", marks: "100", duration: "90 Min", language: "Incl. Tamil", negative: "Yes (1/3rd)" },
      { stage: "CBT-2 Part B (Relevant Trade — Qualifying 35%)", questions: "75", marks: "75", duration: "60 Min", language: "Incl. Tamil", negative: "Yes (1/3rd)" },
      { stage: "CBAT (Computer Based Aptitude Test)", questions: "5 Batteries", marks: "Qualifying + 30% Merit", duration: "—", language: "English/Hindi", negative: "No" }
    ],
    patternNote: "Final merit combines CBT-2 Part A (70%) + CBAT (30%).",
    syllabus: [
      { title: "Basic Science & Engineering", topics: ["Units, Measurements, Mass/Weight/Density, Work/Power/Energy, Heat & Temperature, Basic Electricity, Engineering Drawing"] },
      { title: "Relevant Trade (Part B)", topics: ["ITI trade-level syllabus selected during application."] }
    ],
    selectionProcess: ["CBT-1", "CBT-2 (Part A & B)", "CBAT", "Document Verification & A-1 Medical Exam"],
    salary: { level: "Pay Level 2 (7th CPC) + Running Allowance", note: "Running allowance applies per railway rules." },
    previousPapers: [{ year: "RRB Chennai", url: "https://www.rrbchennai.gov.in/", note: "Official CEN notices." }],
    studyMaterials: ["Basic Science & Engineering Notes", "ITI Trade Textbooks", "Psycho/CBAT practice tests"],
    prepPlan: { d30: "Maths, Reasoning & General Science.", d60: "Basic Science & Engineering + Trade.", d90: "CBT mocks + CBAT practice." },
    mockQuestions: [
      { q: "Which medical standard is required for RRB ALP?", options: ["A-1", "B-2", "C-1", "C-2"], answer: 0, explanation: "Strict A-1 medical fitness (including 6/6 vision without glasses) is required for Assistant Loco Pilot." }
    ],
    officialLinks: [{ label: "RRB Chennai", url: "https://www.rrbchennai.gov.in/" }],
    faqs: [
      { q: "Are spectacles allowed for RRB ALP?", qTa: "RRB ALP பணிக்கு கண்ணாடி அணிந்தவர்கள் தகுதியா?", a: "No. Candidates must meet A-1 visual standards without glasses.", aTa: "இல்லை, கண்ணாடி இன்றி A-1 பார்வைத் தகுதி அவசியம்." }
    ]
  },

  {
    examId: "rrb-group-d",
    slug: "rrb-group-d",
    examName: "RRB Level-1 / Group D",
    examNameTa: "RRB நிலை-1 / குரூப் D",
    shortTag: "Railway",
    authority: "Railway Recruitment Boards (RRB / RRC)",
    category: "Railway",
    subCategory: "RRB",
    qualifications: ["10th", "iti"],
    qualificationSummary: "10th pass (OR ITI / National Apprenticeship Certificate as specified in the latest CEN notification).",
    qualificationSummaryTa: "10ஆம் வகுப்பு தேர்ச்சி (அல்லது அறிவிக்கையில் உள்ளபடி ITI / NAC).",
    ageRules: "Verify exact age block in the latest official notification.",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest CEN Notification",
    examDate: "As per RRB Schedule",
    lastVerified: "2026-12-31",
    purpose: "Recruitment for Track Maintainer Grade-IV, Helper/Assistant in various technical departments, and Pointsman.",
    purposeTa: "ரயில்வேயில் டிராக் மெயின்டெய்னர், ஹெல்பர், பாயிண்ட்ஸ்மேன் உள்ளிட்ட நிலை-1 பணியிடங்கள்.",
    posts: [
      { title: "Track Maintainer Grade-IV / Helper / Pointsman", dept: "Indian Railways", note: "10th pass / ITI + PET." }
    ],
    examPattern: [
      { stage: "CBT", questions: "100", marks: "100", duration: "90 Min", language: "Incl. Tamil", negative: "Yes (1/3rd)" },
      { stage: "Physical Efficiency Test (PET)", questions: "Qualifying", marks: "Qualifying", duration: "—", language: "—", negative: "—" }
    ],
    patternNote: "Subjects: General Science (25), Mathematics (25), General Intelligence & Reasoning (30), GA & Current Affairs (20).",
    syllabus: [
      { title: "Core Subjects", topics: ["10th standard NCERT Physics, Chemistry, Life Sciences", "Arithmetic, Reasoning, Current Affairs"] }
    ],
    selectionProcess: ["CBT", "Physical Efficiency Test (PET)", "Document Verification & Medical Exam"],
    salary: { level: "Pay Level 1 (7th CPC)", note: "Plus Railway allowances." },
    previousPapers: [{ year: "RRB Chennai", url: "https://www.rrbchennai.gov.in/", note: "Official portal." }],
    studyMaterials: ["NCERT Science 9 & 10", "Basic Maths & Reasoning"],
    prepPlan: { d30: "NCERT Science + Maths basics.", d60: "Reasoning + GA.", d90: "Timed mocks + running practice." },
    mockQuestions: [
      { q: "How many questions are asked in the RRB Level-1 (Group D) CBT?", options: ["75", "100", "120", "150"], answer: 1, explanation: "The CBT consists of 100 objective questions for 100 marks." }
    ],
    officialLinks: [{ label: "RRB Chennai", url: "https://www.rrbchennai.gov.in/" }],
    faqs: [
      { q: "Is PET mandatory for RRB Group D?", qTa: "குரூப் D பணிக்கு உடல் தகுதித் தேர்வு (PET) கட்டாயமா?", a: "Yes, except for exempted categories such as PwBD.", aTa: "ஆம், மாற்றுத்திறனாளிகள் தவிர அனைவருக்கும் கட்டாயம்." }
    ]
  },

  // ===================== PHASE 4: BANKING, DEFENCE, TEACHING =====================
  {
    examId: "ibps-po",
    slug: "ibps-po",
    examName: "IBPS PO / MT",
    examNameTa: "IBPS வங்கி அதிகாரிகள் (PO / MT)",
    shortTag: "Banking",
    authority: "Institute of Banking Personnel Selection (IBPS)",
    category: "Banking",
    subCategory: "IBPS",
    qualifications: ["degree", "pg"],
    qualificationSummary: "Any recognised Bachelor's Degree in any discipline + basic computer literacy.",
    qualificationSummaryTa: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகப் பட்டம்.",
    ageRules: "20 to 30 years (general category) with statutory relaxations for OBC/SC/ST/PwBD.",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest CRP PO/MT Notice",
    examDate: "As per IBPS Annual Calendar",
    lastVerified: "2026-12-31",
    purpose: "Recruitment of Probationary Officers / Management Trainees across participating Public Sector Banks.",
    purposeTa: "பொதுத் துறை வங்கிகளில் நன்னடத்தை அதிகாரி (PO) நேரடி நியமனம்.",
    posts: [{ title: "Probationary Officer / Management Trainee", dept: "Participating PSBs", note: "Any recognised degree." }],
    examPattern: [
      { stage: "Prelims (CBT)", questions: "100", marks: "100", duration: "60 Min (Sectional)", language: "English & Hindi", negative: "Yes (0.25)" },
      { stage: "Mains (Objective + Descriptive)", questions: "155 + 2 Essay/Letter", marks: "200 + 25", duration: "3h + 30m", language: "English & Hindi", negative: "Yes (0.25)" },
      { stage: "Interview", questions: "Oral", marks: "100", duration: "—", language: "English / Hindi", negative: "—" }
    ],
    patternNote: "Final selection ratio is 80:20 (Mains : Interview).",
    syllabus: [
      { title: "Core Sections", topics: ["Reasoning & Computer Aptitude, Data Analysis & Interpretation, English Language, General/Economy/Banking Awareness"] }
    ],
    selectionProcess: ["Preliminary Exam", "Main Exam (Obj + Desc)", "Common Interview", "Provisional Allotment"],
    salary: { level: "Bipartite Settlement Scale (JMGS-I)", note: "Basic pay + DA, HRA/Lease, Special Allowance per bank rules." },
    previousPapers: [{ year: "IBPS Official Portal", url: "https://www.ibps.in/", note: "Official calendar & notifications." }],
    studyMaterials: ["Data Interpretation & Puzzles workbooks", "Banking & Financial Awareness monthly capsule", "Editorial reading"],
    prepPlan: { d30: "Speed Maths, DI & Puzzles.", d60: "Mains level Reasoning + Banking Awareness.", d90: "Daily timed Prelims/Mains mocks + Interview prep." },
    mockQuestions: [
      { q: "What is the weightage ratio of Mains to Interview in IBPS PO final selection?", options: ["50:50", "60:40", "70:30", "80:20"], answer: 3, explanation: "IBPS PO final merit is calculated in the 80:20 ratio (Mains:Interview)." }
    ],
    officialLinks: [{ label: "IBPS Official Website", url: "https://www.ibps.in/" }],
    faqs: [
      { q: "Is there sectional timing in IBPS PO Prelims?", qTa: "IBPS PO Prelims-இல் பகுதிவாரியாக நேரக் கட்டுப்பாடு உள்ளதா?", a: "Yes, 20 minutes per section (English, Quant, Reasoning).", aTa: "ஆம், ஒவ்வொரு பகுதிக்கும் 20 நிமிடங்கள்." }
    ]
  },

  {
    examId: "sbi-po",
    slug: "sbi-po",
    examName: "SBI Probationary Officer (PO)",
    examNameTa: "SBI வங்கி அதிகாரி (PO)",
    shortTag: "Banking",
    authority: "State Bank of India (SBI)",
    category: "Banking",
    subCategory: "SBI",
    qualifications: ["degree", "pg"],
    qualificationSummary: "Any recognised Bachelor's Degree (final year students may apply provisionally subject to notification rules).",
    qualificationSummaryTa: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகப் பட்டம்.",
    ageRules: "21 to 30 years (general category) with statutory relaxations.",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Latest SBI Careers Notice",
    examDate: "Awaiting Notification",
    lastVerified: "2026-12-31",
    purpose: "Recruitment of Probationary Officers for State Bank of India branches nationwide.",
    purposeTa: "பாரத ஸ்டேட் வங்கியில் (SBI) PO அதிகாரி நேரடி ஆட்சேர்ப்பு.",
    posts: [{ title: "Probationary Officer (PO)", dept: "State Bank of India", note: "Any recognised degree." }],
    examPattern: [
      { stage: "Phase I — Prelims", questions: "100", marks: "100", duration: "60 Min", language: "English & Hindi", negative: "Yes (0.25)" },
      { stage: "Phase II — Mains (Obj + Desc)", questions: "155 + Desc", marks: "200 + 50", duration: "3h + 30m", language: "English & Hindi", negative: "Yes (0.25)" },
      { stage: "Phase III — Psychometric Test, Group Exercise & Interview", questions: "GD/PI", marks: "50", duration: "—", language: "English / Hindi", negative: "—" }
    ],
    patternNote: "Mains + Phase III are normalized to 100 marks (75:25 ratio).",
    syllabus: [
      { title: "Core Sections", topics: ["Reasoning & Computer Aptitude, Data Analysis & Interpretation, General/Economy/Banking Awareness, English Language"] }
    ],
    selectionProcess: ["Prelims", "Mains", "Psychometric Test + Group Exercise + Interview"],
    salary: { level: "SBI Officer Scale (JMGS-I)", note: "Attractive allowances & lease benefits per SBI rules." },
    previousPapers: [{ year: "SBI Careers", url: "https://sbi.bank.in/web/careers", note: "Official recruitment portal." }],
    studyMaterials: ["High-level DI & Puzzles", "RBI & Financial Awareness", "English Editorial & Essay practice"],
    prepPlan: { d30: "Prelims speed & accuracy.", d60: "Mains DI/Puzzles + Descriptive writing.", d90: "Mock GD/PI & current banking issues." },
    mockQuestions: [
      { q: "Does SBI PO include a Group Exercise & Psychometric Test in Phase III?", options: ["No", "Yes", "Only for internal candidates", "Only written essay"], answer: 1, explanation: "Phase III of SBI PO includes a Psychometric Test, Group Exercise, and Personal Interview." }
    ],
    officialLinks: [{ label: "SBI Careers Portal", url: "https://sbi.bank.in/web/careers" }],
    faqs: [
      { q: "Is there a cap on attempts in SBI PO?", qTa: "SBI PO தேர்வில் முயற்சி எண்ணிக்கை வரம்பு உள்ளதா?", a: "Yes, attempt limits apply category-wise (e.g., General category has a maximum attempt limit). Verify the latest notification.", aTa: "ஆம், வகுப்புவாரியாக முயற்சி வரம்பு உள்ளது." }
    ]
  },

  {
    examId: "rbi-grade-b",
    slug: "rbi-grade-b",
    examName: "RBI Grade B Officer",
    examNameTa: "RBI கிரேடு B அதிகாரி",
    shortTag: "Banking",
    authority: "Reserve Bank of India (RBI)",
    category: "Banking",
    subCategory: "RBI",
    qualifications: ["degree", "pg", "professional"],
    qualificationSummary: "Graduation with minimum prescribed percentage (typically 60% general, 50% SC/ST/PwBD) OR PG for General stream; specialised degrees for DEPR/DSIM.",
    qualificationSummaryTa: "அறிவிக்கப்பட்ட குறைந்தபட்ச சதவீதத்துடன் பட்டம் (DEPR/DSIM-க்கு சிறப்புப் பட்டம்).",
    ageRules: "21 to 30 years (with relaxations for M.Phil/Ph.D and reserved categories).",
    featured: false,
    popular: false,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check RBI Opportunities Portal",
    examDate: "Awaiting Notification",
    lastVerified: "2026-12-31",
    purpose: "Recruitment of Officers in Grade 'B' (DR) — General, DEPR, and DSIM in the Reserve Bank of India.",
    purposeTa: "இந்திய ரிசர்வ் வங்கியில் (RBI) கிரேடு B அதிகாரிகள் நியமனம்.",
    posts: [{ title: "Officer in Grade 'B' (General / DEPR / DSIM)", dept: "Reserve Bank of India", note: "Merit-based central bank cadre." }],
    examPattern: [
      { stage: "Phase I (Objective)", questions: "200", marks: "200", duration: "120 Min", language: "English & Hindi", negative: "Yes (0.25)" },
      { stage: "Phase II (ESI + Finance & Management + English Writing)", questions: "Obj + Desc", marks: "300", duration: "3 Papers", language: "English & Hindi", negative: "Yes" },
      { stage: "Interview", questions: "Oral", marks: "75", duration: "—", language: "English / Hindi", negative: "—" }
    ],
    patternNote: "Economic & Social Issues (ESI) and Finance & Management (FM) are core Phase II pillars.",
    syllabus: [
      { title: "Phase II Core", topics: ["Economic & Social Issues (Indian Economy, Growth, Globalization)", "Finance & Management (Financial System, Ethics, Corporate Governance)", "English Writing Skills"] }
    ],
    selectionProcess: ["Phase I Exam", "Phase II Exam", "Psychometric Test & Interview"],
    salary: { level: "RBI Grade B Pay Scale", note: "Central bank perks and allowances apply." },
    previousPapers: [{ year: "RBI Opportunities", url: "https://opportunities.rbi.org.in/", note: "Official notifications portal." }],
    studyMaterials: ["Indian Economy (Ramesh Singh / Economic Survey)", "RBI Reports & PIB Summaries", "Principles of Management"],
    prepPlan: { d30: "Phase I GA + Quant/Reasoning.", d60: "ESI + Finance & Management notes.", d90: "Descriptive writing + RBI reports revision." },
    mockQuestions: [
      { q: "Which portal publishes official RBI Grade B notifications?", options: ["ssc.gov.in", "opportunities.rbi.org.in", "tnpsc.gov.in", "ctet.nic.in"], answer: 1, explanation: "RBI publishes all official vacancies on opportunities.rbi.org.in." }
    ],
    officialLinks: [{ label: "RBI Opportunities Portal", url: "https://opportunities.rbi.org.in/" }],
    faqs: [
      { q: "Is there a minimum percentage required in Graduation for RBI Grade B?", qTa: "RBI கிரேடு B-க்கு பட்டப்படிப்பில் குறைந்தபட்ச சதவீதம் தேவையா?", a: "Yes, minimum percentage criteria apply as notified by RBI.", aTa: "ஆம், RBI அறிவிக்கையின்படி குறைந்தபட்ச மதிப்பெண் சதவீதம் தேவை." }
    ]
  },

  {
    examId: "army-agniveer",
    slug: "army-agniveer",
    examName: "Indian Army Agniveer",
    examNameTa: "இந்திய ராணுவம் அக்னிவீர்",
    shortTag: "Defence",
    authority: "Indian Army (Agnipath Scheme)",
    category: "Defence",
    subCategory: "Army",
    qualifications: ["10th", "12th", "iti"],
    qualificationSummary: "Category-specific: Agniveer GD (10th), Technical/Clerk (12th with Science/Maths/English rules), Tradesman (8th/10th).",
    qualificationSummaryTa: "பிரிவு வாரியாக 10ஆம் வகுப்பு / 12ஆம் வகுப்பு / ITI.",
    ageRules: "17.5 to 21 years (strict DOB block per official rally notification).",
    featured: true,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check Join Indian Army Portal",
    examDate: "As per ARO Rally Schedule",
    lastVerified: "2026-12-31",
    purpose: "4-year engagement under the Agnipath Scheme (distinct from permanent commissioned officer entries like NDA/CDS).",
    purposeTa: "அக்னிபாத் திட்டத்தின் கீழ் 4 ஆண்டுகால ராணுவ சேவை.",
    posts: [
      { title: "Agniveer General Duty (GD)", dept: "Indian Army", note: "10th pass with required aggregate." },
      { title: "Agniveer Technical / Clerk / Store Keeper", dept: "Indian Army", note: "12th pass with subject requirements." }
    ],
    examPattern: [
      { stage: "Phase I — Online CEE (Common Entrance Exam)", questions: "50 (GD/Tech/Clerk)", marks: "100 / 200", duration: "60 Min", language: "Incl. Tamil", negative: "Yes (0.25)" },
      { stage: "Phase II — Recruitment Rally (PFT + PMT + Medical)", questions: "Physical", marks: "Qualifying / Bonus", duration: "—", language: "—", negative: "—" }
    ],
    patternNote: "Agniveer is a 4-year short-term service scheme; up to 25% may be enrolled into regular cadre subject to service rules.",
    syllabus: [
      { title: "CEE Subjects", topics: ["General Knowledge, General Science, Mathematics, Logical Reasoning (and Physics/Chemistry/English for Technical/Clerk)"] }
    ],
    selectionProcess: ["Online Common Entrance Exam (CEE)", "Physical Fitness Test (1.6 km run, pull-ups, etc.)", "Medical Examination & Document Verification"],
    salary: { level: "Agnipath Fixed Package + Seva Nidhi", note: "4-year service terms as notified by Ministry of Defence." },
    previousPapers: [{ year: "Join Indian Army", url: "https://joinindianarmy.nic.in/", note: "Official portal." }],
    studyMaterials: ["NCERT 8–10 Science & Maths", "Daily 1.6 km running training"],
    prepPlan: { d30: "CEE basics + running stamina.", d60: "Mock CEE + pull-ups & jump drills.", d90: "Full CEE & physical mock trials." },
    mockQuestions: [
      { q: "What is the initial service duration under the Agniveer scheme?", options: ["2 years", "4 years", "10 years", "Permanent commission"], answer: 1, explanation: "Agniveers are enrolled for a 4-year term under the Agnipath Scheme." }
    ],
    officialLinks: [{ label: "Join Indian Army", url: "https://joinindianarmy.nic.in/" }],
    faqs: [
      { q: "Is Agniveer a permanent officer entry?", qTa: "அக்னிவீர் ஒரு நிரந்தர அதிகாரி பதவியா?", a: "No. Officer entries like NDA and CDS are distinct commissioned officer pathways.", aTa: "இல்லை." }
    ]
  },

  {
    examId: "upsc-nda",
    slug: "upsc-nda",
    examName: "UPSC NDA & NA Examination",
    examNameTa: "UPSC NDA & NA (தேசிய பாதுகாப்பு அகாடமி)",
    shortTag: "Defence",
    authority: "Union Public Service Commission (UPSC)",
    category: "Defence",
    subCategory: "Defence",
    qualifications: ["12th"],
    qualificationSummary: "Army Wing: 12th pass. Air Force & Naval Wings: 12th pass with Physics, Chemistry & Mathematics.",
    qualificationSummaryTa: "ராணுவப் பிரிவு: 12ஆம் வகுப்பு. விமானம்/கடற்படை: இயற்பியல், வேதியியல், கணிதத்துடன் 12ஆம் வகுப்பு.",
    ageRules: "Unmarried male and female candidates within the exact DOB block specified by UPSC (approx. 16.5 to 19.5 years).",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check UPSC Calendar (Twice a Year)",
    examDate: "As per UPSC Annual Calendar",
    lastVerified: "2026-12-31",
    purpose: "Commissioned Officer entry into the Indian Army, Navy, and Air Force through the National Defence Academy.",
    purposeTa: "ராணுவம், கடற்படை மற்றும் விமானப்படையில் நிரந்தர அதிகாரிப் பணி.",
    posts: [{ title: "Officer Cadet (Army / Navy / Air Force)", dept: "Armed Forces", note: "Permanent Commission pathway." }],
    examPattern: [
      { stage: "Mathematics", questions: "120", marks: "300", duration: "2.5 Hours", language: "English & Hindi", negative: "Yes (1/3rd)" },
      { stage: "General Ability Test (GAT)", questions: "150", marks: "600", duration: "2.5 Hours", language: "English & Hindi", negative: "Yes (1/3rd)" },
      { stage: "SSB Interview", questions: "5-Day Assessment", marks: "900", duration: "5 Days", language: "English", negative: "—" }
    ],
    patternNote: "Final merit is out of 1800 marks (Written 900 + SSB 900).",
    syllabus: [
      { title: "Mathematics & GAT", topics: ["Class 11–12 Algebra, Matrices, Trigonometry, Calculus, Vectors", "English (200 marks), Physics, Chemistry, General Science, History, Geography, Current Events"] }
    ],
    selectionProcess: ["UPSC Written Exam", "5-Day SSB Interview", "Medical Board"],
    salary: { level: "Stipend during training, Level 10 upon commissioning", note: "Plus military service pay & allowances." },
    previousPapers: [{ year: "UPSC Archive", url: "https://www.upsc.gov.in/examinations/previous-question-papers", note: "Official NDA papers." }],
    studyMaterials: ["NCERT Classes 11–12 Maths & Physics", "SSB Officer Like Qualities (OLQ) prep"],
    prepPlan: { d30: "NCERT Maths formulas + English.", d60: "Physics/Chemistry + GK.", d90: "Past NDA papers + SSB intro." },
    mockQuestions: [
      { q: "Are Physics and Mathematics required for the NDA Air Force wing?", options: ["No", "Yes", "Only Biology", "Only Commerce"], answer: 1, explanation: "Air Force and Naval wings require 12th pass with Physics, Chemistry, and Mathematics." }
    ],
    officialLinks: [{ label: "UPSC Official Website", url: "https://www.upsc.gov.in/" }],
    faqs: [
      { q: "Are female candidates eligible for NDA?", qTa: "பெண் விண்ணப்பதாரர்கள் NDA-விற்கு தகுதியா?", a: "Yes, eligible unmarried female candidates can apply for NDA.", aTa: "ஆம், தகுதியான பெண்கள் விண்ணப்பிக்கலாம்." }
    ]
  },

  {
    examId: "ctet",
    slug: "ctet",
    examName: "CTET (Central Teacher Eligibility Test)",
    examNameTa: "CTET (மத்திய ஆசிரியர் தகுதித் தேர்வு)",
    shortTag: "Teaching",
    authority: "Central Board of Secondary Education (CBSE)",
    category: "Teaching",
    subCategory: "CTET",
    qualifications: ["12th", "diploma", "subject-ug", "professional"],
    qualificationSummary: "D.El.Ed / B.Ed / prescribed teacher-training qualification per NCTE rules for Paper I (Classes 1–5) & Paper II (Classes 6–8).",
    qualificationSummaryTa: "NCTE விதிகளின்படி D.El.Ed / B.Ed / ஆசிரியர் பயிற்சி தகுதி.",
    ageRules: "No upper age limit for taking CTET itself (recruitment age limits apply separately in KVS/NVS).",
    featured: false,
    popular: true,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Eligibility Test (Not a Direct Job)",
    examDate: "Awaiting Notification",
    lastVerified: "2026-12-31",
    purpose: "Central eligibility certificate required to apply for teacher vacancies in KVS, NVS, and Central Government schools. Does NOT guarantee appointment.",
    purposeTa: "KVS, NVS போன்ற மத்திய அரசுப் பள்ளிகளில் ஆசிரியர் பணிக்கு விண்ணப்பிப்பதற்கான தகுதித் தேர்வு.",
    posts: [
      { title: "Primary Teacher Eligibility (Paper I)", dept: "Classes 1–5", note: "Eligibility test." },
      { title: "Elementary Teacher Eligibility (Paper II)", dept: "Classes 6–8", note: "Eligibility test." }
    ],
    examPattern: [
      { stage: "Paper I / Paper II", questions: "150", marks: "150", duration: "2.5 Hours", language: "English, Hindi & Selected Languages", negative: "No" }
    ],
    patternNote: "Generally conducted twice a year by CBSE.",
    syllabus: [
      { title: "Core Areas", topics: ["Child Development & Pedagogy (30), Language I (30), Language II (30), Maths/EVS or Maths+Science / Social Studies (60)"] }
    ],
    selectionProcess: ["Written Exam", "Eligibility Certificate (Lifetime validity as notified)", "Separate KVS/NVS recruitment for jobs"],
    salary: { level: "Eligibility Certificate Only", note: "Salary applies after selection via KVS/NVS/other schools." },
    previousPapers: [{ year: "CTET Official Portal", url: "https://ctet.nic.in/", note: "Official information bulletin." }],
    studyMaterials: ["NCERT Classes 1–8", "Child Development & Pedagogy notes"],
    prepPlan: { d30: "CDP theories + Language pedagogy.", d60: "NCERT content revision.", d90: "Timed 150-Q mocks." },
    mockQuestions: [
      { q: "Is there negative marking in CTET?", options: ["Yes, 0.25", "Yes, 1/3rd", "No negative marking", "Only in Paper II"], answer: 2, explanation: "CTET has no negative marking." }
    ],
    officialLinks: [{ label: "CTET Official Website", url: "https://ctet.nic.in/" }],
    faqs: [
      { q: "Does clearing CTET give a direct job in KVS?", qTa: "CTET தேர்ச்சி பெற்றால் KVS-இல் நேரடி வேலை கிடைக்குமா?", a: "No. You must apply and qualify in the separate KVS recruitment process.", aTa: "இல்லை, KVS தனி ஆட்சேர்ப்பு தேர்வில் தேர்ச்சி பெற வேண்டும்." }
    ]
  },

  {
    examId: "nabard-grade-a",
    slug: "nabard-grade-a",
    examName: "NABARD Grade A (Assistant Manager)",
    examNameTa: "NABARD கிரேடு A (உதவி மேலாளர்)",
    shortTag: "Insurance",
    authority: "National Bank for Agriculture and Rural Development (NABARD)",
    category: "Insurance & Finance",
    subCategory: "NABARD",
    qualifications: ["degree", "subject-ug", "pg"],
    qualificationSummary: "Bachelor's degree with minimum 60% marks (55% SC/ST/PwBD) for General stream; subject-specific degrees for specialist posts.",
    qualificationSummaryTa: "குறைந்தபட்சம் 60% மதிப்பெண்ணுடன் பட்டம் (தொழில்நுட்பப் பிரிவுக்கு சிறப்புப் பட்டம்).",
    ageRules: "21 to 30 years (general) with statutory relaxations.",
    featured: false,
    popular: false,
    notificationStatus: "Awaiting Official Notification",
    vacancies: "Check NABARD Official Portal",
    examDate: "Awaiting Notification",
    lastVerified: "2026-12-31",
    purpose: "Recruitment of Assistant Managers in Rural Development Banking Service (RDBS).",
    purposeTa: "நபார்டு வங்கியில் உதவி மேலாளர் நேரடி ஆட்சேர்ப்பு.",
    posts: [{ title: "Assistant Manager (Grade A — RDBS)", dept: "NABARD", note: "Development banking cadre." }],
    examPattern: [
      { stage: "Phase I (Prelims — Qualifying + Merit)", questions: "200", marks: "200", duration: "120 Min", language: "English & Hindi", negative: "Yes (0.25)" },
      { stage: "Phase II (Mains — Descriptive English + ESI & ARD)", questions: "Obj + Desc", marks: "200", duration: "2 Papers", language: "English & Hindi", negative: "Yes" },
      { stage: "Interview", questions: "Oral", marks: "50", duration: "—", language: "English / Hindi", negative: "—" }
    ],
    patternNote: "Agriculture & Rural Development (ARD) and Economic & Social Issues (ESI) are key merit sections in both Prelims & Mains.",
    syllabus: [
      { title: "Core Merit Sections", topics: ["Agriculture & Rural Development (ARD)", "Economic & Social Issues (ESI)", "Descriptive English"] }
    ],
    selectionProcess: ["Prelims", "Mains", "Interview"],
    salary: { level: "NABARD Grade A Pay Scale", note: "Subject to current regulatory bank rules." },
    previousPapers: [{ year: "NABARD Official Portal", url: "https://www.nabard.org/", note: "Official careers portal." }],
    studyMaterials: ["ARD & ESI standard notes", "Union Budget & Economic Survey", "RBI/NABARD Annual Reports"],
    prepPlan: { d30: "Prelims qualifying sections + ARD basics.", d60: "ESI + ARD deep dive.", d90: "Descriptive writing + mock interviews." },
    mockQuestions: [
      { q: "What does ARD stand for in the NABARD Grade A exam?", options: ["Advanced Reasoning Design", "Agriculture & Rural Development", "Annual Revenue Data", "Audit & Risk Division"], answer: 1, explanation: "ARD stands for Agriculture & Rural Development, a core merit paper in NABARD Grade A." }
    ],
    officialLinks: [{ label: "NABARD Official Website", url: "https://www.nabard.org/" }],
    faqs: [
      { q: "Is Agriculture degree mandatory for NABARD Grade A Generalist?", qTa: "NABARD கிரேடு A பொதுப் பிரிவுக்கு வேளாண்மைப் பட்டம் கட்டாயமா?", a: "No, graduates from any discipline meeting the percentage criteria can apply for the Generalist stream.", aTa: "இல்லை." }
    ]
  }
];

window.S2S_QUALIFICATIONS = [
  { id: "10th", icon: "📘", label: "Class 10 / SSLC", labelTa: "10ஆம் வகுப்பு / SSLC", desc: "TNPSC Gr 4, SSC MTS, RRB Group D, PC" },
  { id: "12th", icon: "📗", label: "Class 12 / HSC", labelTa: "12ஆம் வகுப்பு / HSC", desc: "SSC CHSL, NDA, RRB NTPC UG, Agniveer" },
  { id: "iti", icon: "🛠️", label: "ITI / Trade", labelTa: "ITI / தொழிற்பயிற்சி", desc: "RRB ALP, TNPSC CTS ITI, Group D" },
  { id: "diploma", icon: "📐", label: "Diploma", labelTa: "டிப்ளமோ", desc: "TNPSC CTS Diploma, RRB ALP, MRB" },
  { id: "degree", icon: "🎓", label: "Any Degree", labelTa: "பட்டப்படிப்பு", desc: "TNPSC Gr 1/2/2A, UPSC, SSC CGL, IBPS" },
  { id: "subject-ug", icon: "🔬", label: "Subject-Specific UG", labelTa: "துறைசார் பட்டம்", desc: "TNPSC CTS, TRB, MRB, NABARD" },
  { id: "pg", icon: "📚", label: "Postgraduate", labelTa: "முதுகலைப் பட்டம்", desc: "TRB PG Asst, RBI Gr B, UPSC, TNPSC" },
  { id: "professional", icon: "⚕️", label: "Professional (B.Ed/Nursing/Engg)", labelTa: "தொழில்முறைத் தகுதி", desc: "TNTET, PG Asst, MRB Nurse, CTS" }
];
