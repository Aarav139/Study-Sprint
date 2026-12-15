# StudySprint — Smart Study Planner

A browser-based study tracker built for IAIB 2026 by Aarav Sarda. It shows where your study time goes, which subject needs revision, and how close you are to your weekly goal. No login; data stays in your browser.

## Features
- Add study sessions (date, subject, minutes, confidence 1–5, optional note) with validation
- Saved history, newest first, kept after refresh
- Edit and delete, with undo
- Search, plus filters by subject and date range
- Weekly goal, last-7-days total, progress bar and time-per-subject chart
- Smart alerts for neglected subjects and the hours left to reach your goal

**Extras:** exam countdown, stopwatch and Pomodoro, study streak, rule-based study tips, JSON backup, dark mode, liquid-glass design, floating pill navigation on mobile.

"Weakest subject" is the one with the lowest confidence rating you have recorded (ties go to the lower average).

## Run it
Open `index.html` in a browser. Keep `style.css` and `chart.min.js` in the same folder. It works offline: nothing is loaded from the internet.
or click this link https://aarav139.github.io/Study-Sprint/

## Screenshots
![Laptop](screenshot-laptop.png)

<img src="screenshot-phone.png" alt="Phone" width="300">

## Tools and libraries used
- HTML, CSS, JavaScript, browser localStorage
- Tailwind CSS v3 (compiled to `style.css`)
- Chart.js v4 (`chart.min.js`, MIT licence)
- Claude and ChatGPT (AI-assisted code review, debugging, implementation support, and documentation). The student developer remains responsible for project direction, reviewing changes, and final submission.

