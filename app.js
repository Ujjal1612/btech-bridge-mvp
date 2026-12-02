const SHELL_STORAGE_KEY = "btechBridge.shell.v1";
const BRIDGE_STORAGE_KEY = "btechBridge.bridgeProgress.v1";

const BRANCH_LABELS = {
  cse: "CSE / IT",
  aiml: "AI & ML",
  ece: "ECE / EEE",
  mech: "Mechanical / Civil",
};

const SEMESTER_LABELS = {
  sem1: "Sem 1",
  sem2: "Sem 2",
};

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const JS_DAY_TO_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TYPE_LABELS = {
  L: "L · Lecture",
  T: "T · Tutorial",
  P: "P · Lab",
};

function getTodayShortDay() {
  return JS_DAY_TO_SHORT[new Date().getDay()] || "Mon";
}

function getDefaultTimetableDay() {
  const today = getTodayShortDay();
  return WEEK_DAYS.includes(today) ? today : "Mon";
}

const DEFAULT_STATE = {
  branch: "cse",
  semester: "sem1",
  activeTab: "bridge",
  selectedDay: getDefaultTimetableDay(),
};

function loadShellState() {
  try {
    const raw = localStorage.getItem(SHELL_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      branch: BRANCH_LABELS[parsed.branch] ? parsed.branch : DEFAULT_STATE.branch,
      semester: SEMESTER_LABELS[parsed.semester] ? parsed.semester : DEFAULT_STATE.semester,
      activeTab: parsed.activeTab === "timetable" ? "timetable" : "bridge",
      selectedDay:
        parsed.selectedDay === "ALL" || WEEK_DAYS.includes(parsed.selectedDay)
          ? parsed.selectedDay
          : getDefaultTimetableDay(),
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveShellState(nextState) {
  try {
    localStorage.setItem(SHELL_STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Ignore storage quota or private-mode errors so UI stays interactive.
  }
}

function loadBridgeProgress() {
  try {
    const raw = localStorage.getItem(BRIDGE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveBridgeProgress(progressMap) {
  try {
    localStorage.setItem(BRIDGE_STORAGE_KEY, JSON.stringify(progressMap));
  } catch {
    // Ignore storage quota or private-mode errors so UI stays interactive.
  }
}

const state = loadShellState();
let bridgeProgress = loadBridgeProgress();

const branchSelect = document.getElementById("branch-select");
const semesterSelect = document.getElementById("semester-select");
const tabButtons = document.querySelectorAll(".tab-btn");
const bridgePanel = document.getElementById("panel-bridge");
const timetablePanel = document.getElementById("panel-timetable");
const bridgeTrackLabel = document.getElementById("bridge-track-label");
const timetableTrackLabel = document.getElementById("timetable-track-label");
const bridgeList = document.getElementById("bridge-list");
const bridgeProgressText = document.getElementById("bridge-progress-text");
const bridgeProgressPercent = document.getElementById("bridge-progress-percent");
const bridgeProgressBar = document.getElementById("bridge-progress-bar");
const bridgeProgressFill = document.getElementById("bridge-progress-fill");
const resetBridgeBtn = document.getElementById("reset-bridge-btn");
const todayHeading = document.getElementById("today-heading");
const todaySubtitle = document.getElementById("today-subtitle");
const todayClassesList = document.getElementById("today-classes-list");
const dayFilterPills = document.querySelectorAll("#day-filter-pills .day-pill");
const weeklyTimetableList = document.getElementById("weekly-timetable-list");

function getCurrentTrackKey() {
  return `${state.branch}-${state.semester}`;
}

function createChipGroup(labelText, items, chipClass) {
  const wrapper = document.createElement("div");

  const label = document.createElement("p");
  label.className = "bridge-group-label";
  label.textContent = labelText;
  wrapper.appendChild(label);

  const chipRow = document.createElement("div");
  chipRow.className = "topic-chips";

  items.forEach((itemText) => {
    const chip = document.createElement("span");
    chip.className = `chip ${chipClass}`;
    chip.textContent = itemText;
    chipRow.appendChild(chip);
  });

  wrapper.appendChild(chipRow);
  return wrapper;
}

function createSubjectCard(subject) {
  const card = document.createElement("article");
  card.className = "card subject-card";

  const header = document.createElement("div");
  header.className = "subject-header";

  const titleWrap = document.createElement("div");
  const codeBadge = document.createElement("span");
  codeBadge.className = "subject-code";
  codeBadge.textContent = subject.code;
  titleWrap.appendChild(codeBadge);

  const title = document.createElement("h3");
  title.className = "subject-title";
  title.textContent = subject.title;
  titleWrap.appendChild(title);

  const meta = document.createElement("span");
  meta.className = "subject-meta";
  meta.textContent = `${subject.credits} Credits · ${subject.ltp}`;

  header.appendChild(titleWrap);
  header.appendChild(meta);
  card.appendChild(header);

  card.appendChild(createChipGroup("From Class 12 (Carryover)", subject.fromClass12, "chip-hs"));
  card.appendChild(createChipGroup("New in B.Tech", subject.newInBtech, "chip-btech"));

  const tip = document.createElement("p");
  tip.className = "fresher-tip";
  const tipLabel = document.createElement("strong");
  tipLabel.textContent = "Fresher tip: ";
  tip.appendChild(tipLabel);
  tip.appendChild(document.createTextNode(subject.tip));
  card.appendChild(tip);

  const checklistSection = document.createElement("div");
  checklistSection.className = "checklist-section";

  const checklistLabel = document.createElement("p");
  checklistLabel.className = "bridge-group-label";
  checklistLabel.textContent = "Quick Refresher Checklist";
  checklistSection.appendChild(checklistLabel);

  const list = document.createElement("ul");
  list.className = "checklist";

  subject.checklist.forEach((item) => {
    const isChecked = Boolean(bridgeProgress[item.id]);
    const li = document.createElement("li");
    li.className = isChecked ? "checklist-item is-done" : "checklist-item";

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isChecked;
    checkbox.dataset.checkId = item.id;

    const text = document.createElement("span");
    text.textContent = item.label;

    label.appendChild(checkbox);
    label.appendChild(text);
    li.appendChild(label);
    list.appendChild(li);
  });

  checklistSection.appendChild(list);
  card.appendChild(checklistSection);

  return card;
}

function updateBridgeProgressSummary(subjects) {
  let totalCount = 0;
  let completedCount = 0;

  subjects.forEach((subject) => {
    subject.checklist.forEach((item) => {
      totalCount += 1;
      if (bridgeProgress[item.id]) {
        completedCount += 1;
      }
    });
  });

  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  bridgeProgressText.textContent = `Bridge Progress: ${completedCount} / ${totalCount} topics ready`;
  bridgeProgressPercent.textContent = `${percent}%`;
  bridgeProgressBar.setAttribute("aria-valuenow", String(percent));
  bridgeProgressFill.style.width = `${percent}%`;
  resetBridgeBtn.hidden = completedCount === 0;
}

function renderBridge() {
  const trackKey = getCurrentTrackKey();
  const data = window.BTECH_BRIDGE_DATA;
  const subjects = data && data.subjectsByTrack ? data.subjectsByTrack[trackKey] || [] : [];

  updateBridgeProgressSummary(subjects);

  bridgeList.replaceChildren();
  if (subjects.length === 0) {
    const emptyCard = document.createElement("div");
    emptyCard.className = "card";
    emptyCard.textContent = "No subjects found for this track.";
    bridgeList.appendChild(emptyCard);
    return;
  }

  subjects.forEach((subject) => {
    bridgeList.appendChild(createSubjectCard(subject));
  });
}

function sortSlotsByTime(slots) {
  return [...slots].sort((a, b) => a.startTime.localeCompare(b.startTime));
}

function getTrackTimetable() {
  const trackKey = getCurrentTrackKey();
  const data = window.BTECH_BRIDGE_DATA;
  return data && data.timetableByTrack ? data.timetableByTrack[trackKey] || [] : [];
}

function createSlotRow(slot) {
  const row = document.createElement("div");
  row.className = "slot-row";

  const main = document.createElement("div");
  main.className = "slot-main";

  const time = document.createElement("span");
  time.className = "slot-time";
  time.textContent = `${slot.startTime} – ${slot.endTime}`;

  const badge = document.createElement("span");
  badge.className = `type-badge type-${slot.type}`;
  badge.textContent = TYPE_LABELS[slot.type] || slot.type;

  const info = document.createElement("div");
  info.className = "slot-info";

  const subject = document.createElement("p");
  subject.className = "slot-subject";
  subject.textContent = slot.code ? `${slot.subject} (${slot.code})` : slot.subject;

  const room = document.createElement("p");
  room.className = "slot-room";
  room.textContent = `Room: ${slot.room}`;

  info.appendChild(subject);
  info.appendChild(room);
  main.appendChild(time);
  main.appendChild(badge);
  main.appendChild(info);
  row.appendChild(main);

  return row;
}

function renderTimetable() {
  const allSlots = getTrackTimetable();
  const todayShort = getTodayShortDay();
  const todaySlots = sortSlotsByTime(allSlots.filter((slot) => slot.day === todayShort));

  if (todayShort === "Sun") {
    todayHeading.textContent = "TODAY (Sun) · No Classes";
    todaySubtitle.textContent = "Weekend break! Preview your Mon–Sat schedule below.";
  } else {
    const classWord = todaySlots.length === 1 ? "Class" : "Classes";
    todayHeading.textContent = `TODAY (${todayShort}) · ${todaySlots.length} ${classWord}`;
    todaySubtitle.textContent = "Your Lecture, Tutorial, and Lab schedule for today.";
  }

  todayClassesList.replaceChildren();
  if (todaySlots.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent =
      todayShort === "Sun"
        ? "No scheduled classes on Sunday."
        : `No classes scheduled for ${todayShort} in this track.`;
    todayClassesList.appendChild(empty);
  } else {
    todaySlots.forEach((slot) => {
      todayClassesList.appendChild(createSlotRow(slot));
    });
  }

  dayFilterPills.forEach((pill) => {
    const isActive = pill.dataset.day === state.selectedDay;
    pill.classList.toggle("is-active", isActive);
    pill.setAttribute("aria-pressed", String(isActive));
  });

  weeklyTimetableList.replaceChildren();
  const daysToShow = state.selectedDay === "ALL" ? WEEK_DAYS : [state.selectedDay];

  daysToShow.forEach((dayName) => {
    const daySlots = sortSlotsByTime(allSlots.filter((slot) => slot.day === dayName));
    if (state.selectedDay === "ALL") {
      const group = document.createElement("section");
      group.className = "week-day-group";

      const title = document.createElement("h4");
      title.className = "week-day-title";
      const daySpan = document.createElement("span");
      daySpan.textContent = dayName === todayShort ? `${dayName} (Today)` : dayName;
      const countSpan = document.createElement("span");
      countSpan.className = "week-day-count";
      countSpan.textContent = `${daySlots.length} ${daySlots.length === 1 ? "class" : "classes"}`;
      title.appendChild(daySpan);
      title.appendChild(countSpan);
      group.appendChild(title);

      if (daySlots.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "No classes scheduled.";
        group.appendChild(empty);
      } else {
        const list = document.createElement("div");
        list.className = "slot-list";
        daySlots.forEach((slot) => list.appendChild(createSlotRow(slot)));
        group.appendChild(list);
      }

      weeklyTimetableList.appendChild(group);
    } else if (daySlots.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = `No classes scheduled for ${dayName}.`;
      weeklyTimetableList.appendChild(empty);
    } else {
      const list = document.createElement("div");
      list.className = "slot-list";
      daySlots.forEach((slot) => list.appendChild(createSlotRow(slot)));
      weeklyTimetableList.appendChild(list);
    }
  });
}

function renderShell() {
  branchSelect.value = state.branch;
  semesterSelect.value = state.semester;

  const trackText = `${BRANCH_LABELS[state.branch]} · ${SEMESTER_LABELS[state.semester]}`;
  bridgeTrackLabel.textContent = trackText;
  timetableTrackLabel.textContent = trackText;

  const showBridge = state.activeTab === "bridge";
  bridgePanel.hidden = !showBridge;
  timetablePanel.hidden = showBridge;

  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === state.activeTab;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  renderBridge();
  renderTimetable();
}

branchSelect.addEventListener("change", (event) => {
  state.branch = event.target.value;
  saveShellState(state);
  renderShell();
});

semesterSelect.addEventListener("change", (event) => {
  state.semester = event.target.value;
  saveShellState(state);
  renderShell();
});

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeTab = btn.dataset.tab;
    saveShellState(state);
    renderShell();
  });
});

dayFilterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    state.selectedDay = pill.dataset.day;
    saveShellState(state);
    renderTimetable();
  });
});

bridgeList.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "checkbox") return;

  const checkId = target.dataset.checkId;
  if (!checkId) return;

  if (target.checked) {
    bridgeProgress[checkId] = true;
  } else {
    delete bridgeProgress[checkId];
  }
  saveBridgeProgress(bridgeProgress);

  const listItem = target.closest(".checklist-item");
  if (listItem) {
    listItem.classList.toggle("is-done", target.checked);
  }

  const trackKey = getCurrentTrackKey();
  const data = window.BTECH_BRIDGE_DATA;
  const subjects = data && data.subjectsByTrack ? data.subjectsByTrack[trackKey] || [] : [];
  updateBridgeProgressSummary(subjects);
});

resetBridgeBtn.addEventListener("click", () => {
  const trackKey = getCurrentTrackKey();
  const data = window.BTECH_BRIDGE_DATA;
  const subjects = data && data.subjectsByTrack ? data.subjectsByTrack[trackKey] || [] : [];

  subjects.forEach((subject) => {
    subject.checklist.forEach((item) => {
      delete bridgeProgress[item.id];
    });
  });

  saveBridgeProgress(bridgeProgress);
  renderBridge();
});

renderShell();
