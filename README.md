# CEUC104 — Object-Oriented Programming Course Portal

Production-ready static course portal for **CEUC104: Object-Oriented Programming** (B.Tech Semester II, Even Semester 2026–27, Java 25) at **CHARUSAT**. Built with pure **HTML5, CSS3, and vanilla JavaScript** with zero external framework, build step, backend, or CDN dependencies.

## Structure

- `index.html` — Course overview, quick access, active/next lab weeks, 5 unit cards, roadmap, key references
- `course.html` — Teaching scheme, CO1–CO5, assessment summary, textbooks
- `theory.html` + `theory/unit-01/` … `unit-05/` — 5 unit directories and 24 topic pages
- `sessions.html` + `sessions/session-01.html` — 45-hour theory session plan
- `practicals.html` — 15-week schedule (2+2 hrs/week, P1–P9, 18 mandatory A/B + 9 optional C problems)
- `lab-manuals.html` + `practicals/` — Canonical P1–P9 pages, Week 1 readiness, Weeks 8/12/15 consolidation guide
- `mini-project.html` + `milestones/m01.html`–`m09.html` — CECMS scope, review checkpoints, 9 milestones
- `resources.html` — Official Java 25 API/specs, textbooks, IDEs, Drive folders
- `evaluation.html` — Single-source marks distribution (Theory Internal 50, Practical Internal 50, Practical External 50) and course policies
- `404.html` — Repository-aware error page (`/ceuc104/` and `/`)
- `assets/css/{base,layout,components,print}.css`
- `assets/js/{navigation,search,content-index}.js`
- `data/{course,theory,sessions,practicals,milestones,resources}.js`
- `.nojekyll` — GitHub Pages configuration

## Local Verification

```powershell
python -m http.server 8080
```

Open `http://localhost:8080/index.html` (or serve from the parent folder to test `http://localhost:8080/ceuc104/index.html`).
