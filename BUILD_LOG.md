# Build Log — BTechBridge MVP

Track every build session here: the prompt used, what worked, what broke, and how it was fixed.

---

## Session 1 — Setup, Product Brief & Implementation Plan
- **Date:** 2026-11-27
- **Goal:** Define MVP scope for Class 12 (HS) → B.Tech transition (subjects & timetables) and agree on the implementation plan before writing code.
- **Prompt Summary:** Defined core target users (incoming B.Tech 1st-year students), chose zero-login web app (`HTML/CSS/JS + localStorage`), and drafted `PRODUCT_BRIEF.md` and `IMPLEMENTATION_PLAN.md`.
- **What Worked:** Checked local environment early — discovered `node`/`npm` are not installed while `git` and `python3` are available, so choosing vanilla `HTML/CSS/JS` avoids build tooling delays and keeps code easy to explain.
- **What Broke / Blockers:** None yet (planning phase).
- **Fix / Next Step:** Review and approve `IMPLEMENTATION_PLAN.md`, then build **Feature 1** only.

---

## Session 2 — Feature 1: App Shell, Branch/Semester Selector & Tabs
- **Date:** 2026-11-27
- **Prompt Summary:** Built Feature 1 only — mobile-first header with Branch (`CSE/IT`, `ECE/EEE`, `Mechanical/Civil`) and Semester (`Sem 1`, `Sem 2`) dropdowns, plus `Subject Bridge` and `Timetable` tabs saved to `localStorage`.
- **What Worked:** Clean `localStorage` persistence with fallback defaults if storage is unavailable or corrupted.
- **What Broke / Blockers:** None so far; verifying live rendering and tab/dropdown interactions in the browser.
- **Fix / Next Step:** Test in browser, commit Feature 1 to Git, then build **Feature 2 (Subject Bridge)**.

---

## Session 3 — Feature 2: HS (Class 12) → B.Tech Subject Bridge
- **Date:** 2026-11-28
- **Goal:** Build the Class 12 → B.Tech Subject Bridge view with carryover topics, new college topics, fresher tips, and a persistent prep checklist.
- **Prompt Summary:** Created `data.js` covering all 6 tracks (3 branches × 2 semesters, 4 core subjects each) and wired interactive Subject Bridge cards, progress meter, track-scoped reset, and `localStorage` persistence in `index.html`, `styles.css`, and `app.js`.
- **What Worked:** Clean DOM rendering without raw HTML interpolation, instant progress updates, and persistence across reloads and branch/semester switches.
- **What Broke / Blockers:** During 390px mobile browser verification, the credit/L-T-P badge (`4 Credits · 3L · 1T · 0P`) wrapped `0P` onto a second line inside the card header.
- **Fix / Next Step:** Added `flex-wrap: wrap` on `.subject-header` and `white-space: nowrap` on `.subject-meta` so metadata stays intact; commit Feature 2 and proceed to **Feature 3 (Today's Classes & Weekly L/T/P Timetable)**.
