# Product Requirements Document (PRD)

# Git & GitHub Interactive Learning Portal

**Version:** 1.0
**Target Audience:** University Students (1st–3rd Year)
**Platform:** Web Application (HTML, CSS, JavaScript)
**Storage:** Browser LocalStorage Only
**Backend:** None

---

# 1. Project Overview

## Purpose

Build an interactive learning website that teaches only the Git and GitHub concepts required for university coursework and collaborative software projects.

Instead of reading documentation, students should learn by interacting with simulations, animations, quizzes, and guided exercises.

The application must work completely offline after loading and save all user progress locally in the browser using LocalStorage.

---

# 2. Goals

### Primary Goals

* Teach Git basics from zero knowledge.
* Teach GitHub workflow used in university projects.
* Simulate real team collaboration.
* Make learning interactive instead of text-heavy.
* Track progress automatically.
* Require no account or backend.

### Success Criteria

Students should be able to:

* Initialize a repository
* Clone repositories
* Create commits
* Push and pull changes
* Create branches
* Merge branches
* Resolve merge conflicts
* Cherry-pick commits
* Create Pull Requests
* Collaborate on group projects
* Complete a university Git workflow without assistance

---

# 3. Target Users

## First-Year Students

Need to understand:

* What Git is
* What GitHub is
* Basic commands

---

## Second-Year Students

Need to collaborate on projects.

Topics include:

* Branches
* Merge
* Pull Requests
* Repository management

---

## Third-Year Students

Need real-world workflows.

Topics include:

* Merge conflicts
* Cherry Pick
* Stash
* Revert
* Reset
* Team collaboration

---

# 4. Functional Requirements

The application is divided into three learning sections.

---

# Section 1 – Basic Git & GitHub

## Topics

### Introduction

* What is Git?
* What is Version Control?
* Why Git exists
* What is GitHub?
* Git vs GitHub

---

### Installation

* Install Git
* Verify installation
* Configure username
* Configure email

Commands:

```bash
git config --global user.name "John"
git config --global user.email "john@email.com"
```

---

### Repository Basics

Topics:

* Repository
* Local Repository
* Remote Repository
* Initialize Repository

Command:

```bash
git init
```

---

### Clone Repository

```bash
git clone URL
```

Interactive simulation.

---

### Git Status

```bash
git status
```

Visual explanation.

---

### Add Files

```bash
git add file
git add .
```

Animation:

Working Directory

↓

Staging Area

---

### Commit

```bash
git commit -m "message"
```

Interactive commit timeline.

---

### Push

```bash
git push origin main
```

Animation from Local → GitHub.

---

### Pull

```bash
git pull
```

Animation from GitHub → Local.

---

### Git Log

```bash
git log
```

Interactive commit history.

---

### Git Ignore

```text
node_modules/
.env
dist/
```

Explain why these files are ignored.

---

### README

Explain:

* Project Description
* Installation
* Usage
* Contributors

---

# Section 2 – University Project Workflow

This section focuses on team collaboration.

---

## Repository Structure

Example:

```text
Project/

frontend/

backend/

database/

README.md

.gitignore

LICENSE
```

---

## Branching

Teach:

* main
* develop
* feature branches

Commands:

```bash
git branch

git checkout

git checkout -b feature-login
```

Interactive branch graph.

---

## Merge

```bash
git merge feature-login
```

Animated merge.

---

## Delete Branch

```bash
git branch -d feature-login
```

---

## Fetch

```bash
git fetch
```

Explain difference from Pull.

---

## Pull

```bash
git pull origin main
```

---

## Push Branch

```bash
git push origin feature-login
```

---

## Merge Conflict

Simulation.

Student edits:

```text
Login Page
```

Friend edits:

```text
Login Page
```

Conflict appears.

Student chooses resolution.

---

## Cherry Pick

```bash
git cherry-pick commitHash
```

Interactive visualization.

---

## Git Reset

Explain:

```bash
git reset --soft

git reset --mixed

git reset --hard
```

---

## Git Revert

```bash
git revert commitHash
```

---

## Git Stash

```bash
git stash

git stash pop
```

---

## Pull Requests

Simulation includes:

* Open PR
* Review
* Merge

---

## Issues

Teach:

* Create Issue
* Assign Issue
* Close Issue

---

## Milestones

Explain project planning.

---

## GitHub Projects

Simple Kanban board.

---

## Releases

Explain version tags.

---

# Section 3 – Interactive Project Simulation

Students complete a guided project.

Scenario:

Library Management System

Students must:

1. Create repository
2. Clone repository
3. Create branch
4. Edit files
5. Commit
6. Push
7. Pull
8. Resolve conflict
9. Merge
10. Create Pull Request
11. Complete project

Every step unlocks the next.

---

# 5. Interactive Components

## Command Playground

Students click commands.

Example:

```
git add
```

Animation shows:

Working Directory

↓

Staging Area

↓

Repository

---

## Commit Timeline

Students enter:

```
Add Login
```

Timeline grows.

---

## Branch Graph

Visual graph.

Example:

```
main

●──●──●

      \

feature

       ●──●
```

---

## Merge Animation

Show commits joining.

---

## Conflict Resolver

Display:

```
<<<<<<< HEAD
Current Version
=======
Incoming Version
>>>>>>> feature
```

Buttons:

* Keep Mine
* Keep Theirs
* Keep Both

---

## Drag-and-Drop Exercise

Move files between:

* Working Directory
* Staging Area
* Repository

---

## Quiz System

Each lesson contains:

* Multiple Choice
* True/False
* Command Selection
* Match Command to Description

Immediate feedback provided.

---

## Flashcards

Front:

```
git pull
```

Back:

```
Downloads latest changes.
```

---

## Mini Challenges

Examples:

* Fix broken repository
* Resolve merge conflict
* Recover deleted commit
* Push branch correctly

---

# 6. Progress Tracking

Progress saved automatically.

Store:

* Completed lessons
* Quiz scores
* Badges
* Last visited lesson
* Theme preference
* User name

Use LocalStorage.

No backend.

---

# 7. Profile Page

Display:

* Student Name
* Progress Percentage
* Lessons Completed
* Quiz Average
* Earned Badges
* Recent Activity
* Continue Learning button

Buttons:

* Export Progress (JSON)
* Reset Progress

---

# 8. Settings

Features:

* Dark Mode
* Light Mode
* Reset Data
* Sound On/Off
* Animation Speed

All stored in LocalStorage.

---

# 9. Navigation

Home

↓

Basic Git

↓

GitHub Basics

↓

Project Workflow

↓

Interactive Practice

↓

Quiz

↓

Achievements

↓

Profile

↓

Settings

---

# 10. Non-Functional Requirements

## Performance

* Initial load under 2 seconds
* Smooth animations
* No page reloads
* Fully responsive
* Works offline after first load

---

## Browser Support

* Chrome
* Edge
* Firefox
* Safari

Latest two versions.

---

## Accessibility

* Keyboard navigation
* High contrast support
* Screen reader friendly
* Responsive mobile layout

---

# 11. Technical Requirements

Technology Stack

* HTML5
* CSS3
* Vanilla JavaScript (ES6+)

No frameworks.

No backend.

No database.

No login system.

Storage:

* LocalStorage

---

# 12. Suggested Folder Structure

```text
GitHub-Learning-Portal/

│

├── index.html

├── css/

│ ├── style.css

│ ├── layout.css

│ ├── components.css

│ ├── animations.css

│

├── js/

│ ├── app.js

│ ├── storage.js

│ ├── router.js

│ ├── lessons.js

│ ├── progress.js

│ ├── quiz.js

│ ├── simulation.js

│ ├── profile.js

│ ├── settings.js

│

├── assets/

│ ├── images/

│ ├── icons/

│ ├── illustrations/

│

├── data/

│ ├── lessons.json

│ ├── quizzes.json

│ ├── simulations.json

│

└── README.md
```

---

# 13. Future Enhancements

* Certificate generation
* Printable cheat sheet
* Leaderboard (optional backend)
* Git command search
* Interactive terminal emulator
* Advanced Git lessons
* GitHub Actions introduction
* Markdown editor
* Repository templates
* Multi-language support

---

# 14. Acceptance Criteria

The project is considered complete when:

* All three learning sections are implemented.
* Every lesson includes interactive content.
* Progress is automatically saved in LocalStorage.
* Users can reset their progress from the profile page.
* The application is fully responsive on desktop, tablet, and mobile.
* Students can complete the end-to-end project simulation without leaving the website.
* All Git commands relevant to university coursework are covered.
* No backend or external database is required.
* The application functions correctly using only HTML, CSS, and JavaScript.

---

# 15. Deliverables

* Responsive HTML/CSS/JavaScript web application
* Interactive Git and GitHub lessons
* Branching, merge, conflict, and cherry-pick simulations
* Quiz engine with progress tracking
* Profile page with LocalStorage persistence
* Reset functionality
* Offline-capable static website
* Clean, modular, well-documented source code suitable for university teaching and future extension
