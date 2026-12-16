# StudySprint — Smart Study Planner

A browser-based study planner built for the **IAIB 2026 Screening Project**. StudySprint helps students understand where their study time goes, identify subjects that may need revision, and track progress towards a weekly study-hours goal.

**No account or sign-up is required.** Study records are stored in the browser.

- **Live app:** https://aarav139.github.io/Study-Sprint/
- **Source code:** https://github.com/Aarav139/Study-Sprint

## Features

### Six required features

1. **Add a study session** — Record the date, subject, minutes studied, confidence rating (1–5), and an optional note. Input validation rejects invalid entries.
2. **Saved history** — View saved sessions, newest first. Study records remain available after refreshing or reopening the browser.
3. **Edit and delete** — Correct or remove a saved session. Dashboard figures and alerts recalculate when records change. Deleted entries can be undone.
4. **Search and filters** — Search sessions and filter by subject or date range.
5. **Goal and dashboard** — Set a weekly study-hours goal and view the last-seven-days total, progress bar, subject chart, and weakest subject.
6. **Smart alerts** — Get changing reminders about subjects that have not been studied recently and how much time remains to reach the weekly goal.

### Additional features

- Exam countdown
- Stopwatch and Pomodoro focus timer
- Study streak tracking
- Rule-based study tips based on dashboard data
- JSON backup and restore
- Dark mode
- Responsive laptop and mobile layouts, including floating mobile navigation

**Weakest subject calculation:** The subject with the lowest recorded confidence rating is shown first. If subjects tie, the lower average confidence is used.

## Screenshots

**Laptop view**

![StudySprint on a laptop](screenshot-laptop.png)

**Phone view**

<img src="screenshot-phone.png" alt="StudySprint on a phone" width="300">

## Run the app locally

1. Download or clone this repository.
2. Keep `index.html`, `style.css`, and `chart.min.js` in the same folder.
3. Open `index.html` in a modern browser.

The app uses local copies of its front-end assets and does not need a build step or an internet connection to run after the files have been downloaded.

## Run the automated tests

The browser tests use Playwright.

Requirements:
- Node.js 20 or later and npm
- Python 3 (used by the test configuration to serve the app locally)

Install the test dependency and browser:

```bash
npm install
npx playwright install chromium
```

Run the tests:

```bash
npm test
```

GitHub Actions also runs the browser tests on pushes to `main` and `ai/**`, and on pull requests targeting `main`.

## Technologies, tools and libraries

### App
- HTML5, CSS3, and vanilla JavaScript
- Tailwind CSS v3, compiled into the local `style.css`
- Chart.js v4, included locally as `chart.min.js`
- Browser `localStorage` for study data and `sessionStorage` for timer state

### Testing and deployment
- Playwright Test for automated browser testing
- Node.js and npm for the test environment and dependency management
- Python 3 standard-library HTTP server for serving the app during tests
- GitHub Actions for continuous integration
- GitHub Pages for hosting the live app
- GitHub for source control and repository hosting

### AI assistance
- Claude and ChatGPT were used for AI-assisted code review, debugging, implementation support, and documentation. The student developer directed the project, reviewed the changes, and is responsible for the final submission.

## Data and privacy

StudySprint does not require an account or send study records to a backend. Data is stored in the browser used to access the app. Clearing that browser's site data can remove saved records, so use the JSON backup feature if you want to keep a separate copy.

Use sample or fictional data for demonstrations and competition judging; do not enter anyone's real personal details.
