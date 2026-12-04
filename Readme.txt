# CollegeX – College Management System

A student portal front end for checking **attendance, timetables, exams and results** in one place. Built as my B.Tech group project in HTML, CSS and JavaScript, with a React version in progress.

---

## Features

**Student dashboard** (`Dashboard/`)
- Subject-wise attendance cards (classes attended / total)
- Day-by-day timetable with next/previous day buttons, rendered from JavaScript data
- Announcements and "teachers on leave" panels
- Light / dark theme toggle and a collapsible side menu on mobile

**Other pages**
- **Exams** page listing available exams (`Dashboard/exam.html`)
- **Check your result** form using student ID and password (`result/`)
- **Previous question papers** by subject (`previous/`)
- **Student feedback** form (`feed/`)
- **Landing page** built with Bootstrap 5 (based on the free Arsha template)

**React version** (`collegeXreact/collegex/`, in progress)
- Rebuilding the dashboard as React components (`Attendance`, `TimeTable`, `Examination`, `Profile`) with `useState`-based page switching

## Tech stack

| Area | Technology |
|---|---|
| Main site | HTML5, CSS3, vanilla JavaScript |
| Landing page | Bootstrap 5.3 |
| React version | React 18 (Create React App) |
| Icons | Google Material Icons |

> **Note:** this is a front-end project. Data is currently mock data in JavaScript; there is no backend or database yet.

## Run it locally

```bash
git clone https://github.com/Yashika19-2004/College-Management-System.git
cd College-Management-System
```

- **HTML version:** open `index.html` (landing page) or `Dashboard/index.html` (student dashboard) in a browser.
- **React version:**
  ```bash
  cd collegeXreact/collegex
  npm install
  npm start
  ```

## Project structure

```
College-Management-System/
├── index.html                # landing page
├── Dashboard/                # student dashboard, timetable, exams
├── result/                   # result lookup form
├── previous/                 # previous question papers
├── feed/                     # student feedback form
├── assets/                   # landing page assets (Bootstrap)
└── collegeXreact/collegex/   # React version (in progress)
```

## Roadmap

- [ ] Finish the React version (Previous Questions page, theme toggle)
- [ ] Node.js + Express API with MySQL or MongoDB
- [ ] Login with separate Admin, Faculty and Student roles
- [ ] Admin pages to add and edit attendance and marks

## Author

**Yashika Bagam** · [GitHub](https://github.com/Yashika19-2004)
