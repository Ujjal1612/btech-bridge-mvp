const SHELL_STORAGE_KEY = "btechBridge.shell.v1";

const BRANCH_LABELS = {
  cse: "CSE / IT",
  ece: "ECE / EEE",
  mech: "Mechanical / Civil",
};

const SEMESTER_LABELS = {
  sem1: "Sem 1",
  sem2: "Sem 2",
};

const DEFAULT_STATE = {
  branch: "cse",
  semester: "sem1",
  activeTab: "bridge",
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
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveShellState(state) {
  try {
    localStorage.setItem(SHELL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors so UI stays interactive.
  }
}

const state = loadShellState();

const branchSelect = document.getElementById("branch-select");
const semesterSelect = document.getElementById("semester-select");
const tabButtons = document.querySelectorAll(".tab-btn");
const bridgePanel = document.getElementById("panel-bridge");
const timetablePanel = document.getElementById("panel-timetable");
const bridgeTrackLabel = document.getElementById("bridge-track-label");
const timetableTrackLabel = document.getElementById("timetable-track-label");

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

renderShell();
