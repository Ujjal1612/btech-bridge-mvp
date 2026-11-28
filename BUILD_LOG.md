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
