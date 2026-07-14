# Git & GitHub Interactive Learning Portal

An interactive, static web application for university students to learn Git and GitHub from basics to advanced project workflows.

## Features

- **3 Learning Paths**
  - Basic Git & GitHub (1st year)
  - University Project Workflow (2nd year)
  - 3rd Year Project Simulation (Library Management System)
- **Interactive Lessons** with simulations, drag-and-drop, quizzes, and code playgrounds
- **Progress Tracking** saved in browser LocalStorage
- **Dark / Light Theme** toggle
- **Account Page** to set your name and delete all data
- **Achievement System** to keep students motivated
- **Responsive Design** for desktop, tablet, and mobile

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- [Phosphor Icons](https://phosphoricons.com/)
- [Inter Font](https://fonts.google.com/specimen/Inter)

No backend or database required. All progress is stored locally in the browser.

## Getting Started

Open `index.html` in any modern browser, or serve the folder with a simple static server:

```bash
npx serve .
```

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. Log in to [Cloudflare Pages](https://pages.cloudflare.com/).
3. Create a new project and connect your GitHub repository.
4. Use these build settings:
   - Build command: (leave empty)
   - Build output directory: `/`
5. Deploy.

## Folder Structure

```text
git-github-learning-hub/
├── index.html
├── PRD.md
├── README.md
├── css/
│   ├── style.css
│   ├── layout.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── data.js
│   ├── lessons.js
│   ├── progress.js
│   ├── quiz.js
│   ├── simulation.js
│   ├── practice.js
│   ├── achievements.js
│   ├── profile.js
│   ├── settings.js
│   └── router.js
└── assets/
```

## For Students

1. Open the site.
2. Start with **Basic Git & GitHub**.
3. Complete lessons and quizzes.
4. Try the **3rd Year Project Simulation**.
5. Track your progress on the **Profile** page.

## License

MIT
