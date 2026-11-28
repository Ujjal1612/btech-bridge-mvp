# Product Brief — BTechBridge (HS 12 → B.Tech MVP)

## 1. One-Line Scope
A mobile-friendly web app that helps Class 12 (HS) students transitioning into 1st-year B.Tech understand how their school subjects connect to engineering courses and manage their weekly Lecture/Tutorial/Lab timetable.

## 2. User Journey
1. **Pick Track:** Student opens the app, chooses their B.Tech branch (`CSE / IT`, `AI & ML`, `ECE / EEE`, or `Mechanical / Civil`) and semester (`Sem 1` or `Sem 2`).
2. **Understand Subjects (Subject Bridge):** Student views their 1st-year B.Tech subjects, sees which Class 12 topics carry over, what is new in college, and checks off quick refresher topics before classes start.
3. **Manage Timetable (Smart Timetable):** Student switches to Timetable, immediately sees **Today's Classes** (with Lecture `L`, Tutorial `T`, and Lab `P` badges plus room numbers), browses the weekly schedule, and adds/edits slots to match their real college timetable.

## 3. Must-Have Features (Nothing Else)
1. **Branch & Semester Switcher + Tab Navigation:** Switch between `Subject Bridge` and `Timetable` cleanly on mobile and desktop.
2. **Class 12 → B.Tech Subject Bridge:** Cards for core 1st-year subjects showing carryover HS topics, new B.Tech topics, practical survival tips, and a saved readiness checklist.
3. **Today & Weekly L/T/P Timetable:** Highlighted "Today's Classes" view + full Mon–Fri/Sat schedule with color-coded `L` (Lecture), `T` (Tutorial), and `P` (Lab) tags and room numbers.
4. **Add / Edit / Delete Class Slots (+ Reset):** Customize the preloaded timetable for your own college schedule, saved automatically in the browser (`localStorage`).

> **Explicitly Out of Scope (Cut for MVP):** User accounts/login, backend database, attendance percentage calculator, GPA predictor, notes/PDF uploads, push notifications.

## 4. Wireframes (Mobile-First Layout)

### Screen 1: Subject Bridge
```text
+------------------------------------------+
| BTechBridge    [CSE v] [Sem 1 v]         |
| [ Subject Bridge ]   [ Timetable ]       |
+------------------------------------------+
| Bridge Progress: 3 / 12 topics ready     |
|------------------------------------------|
| Engineering Mathematics I (MA101)        |
| From Class 12: Limits, Derivatives,      |
|                Matrices                  |
| New in B.Tech: Partial Derivatives,      |
|                Eigenvalues               |
| [x] Review Basic Integration             |
| [ ] Practice Matrix Rank                 |
+------------------------------------------+
| Programming for Problem Solving (CS101)  |
| ...                                      |
+------------------------------------------+
```

### Screen 2: Smart Timetable
```text
+------------------------------------------+
| BTechBridge    [CSE v] [Sem 1 v]         |
| [ Subject Bridge ]   [ Timetable ]       |
+------------------------------------------+
| TODAY (Fri) · 3 Classes   [+ Add Class]  |
|  09:00-10:00  [L] Engg Math I · LH-204   |
|  10:00-11:00  [T] Physics Tut · T-12     |
|  14:00-16:00  [P] C Prog Lab  · Lab-3    |
+------------------------------------------+
| [Mon] [Tue] [Wed] [Thu] [Fri] [All Week] |
|  (Selected day / full week grid)         |
|  [Edit] [Delete]        [Reset Default]  |
+------------------------------------------+
```

## 5. Tech Choice
- **Frontend:** Plain `HTML5` + `CSS3` + `Vanilla JavaScript` (ES modules / clean separation of data, state, and UI).
- **Storage:** Browser `localStorage` (zero login friction for hallway testing; easy to swap to Supabase/Firebase later if needed).
- **Local Preview:** Python built-in HTTP server (`python3 -m http.server`).
- **Hosting:** Static deploy on **Netlify**, **Vercel**, or **GitHub Pages**.
