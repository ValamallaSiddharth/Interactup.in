const competitions = [
  {
    title: "Co-Founder Social Experiences Brand",
    category: "Startup challenge",
    status: "Open",
    statusClass: "status-open",
    summary: "Build a brand and experiences that bring people together in real life.",
    reward: "Build with a real founding team",
    details: "Bring your creativity and curiosity to a social experiences startup challenge. Work with a team to shape a brand, explore what people want, and turn a promising idea into an experience.",
    rules: ["Open to curious builders and creative thinkers.", "Share your interest through the application; the team will follow up with next steps.", "Selected participants will collaborate with the founding team."]
  },
  {
    title: "NEXUS National Hackathon",
    category: "Hackathon",
    status: "Open",
    statusClass: "status-open",
    summary: "Team up across campuses and turn a bold idea into a working solution.",
    reward: "National-stage recognition",
    details: "NEXUS brings student teams together to solve meaningful problems. Bring a mix of skills, build a prototype, and share your thinking with a national community.",
    rules: ["Apply as an individual or team.", "Be ready to collaborate and present your solution.", "Event format and schedule will be shared with registered participants."]
  },
  {
    title: "The Great Debate",
    category: "Debate",
    status: "Open",
    statusClass: "status-open",
    summary: "Make your case, listen closely, and challenge the room to think again.",
    reward: "Put your argument on the national stage",
    details: "A debate experience for people who enjoy a good question and a well-made case. Practice structured argument, active listening, and thinking on your feet.",
    rules: ["No prior debate experience is required.", "Participants will receive the format and topic details before the event.", "Respectful disagreement and evidence-led arguments are expected."]
  },
  {
    title: "Valuation Vanguard 2026",
    category: "Finance & strategy",
    status: "Coming soon",
    statusClass: "status-coming",
    summary: "Get hands-on with company valuation and make a case for your numbers.",
    reward: "Practice real-world financial analysis",
    details: "Valuation Vanguard is a practical challenge for learners interested in finance, business, and strategy. Explore a company, build a view, and explain the assumptions behind it.",
    rules: ["Registration details will be announced soon.", "A foundational interest in business or finance is helpful; formal experience is not required.", "Keep an eye on community announcements for the brief."]
  },
  {
    title: "Impromptu Debates",
    category: "Speaking & debate",
    status: "Open",
    statusClass: "status-open",
    summary: "Get a prompt, gather your thoughts, and make your point with confidence.",
    reward: "Build quick-thinking confidence",
    details: "A friendly format to practice clear thinking and spontaneous speaking. Show up, take a prompt, and learn by making your case.",
    rules: ["Open to first-timers and experienced speakers alike.", "Topics and format are shared at the session.", "The aim is practice, participation, and a thoughtful exchange."]
  },
  {
    title: "Connect Circle Wellness Mixer",
    category: "Community & wellness",
    status: "Open",
    statusClass: "status-open",
    summary: "Meet good people, share a little, and make space for a mindful pause.",
    reward: "A welcoming circle to reset and connect",
    details: "A low-pressure community gathering built around conversation, connection, and wellbeing. Come as you are and meet people beyond your usual circle.",
    rules: ["Everyone is welcome; sharing is always at your own comfort level.", "Be kind, listen with care, and respect others' privacy.", "Join details are shared after registration."]
  },
  {
    title: "Collaborative Soft Skills Casing Challenge",
    category: "Team challenge",
    status: "Open",
    statusClass: "status-open",
    summary: "Work through a people-first case together and make your next move count.",
    reward: "Strengthen teamwork and communication",
    details: "Solve a practical case collaboratively. Explore how teams communicate, structure a problem, and bring different perspectives into a shared recommendation.",
    rules: ["Apply individually; teams are formed for the challenge.", "No specialist background is needed.", "Participants will receive the case and submission details after registration."]
  }
];

const projects = [
  { title: "Mystery Audit", tag: "FIELD<br>NOTES", stats: [["45+ Cities", "Pan-India reach"], ["120+ Audits", "Completed"], ["Field & Remote", "Format"]], description: "Step into a customer's shoes, observe the details, and help brands understand the experiences they create.", perk: "Build observation, research, and reporting skills." },
  { title: "Fixed Asset Audit", tag: "ASSET<br>VERIFIED", stats: [["30+ Cities", "Active hubs"], ["85+ Sites", "Verified"], ["On-Ground", "Format"]], description: "Support structured, on-ground asset verification and learn how organizations keep track of what they own.", perk: "Get practical exposure to audit workflows." },
  { title: "Stock Audit", tag: "STOCK<br>CHECK", stats: [["40+ Cities", "Warehouses"], ["200+ SKUs", "Tracked daily"], ["Team Sprint", "Format"]], description: "Help teams verify inventory, capture what you find, and make operations clearer and more reliable.", perk: "Practice accuracy and real-world operations." },
  { title: "Pan-India Market & Youth Research", tag: "YOUTH<br>INSIGHTS", stats: [["45+ Cities", "Sampled"], ["6,000+", "Peer network"], ["Hybrid", "Format"]], description: "Listen to young people across India and turn local perspectives into insights that travel.", perk: "Develop research and insight-building skills." },
  { title: "Campus Activation", tag: "CAMPUS<br>LIVE", stats: [["45+ Campuses", "Partnered"], ["100% Free", "Student access"], ["On-Campus", "Format"]], description: "Bring people together on campus through engaging experiences, student communities, and thoughtful activations.", perk: "Make an idea happen in your own campus." },
  { title: "Corporate Collaborations", tag: "CORP<br>LABS", stats: [["15+ Partners", "Active briefs"], ["Live Briefs", "Real teams"], ["Cohort", "Format"]], description: "Connect with organizations on collaborative opportunities and help bring purposeful ideas to life.", perk: "Explore partnerships and professional teamwork." }
];

const ecosystems = [
  { name: "Speaker Booth", icon: "◉", group: "Soft Skills & Stage", description: "A friendly space to practice speaking out loud." },
  { name: "Streak Arena", icon: "↗", group: "Soft Skills & Stage", description: "Build a little practice into your everyday." },
  { name: "The Great Debate", icon: "⌁", group: "Soft Skills & Stage", description: "Make your case and learn to listen well." },
  { name: "Impromptu Debates", icon: "✳", group: "Soft Skills & Stage", description: "Think on your feet and speak with clarity." },
  { name: "Soft Skills Casing", icon: "◇", group: "Soft Skills & Stage", description: "Solve practical cases together." },
  { name: "Finance & Valuation", icon: "₹", group: "Hard Skills & Careers", description: "Explore business, numbers, and strategy." },
  { name: "Career Readiness", icon: "↗", group: "Hard Skills & Careers", description: "Build confidence for your next opportunity." },
  { name: "Skill-Building Circles", icon: "⌘", group: "Hard Skills & Careers", description: "Learn collaboratively, one skill at a time." },
  { name: "Live Projects", icon: "▣", group: "Execution & Startups", description: "Get hands-on with real-world challenges." },
  { name: "Startup Experiences", icon: "✦", group: "Execution & Startups", description: "Help ideas and early teams take shape." },
  { name: "Campus Activations", icon: "⌂", group: "Execution & Startups", description: "Create experiences that bring campus to life." },
  { name: "Connect Circles", icon: "◎", group: "Wellness & Global", description: "Meet peers and find your people." },
  { name: "Wellness Mixers", icon: "☼", group: "Wellness & Global", description: "Pause, connect, and make room to recharge." }
];

const forms = [
  { title: "Speaker Booth & Streak Arena", description: "Start building your speaking confidence.", goals: ["stage"] },
  { title: "Debate & Public Speaking", description: "Practice structured and spontaneous speaking.", goals: ["stage"] },
  { title: "College Partnership", description: "Bring InteractUp experiences to your campus.", goals: ["college"] },
  { title: "Finance & Valuation Track", description: "Explore finance, business, and strategy.", goals: ["skills"] },
  { title: "Career Readiness Circle", description: "Build skills for your next opportunity.", goals: ["skills"] },
  { title: "Live Projects & Audits", description: "Get practical experience with project teams.", goals: ["projects"] },
  { title: "Startup & Co-Founder Experiences", description: "Work with people building new ideas.", goals: ["projects"] },
  { title: "Connect Circle & Wellness", description: "Meet peers in a welcoming community.", goals: ["wellness"] },
  { title: "National Core Committee", description: "Help grow the InteractUp community.", goals: ["wellness"] }
];

const goals = [
  { id: "stage", icon: "◉", label: "Conquer stage fear", heading: "Find your voice" },
  { id: "skills", icon: "✳", label: "Build hard skills & finance", heading: "Build practical skills" },
  { id: "projects", icon: "↗", label: "Join startups & live projects", heading: "Make something real" },
  { id: "wellness", icon: "◎", label: "Peer wellness & networking", heading: "Find your people" }
];

const audienceContent = {
  students: { title: "Find your voice, your people, and your next opportunity.", copy: "Practice speaking, join a circle, and turn your curiosity into real experience.", link: "Find your track", href: "#apply" },
  colleges: { title: "Bring a more confident, connected student community to campus.", copy: "Explore speaking, leadership, and live-project experiences for your college.", link: "Explore partnerships", href: "#faq" },
  projects: { title: "Get hands-on experience with projects that reach across India.", copy: "Join a project team, learn by doing, and build experience you can share.", link: "See live projects", href: "#projects" }
};

const competitionGrid = document.querySelector("#competition-grid");
const projectTracks = document.querySelector("#project-tracks");
const ecosystemGrid = document.querySelector("#ecosystem-grid");
const ecosystemFilters = document.querySelector("#ecosystem-filters");
const goalOptions = document.querySelector("#goal-options");
const matchedForms = document.querySelector("#matched-forms");
const allForms = document.querySelector("#all-forms");
let activeGoal = "stage";
let activeFilter = "All 13";
let activeProjectIndex = 0;
let toastTimeout;

const studioPrompts = {
  impromptu: [
    "Tell a story about a moment you spoke up even when your voice shook.",
    "If your campus had one 100% free space for bold ideas, what would happen inside it?",
    "Convince a room of strangers in 60 seconds why listening is the most underrated leadership skill.",
    "What is one skill you wish every student learned before graduating — and why?"
  ],
  debate: [
    "Motion: Real-world live projects teach more than traditional classroom case studies.",
    "Motion: Confidence comes after taking action, not before.",
    "Motion: Generalists will outpace hyper-specialists in early-stage startups.",
    "Motion: Peer-led communities are stronger than top-down institutions."
  ],
  pitch: [
    "Pitch a zero-cost campus experience that connects 100 students across different majors.",
    "Pitch a Pan-India mystery audit solution for a fast-growing youth coffee brand.",
    "Pitch a 7-day public speaking streak challenge for first-year students.",
    "Pitch an AI-assisted peer feedback circle that keeps human empathy at the center."
  ]
};
let activeStudioMode = "impromptu";
let studioSeconds = 60;
let studioInterval = null;
let streakCount = 0;
try { streakCount = Number(localStorage.getItem("interactup-streak") || 0); } catch (e) { streakCount = 0; }

function renderCompetitions() {
  competitionGrid.innerHTML = competitions.map((item, index) => `
    <article class="competition-card">
      <div class="card-meta"><span class="status-pill ${item.statusClass}">${item.status === "Open" ? '<span class="live-dot"></span>' : ""}${item.status}</span><span class="card-category">${item.category}</span></div>
      <h3>${item.title}</h3><p>${item.summary}</p>
      <div class="card-reward"><span aria-hidden="true">✦</span><span>${item.reward}</span></div>
      <div class="card-actions"><button class="details-trigger" type="button" data-competition="${index}">View Details <span aria-hidden="true">↗</span></button><a class="button button-primary" href="#apply" data-apply-competition="${index}">Apply &amp; Register</a></div>
    </article>`).join("");
}

function renderProjectTracks() {
  projectTracks.innerHTML = projects.map((project, index) => `
    <button class="track-button ${index === 0 ? "is-active" : ""}" type="button" role="tab" id="project-track-${index}" aria-selected="${index === 0}" aria-controls="project-preview" ${index ? 'tabindex="-1"' : ""} data-project="${index}">
      <span class="track-number">0${index + 1}</span><span class="track-name">${project.title}</span>
    </button>`).join("");
}

function showProject(index) {
  activeProjectIndex = index;
  const project = projects[index];
  const preview = document.querySelector("#project-preview");
  preview.setAttribute("aria-labelledby", `project-track-${index}`);
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-description").textContent = project.description;
  document.querySelector("#project-perk").textContent = project.perk;
  document.querySelector("#project-stats").innerHTML = project.stats.map(([val, label]) => `<div class="project-stat-chip"><strong>${val}</strong><span>${label}</span></div>`).join("");
  document.querySelector(".project-art-label").innerHTML = project.tag;
  document.querySelector(".project-index").textContent = `0${index + 1} / 06`;
  projectTracks.querySelectorAll(".track-button").forEach((button, buttonIndex) => {
    const active = buttonIndex === index;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });
  preview.classList.remove("animate");
  void preview.offsetWidth;
  preview.classList.add("animate");
}

function renderFilters() {
  const filterNames = ["All 13", "Soft Skills & Stage", "Hard Skills & Careers", "Execution & Startups", "Wellness & Global"];
  ecosystemFilters.innerHTML = filterNames.map(filter => `
    <button class="filter-pill ${filter === activeFilter ? "is-active" : ""}" type="button" aria-pressed="${filter === activeFilter}" data-filter="${filter}">${filter}</button>`).join("");
}

function renderEcosystems() {
  const shown = activeFilter === "All 13" ? ecosystems : ecosystems.filter(item => item.group === activeFilter);
  ecosystemGrid.innerHTML = shown.length ? shown.map(item => `
    <article class="ecosystem-card"><span class="eco-icon" aria-hidden="true">${item.icon}</span><h3>${item.name}</h3><p>${item.description}</p></article>`).join("") : '<p class="empty-state">No ecosystems found in this category.</p>';
}

function renderGoals() {
  goalOptions.innerHTML = goals.map(goal => `
    <button type="button" class="goal-option ${goal.id === activeGoal ? "is-active" : ""}" aria-pressed="${goal.id === activeGoal}" data-goal="${goal.id}">
      <span class="goal-icon" aria-hidden="true">${goal.icon}</span><span>${goal.label}</span>
    </button>`).join("");
}

function formCard(form) {
  const index = forms.indexOf(form);
  return `<article class="registration-card"><div><h4>${form.title}</h4><p>${form.description}</p></div><a class="apply-link" href="#apply" data-form-index="${index}" aria-label="Apply for ${form.title}">Apply ↗</a></article>`;
}

function renderMatches() {
  const goal = goals.find(item => item.id === activeGoal);
  const matches = forms.filter(form => form.goals.includes(activeGoal));
  document.querySelector("#match-title").textContent = goal.heading;
  document.querySelector("#match-count").textContent = `${matches.length} suggested ${matches.length === 1 ? "track" : "tracks"}`;
  matchedForms.innerHTML = matches.map(formCard).join("");
  renderGoals();
}

function renderAllForms() {
  allForms.innerHTML = forms.map(formCard).join("");
}

renderCompetitions();
renderProjectTracks();
showProject(0);
renderFilters();
renderEcosystems();
renderGoals();
renderMatches();
renderAllForms();
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#streak-count").textContent = streakCount;

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 4200);
}

function openApplyModal(trackTitle, trackType) {
  const body = document.querySelector("#apply-dialog-body");
  body.innerHTML = `
    <span class="eyebrow"><span class="live-dot"></span> ${trackType}</span>
    <h2 id="apply-dialog-title">${trackTitle}</h2>
    <p>Complete your quick registration to generate your InteractUp Pass and receive next steps.</p>
    <form class="apply-form" id="quick-apply-form">
      <label><span>Full Name</span><input name="name" type="text" required placeholder="e.g. Aarav Sharma"></label>
      <label><span>Campus / City</span><input name="campus" type="text" required placeholder="e.g. DU North Campus, Delhi"></label>
      <label><span>WhatsApp Number or Email</span><input name="contact" type="text" required placeholder="+91 98XXX XXXXX or you@college.edu"></label>
      <label><span>Experience Level</span>
        <select name="level">
          <option value="First-timer (Starting fresh)">First-timer (Starting fresh)</option>
          <option value="Some experience">Some experience</option>
          <option value="Experienced / Looking to lead">Experienced / Looking to lead</option>
        </select>
      </label>
      <button type="submit" class="button button-primary">Generate InteractUp Pass ↗</button>
    </form>`;
  body.querySelector("#quick-apply-form").addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.target);
    const passId = `IU-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    body.innerHTML = `
      <span class="eyebrow"><span class="live-dot"></span> REGISTRATION CONFIRMED</span>
      <h2 id="apply-dialog-title">You're in, ${data.get("name")}.</h2>
      <div class="pass-card">
        <div class="pass-header"><strong>InteractUp Member Pass</strong><span class="pass-id">${passId}</span></div>
        <h3>${trackTitle}</h3>
        <p>${trackType} · ${data.get("campus")}</p>
        <div class="pass-meta">
          <div><span>Level</span><strong>${data.get("level")}</strong></div>
          <div><span>Contact</span><strong>${data.get("contact")}</strong></div>
        </div>
      </div>
      <div class="pass-actions">
        <button type="button" class="button button-primary button-small" id="copy-pass-btn">Copy Pass ID</button>
        <button type="button" class="button button-outline button-small" id="close-pass-btn">Done</button>
      </div>`;
    body.querySelector("#copy-pass-btn").addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(`${passId} — ${trackTitle}`);
      showToast(`Copied ${passId} to clipboard.`);
    });
    body.querySelector("#close-pass-btn").addEventListener("click", () => document.querySelector("#apply-dialog").close());
    showToast(`InteractUp Pass ${passId} generated!`);
  });
  document.querySelector("#apply-dialog").showModal();
}

function setStudioPrompt() {
  const list = studioPrompts[activeStudioMode];
  const current = document.querySelector("#studio-prompt-text").textContent;
  const choices = list.filter(p => p !== current);
  document.querySelector("#studio-prompt-text").textContent = choices[Math.floor(Math.random() * choices.length)] || list[0];
}

function updateTimerDisplay() {
  const mins = String(Math.floor(studioSeconds / 60)).padStart(2, "0");
  const secs = String(studioSeconds % 60).padStart(2, "0");
  document.querySelector("#timer-clock").textContent = `${mins}:${secs}`;
}

function resetStudioTimer() {
  window.clearInterval(studioInterval);
  studioInterval = null;
  studioSeconds = 60;
  document.querySelector("#timer-phase").textContent = "READY";
  document.querySelector("#timer-start-btn").textContent = "Start 60s Session";
  updateTimerDisplay();
}

function renderCommandResults(query = "") {
  const q = query.trim().toLowerCase();
  const items = [
    ...competitions.map((c, i) => ({ title: c.title, sub: c.category, tag: "Competition", action: () => { document.querySelector(`[data-competition="${i}"]`).click(); } })),
    ...projects.map((p, i) => ({ title: p.title, sub: "Live Project Track", tag: "Live Project", action: () => { showProject(i); document.querySelector("#projects").scrollIntoView({ behavior: "smooth" }); } })),
    ...ecosystems.map(e => ({ title: e.name, sub: e.group, tag: "Ecosystem", action: () => { activeFilter = e.group; renderFilters(); renderEcosystems(); document.querySelector("#ecosystems").scrollIntoView({ behavior: "smooth" }); } })),
    ...forms.map(f => ({ title: f.title, sub: f.description, tag: "Application", action: () => openApplyModal(f.title, "APPLICATION TRACK") }))
  ].filter(item => !q || item.title.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)).slice(0, 8);

  const container = document.querySelector("#command-results");
  container.innerHTML = items.length
    ? items.map((item, idx) => `<button type="button" class="command-item" data-cmd-idx="${idx}"><div><strong>${item.title}</strong><small>${item.sub}</small></div><span class="command-tag">${item.tag}</span></button>`).join("")
    : '<p class="empty-state">No matching tracks, competitions, or ecosystems found.</p>';
  container.querySelectorAll("[data-cmd-idx]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector("#command-dialog").close();
      items[Number(btn.dataset.cmdIdx)].action();
    });
  });
}

document.addEventListener("click", event => {
  const loungeLink = event.target.closest(".lounge-link[href]");
  if (loungeLink) {
    document.querySelectorAll(".lounge-link[href]").forEach(link => link.classList.toggle("is-active", link === loungeLink));
  }
  const competitionButton = event.target.closest("[data-competition]");
  if (competitionButton) {
    const item = competitions[Number(competitionButton.dataset.competition)];
    document.querySelector("#dialog-content").innerHTML = `
      <span class="eyebrow">${item.category}</span><h2 id="dialog-title">${item.title}</h2><p>${item.details}</p>
      <div class="dialog-reward"><strong>What's in it for you</strong><br>${item.reward}</div>
      <h3>What to know</h3><ul>${item.rules.map(rule => `<li>${rule}</li>`).join("")}</ul>
      <a class="button button-primary" href="#apply" data-dialog-apply="${Number(competitionButton.dataset.competition)}">Apply &amp; Register <span aria-hidden="true">↗</span></a>`;
    document.querySelector("#competition-dialog").showModal();
  }

  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    activeFilter = filterButton.dataset.filter;
    renderFilters();
    renderEcosystems();
  }

  const goalButton = event.target.closest("[data-goal]");
  if (goalButton) {
    activeGoal = goalButton.dataset.goal;
    renderMatches();
  }

  const projectButton = event.target.closest("[data-project]");
  if (projectButton) showProject(Number(projectButton.dataset.project));

  const audienceButton = event.target.closest("[data-audience]");
  if (audienceButton) {
    const content = audienceContent[audienceButton.dataset.audience];
    document.querySelectorAll(".audience-tab").forEach(button => {
      const selected = button === audienceButton;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    const panel = document.querySelector("#audience-preview");
    panel.setAttribute("aria-labelledby", audienceButton.id);
    panel.innerHTML = `<div class="preview-symbol" aria-hidden="true">↗</div><div><h2>${content.title}</h2><p>${content.copy}</p></div><a href="${content.href}" class="text-link">${content.link} <span aria-hidden="true">→</span></a>`;
  }

  if (event.target.closest("[data-show-all-forms]")) {
    allForms.hidden = false;
    const toggle = document.querySelector("#all-forms-toggle");
    toggle.setAttribute("aria-expanded", "true");
    toggle.innerHTML = 'Looking for something else? <span>Hide all forms <span aria-hidden="true">↑</span></span>';
    document.querySelector("#all-forms-toggle").scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  if (event.target.closest("#all-forms-toggle")) {
    const toggle = document.querySelector("#all-forms-toggle");
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    allForms.hidden = expanded;
    toggle.innerHTML = expanded
      ? 'Looking for something else? <span>View all 9 forms <span aria-hidden="true">↓</span></span>'
      : 'Looking for something else? <span>Hide all forms <span aria-hidden="true">↑</span></span>';
  }

  const applyCompetition = event.target.closest("[data-apply-competition]");
  const applyForm = event.target.closest("[data-form-index]");
  const dialogApply = event.target.closest("[data-dialog-apply]");
  const applyProject = event.target.closest("[data-apply-project]");
  if (applyCompetition || applyForm || dialogApply || applyProject) {
    event.preventDefault();
    const dialog = document.querySelector("#competition-dialog");
    if (dialog.open) dialog.close();
    if (applyCompetition) {
      openApplyModal(competitions[Number(applyCompetition.dataset.applyCompetition)].title, "COMPETITION");
    } else if (dialogApply) {
      openApplyModal(competitions[Number(dialogApply.dataset.dialogApply)].title, "COMPETITION");
    } else if (applyProject) {
      openApplyModal(projects[activeProjectIndex].title, "LIVE PROJECT TRACK");
    } else if (applyForm) {
      openApplyModal(forms[Number(applyForm.dataset.formIndex)].title, "APPLICATION TRACK");
    }
  }

  if (event.target.closest("[data-open-studio]")) {
    setStudioPrompt();
    resetStudioTimer();
    document.querySelector("#speaker-studio-dialog").showModal();
  }

  const studioModeBtn = event.target.closest("[data-studio-mode]");
  if (studioModeBtn) {
    activeStudioMode = studioModeBtn.dataset.studioMode;
    document.querySelectorAll("[data-studio-mode]").forEach(btn => btn.classList.toggle("is-active", btn === studioModeBtn));
    setStudioPrompt();
    resetStudioTimer();
  }

  if (event.target.closest("#new-prompt-btn")) setStudioPrompt();

  if (event.target.closest("#timer-start-btn")) {
    const startBtn = document.querySelector("#timer-start-btn");
    if (studioInterval) {
      window.clearInterval(studioInterval);
      studioInterval = null;
      document.querySelector("#timer-phase").textContent = "PAUSED";
      startBtn.textContent = "Resume Session";
    } else {
      if (studioSeconds <= 0) studioSeconds = 60;
      document.querySelector("#timer-phase").textContent = "SPEAKING LIVE";
      startBtn.textContent = "Pause";
      studioInterval = window.setInterval(() => {
        studioSeconds -= 1;
        updateTimerDisplay();
        if (studioSeconds <= 0) {
          window.clearInterval(studioInterval);
          studioInterval = null;
          document.querySelector("#timer-phase").textContent = "SESSION COMPLETE";
          startBtn.textContent = "Start 60s Session";
          showToast("60-second session complete! Log your streak.");
        }
      }, 1000);
    }
  }

  if (event.target.closest("#timer-reset-btn")) resetStudioTimer();

  if (event.target.closest("#log-streak-btn")) {
    streakCount += 1;
    document.querySelector("#streak-count").textContent = streakCount;
    try { localStorage.setItem("interactup-streak", String(streakCount)); } catch (e) { /* Ignore storage errors */ }
    showToast(`Streak updated to ${streakCount} day${streakCount === 1 ? "" : "s"}! Keep showing up.`);
  }

  if (event.target.closest("[data-open-command]")) {
    renderCommandResults("");
    const cmdDialog = document.querySelector("#command-dialog");
    cmdDialog.showModal();
    const input = document.querySelector("#command-input");
    input.value = "";
    input.focus();
  }

  if (event.target.closest("[data-open-team]")) {
    document.querySelector("#team-login-note").textContent = "";
    document.querySelector("#team-dialog").showModal();
  }

  if (event.target.closest(".theme-toggle")) {
    const darkMode = document.body.classList.toggle("dark-mode");
    document.querySelector(".theme-toggle").setAttribute("aria-label", darkMode ? "Switch to light mode" : "Switch to dark mode");
    document.querySelector('meta[name="theme-color"]').content = darkMode ? "#faf9f6" : "#0b0d18";
    try { localStorage.setItem("interactup-theme", darkMode ? "dark" : "light"); } catch (error) { /* Theme still works for this page view. */ }
  }

  if (event.target.closest("#primary-nav a")) {
    document.querySelectorAll(".nav-dropdown[open]").forEach(dropdown => { dropdown.open = false; });
  } else if (!event.target.closest(".nav-dropdown")) {
    document.querySelectorAll(".nav-dropdown[open]").forEach(dropdown => { dropdown.open = false; });
  }
});

document.querySelectorAll(".nav-dropdown").forEach(dropdown => {
  dropdown.addEventListener("toggle", () => {
    if (!dropdown.open) return;
    document.querySelectorAll(".nav-dropdown[open]").forEach(other => {
      if (other !== dropdown) other.open = false;
    });
  });
});

document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

document.querySelector("#command-input").addEventListener("input", event => {
  renderCommandResults(event.target.value);
});

document.querySelector("#team-login-form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#team-login-note").textContent = "Workspace preview ready — connect your InteractUp SSO endpoint to enable live committee sign-in.";
});

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    renderCommandResults("");
    const cmdDialog = document.querySelector("#command-dialog");
    if (!cmdDialog.open) cmdDialog.showModal();
    const input = document.querySelector("#command-input");
    input.value = "";
    input.focus();
  }
  if (event.key === "Escape") {
    document.querySelectorAll(".nav-dropdown[open]").forEach(dropdown => { dropdown.open = false; });
  }
  const tab = event.target.closest('[role="tab"]');
  if (!tab || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
  const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
  const currentIndex = tabs.indexOf(tab);
  const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (currentIndex + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
  event.preventDefault();
  tabs[nextIndex].focus();
  tabs[nextIndex].click();
});

try {
  if (localStorage.getItem("interactup-theme") === "dark") {
    document.body.classList.add("dark-mode");
    document.querySelector(".theme-toggle").setAttribute("aria-label", "Switch to light mode");
    document.querySelector('meta[name="theme-color"]').content = "#0b0d18";
  }
} catch (error) {
  // Storage may be disabled; the theme toggle remains available.
}
