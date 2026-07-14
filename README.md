# Git & GitHub Interactive Learning Portal

An interactive, static web application for university students to learn Git and GitHub from basics to advanced project workflows.

## Why Open Source?

This project is open source because we believe version control education should be freely available to every university student, everywhere. By releasing the code under the MIT license, we invite educators, students, and developers from any institution to:

- **Adapt the content** to match their own curriculum or teaching style.
- **Contribute improvements** such as new lessons, simulations, quizzes, or translations.
- **Run the portal on any static host** with no backend, no database, and no vendor lock-in.

Open collaboration mirrors the very spirit of Git and GitHub: many small contributions from many people create something far greater than any single author could build alone.

## Who Can Contribute?

Anyone affiliated with a university — students, teaching assistants, lecturers, or clubs — can fork this repository, make changes, and open a pull request. Whether you are from X University or any other institution, your improvements are welcome. The project is intentionally simple (HTML, CSS, and vanilla JavaScript) so that first-year students can read, understand, and contribute to the code they use to learn.

## Project Team

> The names below are placeholders. Replace them with the actual teachers and maintainers before publishing.

### Founding Teachers (Project Creation)

These educators shaped the original vision and learning content:

- **Dr. Tanvir Hossain** — Founder & Curriculum Lead, Department of CSE
- **Prof. Farhana Rahman** — Co-Founder & Pedagogy Advisor
- **Dr. Imran Kabir** — Initial Content Architect
- **Prof. Nusrat Jahan** — Interactive Learning Designer
- **Dr. Rafiqul Islam** — Assessment & Quiz Framework Lead
- **Prof. Shahana Akter** — Outreach & Student Engagement

### Past Maintainers

Former students and contributors who kept the project running:

- **Hasibul Hasan** — Maintainer (2022–2023)
- **Tasnim Ahmed** — Maintainer (2023–2024)
- **Mahmudul Hasan** — Maintainer (2022–2024)
- **Sumaiya Islam** — Maintainer (2023–2024)
- **Nayeem Hossain** — Maintainer (2024–2025)

### Current Supervisors

Active faculty advisors overseeing the project today:

- **Dr. Kamrul Hasan** — Project Supervisor & Curriculum Review
- **Prof. Sabrina Sultana** — Co-Supervisor & Quality Assurance
- **Dr. Arifuzzaman** — Technical Supervisor

### Current Active Maintainers

Current students or developers managing day-to-day development:

- **Hamim Ifty** — Lead Maintainer
- **[Co-Maintainer Name]** — Maintainer

If you would like to become a maintainer, start by contributing documentation, bug fixes, or lesson improvements and reach out through an issue.

## Features

- **3 Learning Paths**
  - Basic Git & GitHub (1st year)
  - University Project Workflow (2nd year)
  - 3rd Year Project Simulation (Library Management System)
- **Interactive Lessons** with simulations, drag-and-drop, quizzes, code playgrounds, flashcards, and mini challenges
- **Progress Tracking** saved in browser LocalStorage
- **Certificates** unlock at 50% overall progress; once a certificate is created, the student's name is locked to preserve its integrity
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

## How to Contribute

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-idea`.
3. Make your changes and test them locally by opening `index.html`.
4. Commit with a clear message.
5. Open a pull request describing what you changed and why.

Please keep the project dependency-free and static so that any university can host it without a backend.

## For Students

1. Open the site.
2. Start with **Basic Git & GitHub**.
3. Complete lessons and quizzes.
4. Try the **3rd Year Project Simulation**.
5. Track your progress on the **Profile** page.
6. Unlock your **Certificate** once you reach 50% progress.

## Version

Current release: **v1.0.5**

## License

MIT
