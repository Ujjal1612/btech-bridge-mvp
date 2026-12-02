# Implementation Plan & Task List — BTechBridge MVP

> **Rule:** Build **one Must-have feature at a time**. Review diff + browser screenshot/walkthrough, test manually in the browser, and commit to GitHub after each feature.

## Proposed File Structure (Small & Easy to Explain)
- `index.html` — Single-page app layout (header, branch/semester controls, tabs, modal form).
- `styles.css` — Responsive mobile-first styling, L/T/P color badges, clean card/grid layout.
- `data.js` — Curated 1st-year B.Tech syllabus bridge data (Class 12 → B.Tech) and starter L/T/P timetables per branch/semester.
- `app.js` — State management (`localStorage`), tab switching, rendering Subject Bridge & Timetable, and Add/Edit/Delete/Reset handlers.

---

## Feature-by-Feature Task List

### Feature 1: App Shell, Branch/Semester Selector & Tab Navigation
- [x] Create `index.html`, `styles.css`, and `app.js` with mobile-first layout.
- [x] Add Branch (`CSE / IT`, `AI & ML`, `ECE / EEE`, `Mechanical / Civil`) and Semester (`Sem 1`, `Sem 2`) dropdowns.
- [x] Add `Subject Bridge` and `Timetable` tab switching + persist selected track in `localStorage`.
- [x] **Verify & Commit:** Test tab switching and mobile viewport in browser → `git commit`.

### Feature 2: HS (Class 12) → B.Tech Subject Bridge
- [x] Populate `data.js` with accurate 1st-year subjects mapped from Class 12 NCERT/HS topics (Math, Physics/Chemistry, Basic Electrical, Programming/Mechanics).
- [x] Render subject cards showing: Course Code & Credits/Type, "Carried from Class 12", "New in B.Tech", and a 1-line fresher tip.
- [x] Add interactive bridge refresher checkboxes with overall progress counter saved in `localStorage`.
- [x] **Verify & Commit:** Check off topics, reload page to confirm persistence → `git commit`.

### Feature 3: Today's Classes & Weekly L/T/P Timetable
- [x] Populate `data.js` with realistic starter weekly schedules including `L` (Lecture), `T` (Tutorial), and `P` (Lab/Practical) blocks + room numbers.
- [x] Render a highlighted **Today's Classes** summary card at the top of the Timetable tab.
- [x] Add Day filter pills (`Mon`–`Sat` + `All Week`) with clean time-sorted class cards.
- [x] **Verify & Commit:** Switch days and branches to confirm schedules update cleanly → `git commit`.

### Feature 4: Custom Timetable Editor & Reset
- [x] Build an accessible Add / Edit Class modal (`Day`, `Start/End Time`, `Subject`, `Type: L/T/P`, `Room`).
- [x] Support deleting individual slots and resetting back to the sample timetable with confirmation.
- [x] Persist all custom timetable changes in `localStorage`.
- [x] **Verify & Commit:** Add, edit, delete, reload, and reset in browser → `git commit`.

### Final Polish, Hallway Test & Deploy
- [ ] Explain every file (`index.html`, `styles.css`, `data.js`, `app.js`) in plain language for review readiness.
- [ ] Deploy static folder to Netlify / Vercel / GitHub Pages and verify on mobile phone.
- [ ] Run hallway test with 1 student/friend and fix any UX confusion found.
