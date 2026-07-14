const AppData = {
  basicLessons: [
    {
      id: 'b1',
      title: 'What is Git & GitHub?',
      duration: '5 min',
      level: 'Beginner',
      content: `
        <h3>What is Version Control?</h3>
        <p>Version control is like a time machine for your code. It lets you save snapshots of your project so you can go back to any previous version.</p>
        <h3>What is Git?</h3>
        <p>Git is a free version control tool that runs on your computer. It tracks every change you make to files.</p>
        <h3>What is GitHub?</h3>
        <p>GitHub is a website that stores your Git repositories online. It helps you share code and work with others.</p>
        <div class="code-block"><code>Git = Tool on your computer\nGitHub = Website to share code</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <h4>Try the slider</h4>
          <input type="range" min="1" max="3" value="1" class="version-slider" id="versionSlider">
          <div id="versionPreview" style="margin-top:1rem;padding:1rem;background:var(--bg-hover);border-radius:8px;">
            <strong>Version 1:</strong> Hello World
          </div>
        </div>
      `
    },
    {
      id: 'b2',
      title: 'Install & Configure Git',
      duration: '5 min',
      level: 'Beginner',
      content: `
        <h3>Install Git</h3>
        <p>Download Git from <a href="https://git-scm.com" target="_blank">git-scm.com</a> and install it.</p>
        <h3>Verify Installation</h3>
        <div class="code-block"><code>git --version</code></div>
        <h3>Tell Git Who You Are</h3>
        <div class="code-block"><code>git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"</code></div>
      `,
      interactive: `
        <div class="playground">
          <div class="playground-header"><span class="playground-title">Configure Git</span></div>
          <div class="playground-body" style="grid-template-columns:1fr;">
            <div class="playground-editor">
              <textarea id="configEditor" spellcheck="false">git config --global user.name "Your Name"
git config --global user.email "you@example.com"</textarea>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'b3',
      title: 'Create a Repository',
      duration: '5 min',
      level: 'Beginner',
      content: `
        <h3>What is a Repository?</h3>
        <p>A repository (repo) is a folder that Git watches. It tracks all changes inside that folder.</p>
        <h3>Initialize a Repo</h3>
        <div class="code-block"><code>git init</code></div>
        <p>This creates a hidden <code>.git</code> folder that stores the history.</p>
      `,
      interactive: `
        <div class="git-flow-container">
          <button class="btn btn-primary" id="initRepoBtn"><i class="ph ph-plus"></i> Run git init</button>
          <div id="repoStatus" style="margin-top:1rem;color:var(--text-secondary);">No repository yet.</div>
        </div>
      `
    },
    {
      id: 'b4',
      title: 'Clone a Repository',
      duration: '5 min',
      level: 'Beginner',
      content: `
        <h3>Clone</h3>
        <p>Cloning downloads a copy of a remote repository to your computer.</p>
        <div class="code-block"><code>git clone https://github.com/username/repo.git</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="form-group">
            <label>Repository URL</label>
            <input type="text" id="cloneUrl" value="https://github.com/example/project.git" style="width:100%;">
          </div>
          <button class="btn btn-primary" id="cloneBtn"><i class="ph ph-download-simple"></i> Clone</button>
          <div id="cloneOutput" style="margin-top:1rem;font-family:monospace;color:var(--text-secondary);"></div>
        </div>
      `
    },
    {
      id: 'b5',
      title: 'Git Status, Add & Commit',
      duration: '8 min',
      level: 'Beginner',
      content: `
        <h3>Status</h3>
        <p><code>git status</code> shows which files have changed.</p>
        <h3>Add</h3>
        <p><code>git add</code> moves files to the staging area.</p>
        <div class="code-block"><code>git add index.html\ngit add .</code></div>
        <h3>Commit</h3>
        <p><code>git commit</code> saves a snapshot with a message.</p>
        <div class="code-block"><code>git commit -m "Add homepage"</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <h4>Drag files to staging, then commit</h4>
          <div class="git-stage">
            <div class="stage-box" id="workingDir">
              <span class="stage-label">Working Directory</span>
              <div class="stage-files">
                <span class="file-chip" draggable="true">index.html</span>
                <span class="file-chip" draggable="true">style.css</span>
              </div>
            </div>
            <span class="arrow"><i class="ph ph-arrow-right"></i></span>
            <div class="stage-box" id="stagingArea">
              <span class="stage-label">Staging Area</span>
              <div class="stage-files"></div>
            </div>
            <span class="arrow"><i class="ph ph-arrow-right"></i></span>
            <div class="stage-box" id="repository">
              <span class="stage-label">Repository</span>
              <div class="stage-files"></div>
            </div>
          </div>
          <div class="form-group" style="margin-top:1rem;">
            <input type="text" id="commitMsg" placeholder="Commit message" style="width:100%;">
          </div>
          <button class="btn btn-primary" id="commitBtn"><i class="ph ph-check"></i> Commit</button>
          <div id="commitOutput" style="margin-top:1rem;color:var(--text-secondary);"></div>
        </div>
      `
    },
    {
      id: 'b6',
      title: 'Push & Pull',
      duration: '7 min',
      level: 'Beginner',
      content: `
        <h3>Push</h3>
        <p>Upload your local commits to GitHub.</p>
        <div class="code-block"><code>git push origin main</code></div>
        <h3>Pull</h3>
        <p>Download the latest changes from GitHub.</p>
        <div class="code-block"><code>git pull origin main</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div style="display:flex;justify-content:space-around;align-items:center;gap:2rem;margin:1.5rem 0;">
            <div style="text-align:center;">
              <i class="ph ph-desktop" style="font-size:3rem;color:var(--color-primary);"></i>
              <div>Your Computer</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:0.5rem;">
              <button class="btn btn-primary" id="pushDemoBtn">Push <i class="ph ph-arrow-up"></i></button>
              <button class="btn btn-outline" id="pullDemoBtn">Pull <i class="ph ph-arrow-down"></i></button>
            </div>
            <div style="text-align:center;">
              <i class="ph ph-cloud" style="font-size:3rem;color:var(--color-secondary);"></i>
              <div>GitHub</div>
            </div>
          </div>
          <div id="pushPullOutput" style="text-align:center;color:var(--text-secondary);"></div>
        </div>
      `
    },
    {
      id: 'b7',
      title: 'Git Log & History',
      duration: '5 min',
      level: 'Beginner',
      content: `
        <h3>Git Log</h3>
        <p>View commit history.</p>
        <div class="code-block"><code>git log --oneline</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="branch-graph" id="logGraph"></div>
          <button class="btn btn-outline" id="addLogCommitBtn">Add Commit</button>
        </div>
      `
    },
    {
      id: 'b8',
      title: '.gitignore & README',
      duration: '6 min',
      level: 'Beginner',
      content: `
        <h3>.gitignore</h3>
        <p>Tell Git which files to ignore.</p>
        <div class="code-block"><code>node_modules/\n.env\ndist/</code></div>
        <h3>README.md</h3>
        <p>The first file people see on GitHub. Use Markdown.</p>
      `,
      interactive: `
        <div class="playground">
          <div class="playground-header"><span class="playground-title">Edit .gitignore</span></div>
          <div class="playground-body">
            <div class="playground-editor">
              <textarea id="gitignoreEditor" spellcheck="false">node_modules/
.env
dist/</textarea>
            </div>
            <div class="playground-preview" id="gitignorePreview"></div>
          </div>
        </div>
      `
    }
  ],

  workflowLessons: [
    {
      id: 'w1',
      title: 'Repository Structure',
      duration: '5 min',
      level: 'Intermediate',
      content: `
        <h3>Organizing a Team Project</h3>
        <p>A clean structure helps everyone find what they need.</p>
        <div class="code-block"><code>project/\n  frontend/\n  backend/\n  database/\n  README.md\n  .gitignore</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="code-block"><code id="structureCode">project/\n  frontend/\n  backend/\n  database/\n  README.md\n  .gitignore</code></div>
          <button class="btn btn-outline" id="addFolderBtn">Add docs/ folder</button>
        </div>
      `
    },
    {
      id: 'w2',
      title: 'Branching',
      duration: '8 min',
      level: 'Intermediate',
      content: `
        <h3>Why Branches?</h3>
        <p>Branches let you work on features without breaking the main code.</p>
        <div class="code-block"><code>git branch\ngit checkout main\ngit checkout -b feature-login</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="form-group">
            <input type="text" id="branchName" placeholder="feature-name" style="width:100%;">
          </div>
          <button class="btn btn-primary" id="createBranchBtn">Create Branch</button>
          <div class="branch-graph" id="branchGraph" style="margin-top:1rem;"></div>
        </div>
      `
    },
    {
      id: 'w3',
      title: 'Merge Branches',
      duration: '7 min',
      level: 'Intermediate',
      content: `
        <h3>Merge</h3>
        <p>Combine a branch into another branch.</p>
        <div class="code-block"><code>git checkout main\ngit merge feature-login</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <button class="btn btn-primary" id="mergeBranchBtn">Merge Feature into Main</button>
          <div id="mergeAnimation" style="margin-top:1rem;"></div>
        </div>
      `
    },
    {
      id: 'w4',
      title: 'Fetch vs Pull',
      duration: '5 min',
      level: 'Intermediate',
      content: `
        <h3>Fetch</h3>
        <p>Downloads changes but does not merge them.</p>
        <h3>Pull</h3>
        <p>Downloads changes and merges them.</p>
        <div class="code-block"><code>git fetch origin\ngit pull origin main</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div style="display:flex;gap:1rem;justify-content:center;">
            <button class="btn btn-outline" id="fetchBtn">Fetch</button>
            <button class="btn btn-primary" id="pullBtn">Pull</button>
          </div>
          <div id="fetchPullOutput" style="margin-top:1rem;text-align:center;"></div>
        </div>
      `
    },
    {
      id: 'w5',
      title: 'Merge Conflicts',
      duration: '10 min',
      level: 'Intermediate',
      content: `
        <h3>What is a Conflict?</h3>
        <p>When two people edit the same line, Git cannot decide which version to keep.</p>
        <div class="code-block"><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD\nCurrent Version\n=======\nIncoming Version\n&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="conflict-box" id="conflictBox">
            <span class="conflict-marker">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</span>\nCurrent Version\n<span class="conflict-separator">=======</span>\nIncoming Version\n<span class="conflict-marker">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature</span>
          </div>
          <div style="display:flex;gap:0.5rem;justify-content:center;">
            <button class="btn btn-outline" id="keepMineBtn">Keep Mine</button>
            <button class="btn btn-outline" id="keepTheirsBtn">Keep Theirs</button>
            <button class="btn btn-primary" id="keepBothBtn">Keep Both</button>
          </div>
          <div id="conflictResult" style="margin-top:1rem;text-align:center;"></div>
        </div>
      `
    },
    {
      id: 'w6',
      title: 'Cherry Pick',
      duration: '6 min',
      level: 'Advanced',
      content: `
        <h3>Cherry Pick</h3>
        <p>Copy one specific commit to your current branch.</p>
        <div class="code-block"><code>git cherry-pick abc1234</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="form-group">
            <label>Commit Hash</label>
            <input type="text" id="cherryHash" value="abc1234" style="width:100%;font-family:monospace;">
          </div>
          <button class="btn btn-primary" id="cherryPickBtn">Cherry Pick</button>
          <div id="cherryResult" style="margin-top:1rem;"></div>
        </div>
      `
    },
    {
      id: 'w7',
      title: 'Reset, Revert & Stash',
      duration: '10 min',
      level: 'Advanced',
      content: `
        <h3>Reset</h3>
        <p>Move branch pointer. Can be soft, mixed, or hard.</p>
        <div class="code-block"><code>git reset --soft HEAD~1\ngit reset --mixed HEAD~1\ngit reset --hard HEAD~1</code></div>
        <h3>Revert</h3>
        <p>Create a new commit that undoes a previous commit.</p>
        <div class="code-block"><code>git revert abc1234</code></div>
        <h3>Stash</h3>
        <p>Temporarily save changes without committing.</p>
        <div class="code-block"><code>git stash\ngit stash pop</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div style="display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-outline" id="softResetBtn">Soft Reset</button>
            <button class="btn btn-outline" id="mixedResetBtn">Mixed Reset</button>
            <button class="btn btn-danger" id="hardResetBtn">Hard Reset</button>
            <button class="btn btn-primary" id="stashBtn">Stash</button>
          </div>
          <div id="resetOutput" style="margin-top:1rem;text-align:center;color:var(--text-secondary);"></div>
        </div>
      `
    },
    {
      id: 'w8',
      title: 'Pull Requests',
      duration: '8 min',
      level: 'Intermediate',
      content: `
        <h3>Pull Request (PR)</h3>
        <p>A request to merge your branch into another branch. It lets teammates review your code.</p>
        <ol>
          <li>Push your branch</li>
          <li>Open PR on GitHub</li>
          <li>Teammates review</li>
          <li>Merge</li>
        </ol>
      `,
      interactive: `
        <div class="git-flow-container">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;">
            <div>Feature Branch</div>
            <i class="ph ph-arrow-right"></i>
            <div>Pull Request</div>
            <i class="ph ph-arrow-right"></i>
            <div>Review</div>
            <i class="ph ph-arrow-right"></i>
            <div>Merge</div>
          </div>
          <button class="btn btn-primary" id="openPRBtn" style="margin-top:1rem;">Open Pull Request</button>
          <div id="prOutput" style="margin-top:1rem;text-align:center;"></div>
        </div>
      `
    },
    {
      id: 'w9',
      title: 'Issues, Milestones & Releases',
      duration: '6 min',
      level: 'Intermediate',
      content: `
        <h3>Issues</h3>
        <p>Track bugs, tasks, and feature requests.</p>
        <h3>Milestones</h3>
        <p>Group issues by deadline or goal.</p>
        <h3>Releases</h3>
        <p>Package versions of your project.</p>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="form-group">
            <label>Create an Issue</label>
            <input type="text" id="issueTitle" placeholder="Bug: login button not working" style="width:100%;">
          </div>
          <button class="btn btn-primary" id="createIssueBtn">Create Issue</button>
          <div id="issueList" style="margin-top:1rem;"></div>
        </div>
      `
    },
    {
      id: 'w10',
      title: 'Delete a Branch',
      duration: '4 min',
      level: 'Intermediate',
      content: `
        <h3>Delete a Branch</h3>
        <p>After merging a feature branch, clean it up with <code>git branch -d</code>.</p>
        <div class="code-block"><code>git branch -d feature-login</code></div>
        <p>Use <code>-D</code> to force delete a branch that has not been merged.</p>
        <div class="code-block"><code>git branch -D feature-login</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <h4>Local Branches</h4>
          <div id="branchList" style="display:flex;flex-direction:column;gap:0.5rem;margin:1rem 0;">
            <div class="branch-item" data-branch="main" style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.75rem;background:var(--bg-hover);border-radius:var(--radius-md);">
              <span><i class="ph ph-git-branch"></i> main</span>
              <span class="lesson-tag" style="background:var(--color-success);color:white;">Active</span>
            </div>
            <div class="branch-item" data-branch="feature-login" style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.75rem;background:var(--bg-hover);border-radius:var(--radius-md);">
              <span><i class="ph ph-git-branch"></i> feature-login</span>
              <button class="btn btn-sm btn-danger delete-branch-btn" data-branch="feature-login">Delete</button>
            </div>
            <div class="branch-item" data-branch="old-experiment" style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.75rem;background:var(--bg-hover);border-radius:var(--radius-md);">
              <span><i class="ph ph-git-branch"></i> old-experiment</span>
              <button class="btn btn-sm btn-danger delete-branch-btn" data-branch="old-experiment">Delete</button>
            </div>
          </div>
          <div id="deleteBranchOutput" style="color:var(--text-secondary);"></div>
        </div>
      `
    },
    {
      id: 'w11',
      title: 'Milestones',
      duration: '5 min',
      level: 'Intermediate',
      content: `
        <h3>Milestones</h3>
        <p>Milestones group issues by a deadline or goal. They help teams track progress toward a release.</p>
        <div class="code-block"><code>On GitHub: Issues → Milestones → New milestone</code></div>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="form-group">
            <label>Milestone Title</label>
            <input type="text" id="milestoneTitle" placeholder="v1.0 Release" style="width:100%;">
          </div>
          <div class="form-group">
            <label>Due Date</label>
            <input type="date" id="milestoneDate" style="width:100%;">
          </div>
          <button class="btn btn-primary" id="createMilestoneBtn">Create Milestone</button>
          <div id="milestoneOutput" style="margin-top:1rem;"></div>
        </div>
      `
    },
    {
      id: 'w12',
      title: 'GitHub Projects (Kanban)',
      duration: '7 min',
      level: 'Intermediate',
      content: `
        <h3>GitHub Projects</h3>
        <p>A Kanban board helps teams visualize work. Move cards between columns as tasks progress.</p>
        <p>Columns usually include: <strong>To Do</strong>, <strong>In Progress</strong>, and <strong>Done</strong>.</p>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="kanban-board" id="kanbanBoard" style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;min-height:200px;">
            <div class="kanban-column" data-column="todo" style="background:var(--bg-hover);border-radius:var(--radius-md);padding:0.75rem;">
              <h5 style="margin-bottom:0.75rem;">To Do</h5>
              <div class="kanban-cards" style="display:flex;flex-direction:column;gap:0.5rem;min-height:100px;">
                <div class="kanban-card" draggable="true" data-card="Setup repo" style="padding:0.5rem;background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius-sm);cursor:grab;">Setup repo</div>
                <div class="kanban-card" draggable="true" data-card="Add README" style="padding:0.5rem;background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius-sm);cursor:grab;">Add README</div>
              </div>
            </div>
            <div class="kanban-column" data-column="inprogress" style="background:var(--bg-hover);border-radius:var(--radius-md);padding:0.75rem;">
              <h5 style="margin-bottom:0.75rem;">In Progress</h5>
              <div class="kanban-cards" style="display:flex;flex-direction:column;gap:0.5rem;min-height:100px;">
                <div class="kanban-card" draggable="true" data-card="Design UI" style="padding:0.5rem;background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius-sm);cursor:grab;">Design UI</div>
              </div>
            </div>
            <div class="kanban-column" data-column="done" style="background:var(--bg-hover);border-radius:var(--radius-md);padding:0.75rem;">
              <h5 style="margin-bottom:0.75rem;">Done</h5>
              <div class="kanban-cards" style="display:flex;flex-direction:column;gap:0.5rem;min-height:100px;"></div>
            </div>
          </div>
          <p style="margin-top:1rem;color:var(--text-secondary);font-size:0.9rem;">Drag cards between columns to update status.</p>
        </div>
      `
    },
    {
      id: 'w13',
      title: 'Releases & Version Tags',
      duration: '5 min',
      level: 'Intermediate',
      content: `
        <h3>Releases</h3>
        <p>Releases package versions of your project. Use semantic versioning like <code>v1.0.0</code>.</p>
        <div class="code-block"><code>git tag -a v1.0.0 -m "First stable release"</code></div>
        <p>Push tags to GitHub with <code>git push origin --tags</code>.</p>
      `,
      interactive: `
        <div class="git-flow-container">
          <div class="form-group">
            <label>Version Tag</label>
            <input type="text" id="releaseTag" value="v1.0.0" style="width:100%;font-family:monospace;">
          </div>
          <div class="form-group">
            <label>Release Title</label>
            <input type="text" id="releaseTitle" placeholder="First stable release" style="width:100%;">
          </div>
          <button class="btn btn-primary" id="createReleaseBtn">Create Release</button>
          <div id="releaseOutput" style="margin-top:1rem;"></div>
        </div>
      `
    }
  ],

  simulationSteps: [
    {
      id: 's1',
      title: 'Create Repository',
      description: 'Initialize a new Git repository for the Library Management System.',
      command: 'git init',
      completed: false
    },
    {
      id: 's2',
      title: 'Clone Repository',
      description: 'Clone the remote repository to your local machine.',
      command: 'git clone https://github.com/university/library-system.git',
      completed: false
    },
    {
      id: 's3',
      title: 'Create Branch',
      description: 'Create a feature branch for adding book search.',
      command: 'git checkout -b feature/book-search',
      completed: false
    },
    {
      id: 's4',
      title: 'Edit Files',
      description: 'Add the book search function to search.js.',
      command: 'echo "function searchBooks() {}" > search.js',
      completed: false
    },
    {
      id: 's5',
      title: 'Stage Changes',
      description: 'Add your changes to the staging area.',
      command: 'git add search.js',
      completed: false
    },
    {
      id: 's6',
      title: 'Commit Changes',
      description: 'Save your changes with a clear message.',
      command: 'git commit -m "Add book search feature"',
      completed: false
    },
    {
      id: 's7',
      title: 'Push Branch',
      description: 'Upload your branch to GitHub.',
      command: 'git push origin feature/book-search',
      completed: false
    },
    {
      id: 's8',
      title: 'Pull Latest',
      description: 'Get the latest changes from main.',
      command: 'git pull origin main',
      completed: false
    },
    {
      id: 's9',
      title: 'Resolve Conflict',
      description: 'Fix the merge conflict in search.js.',
      command: 'git merge main',
      completed: false
    },
    {
      id: 's10',
      title: 'Create Pull Request',
      description: 'Open a PR to merge your feature into main.',
      command: 'gh pr create',
      completed: false
    },
    {
      id: 's11',
      title: 'Merge Pull Request',
      description: 'Merge your code after review.',
      command: 'git merge feature/book-search',
      completed: false
    }
  ],

  quizQuestions: [
    {
      id: 'q1',
      question: 'What does git init do?',
      options: ['Creates a new branch', 'Initializes a new repository', 'Pushes code to GitHub', 'Downloads a repository'],
      answer: 1
    },
    {
      id: 'q2',
      question: 'Which command stages all changes?',
      options: ['git commit', 'git push', 'git add .', 'git pull'],
      answer: 2
    },
    {
      id: 'q3',
      question: 'What is the purpose of a branch?',
      options: ['Delete code', 'Work on features without breaking main', 'Upload code faster', 'Ignore files'],
      answer: 1
    },
    {
      id: 'q4',
      question: 'Which command downloads changes and merges them?',
      options: ['git fetch', 'git pull', 'git clone', 'git cherry-pick'],
      answer: 1
    },
    {
      id: 'q5',
      question: 'What does git stash do?',
      options: ['Deletes files', 'Saves changes temporarily', 'Pushes to GitHub', 'Shows history'],
      answer: 1
    },
    {
      id: 'q6',
      question: 'Which file tells Git what to ignore?',
      options: ['README.md', '.gitignore', 'package.json', 'LICENSE'],
      answer: 1
    },
    {
      id: 'q7',
      question: 'What is a Pull Request?',
      options: ['A command to delete branches', 'A request to merge code', 'A way to clone faster', 'A git log option'],
      answer: 1
    },
    {
      id: 'q8',
      question: 'Which command copies one specific commit?',
      options: ['git merge', 'git revert', 'git cherry-pick', 'git reset'],
      answer: 2
    },
    {
      id: 'q9',
      type: 'truefalse',
      question: 'git pull downloads changes and merges them automatically.',
      answer: true
    },
    {
      id: 'q10',
      type: 'truefalse',
      question: 'git branch -D force-deletes a branch even if it is not merged.',
      answer: true
    },
    {
      id: 'q11',
      type: 'match',
      question: 'Match each command to what it does.',
      pairs: [
        { command: 'git init', description: 'Create a new repository' },
        { command: 'git add .', description: 'Stage all changes' },
        { command: 'git commit -m "msg"', description: 'Save a snapshot' },
        { command: 'git push', description: 'Upload commits to remote' }
      ]
    },
    {
      id: 'q12',
      type: 'command',
      question: 'You want to temporarily save uncommitted changes. Which command do you use?',
      options: ['git stash', 'git reset', 'git revert', 'git clean'],
      answer: 0
    }
  ],

  achievements: [
    {
      id: 'first_steps',
      title: 'First Steps',
      description: 'Complete your first lesson.',
      icon: 'ph-footprints',
      condition: (progress) => progress.completedLessons.length >= 1
    },
    {
      id: 'basic_grad',
      title: 'Basic Graduate',
      description: 'Complete all Basic Git & GitHub lessons.',
      icon: 'ph-plant',
      condition: (progress, data) => {
        const basicIds = data.basicLessons.map(l => l.id);
        return basicIds.every(id => progress.completedLessons.includes(id));
      }
    },
    {
      id: 'workflow_wizard',
      title: 'Workflow Wizard',
      description: 'Complete all Project Workflow lessons.',
      icon: 'ph-rocket',
      condition: (progress, data) => {
        const workflowIds = data.workflowLessons.map(l => l.id);
        return workflowIds.every(id => progress.completedLessons.includes(id));
      }
    },
    {
      id: 'quiz_champion',
      title: 'Quiz Champion',
      description: 'Score 100% on the quiz.',
      icon: 'ph-trophy',
      condition: (progress) => progress.quizBestScore === 100
    },
    {
      id: 'simulation_complete',
      title: 'Project Ready',
      description: 'Complete the Library Management System simulation.',
      icon: 'ph-target',
      condition: (progress) => progress.simulationCompleted
    },
    {
      id: 'night_owl',
      title: 'Night Owl',
      description: 'Use dark mode.',
      icon: 'ph-moon',
      condition: (progress) => progress.settings?.theme === 'dark'
    }
  ],

  practiceExamples: [
    {
      id: 'p1',
      title: 'HTML Welcome Page',
      type: 'html',
      code: '<h1>Hello, Git!</h1>\n<p>Welcome to version control.</p>'
    },
    {
      id: 'p2',
      title: 'Git Command Cheatsheet',
      type: 'text',
      code: 'git init\ngit add .\ngit commit -m "message"\ngit push origin main'
    },
    {
      id: 'p3',
      title: 'README.md Template',
      type: 'markdown',
      code: '# Project Title\n\n## Description\n\n## Installation\n\n## Usage\n\n## Contributors'
    }
  ],

  flashcards: [
    { front: 'git init', back: 'Initialize a new Git repository.' },
    { front: 'git clone URL', back: 'Download a copy of a remote repository.' },
    { front: 'git add .', back: 'Stage all changed files.' },
    { front: 'git commit -m "msg"', back: 'Save a snapshot of staged changes.' },
    { front: 'git push', back: 'Upload local commits to a remote repository.' },
    { front: 'git pull', back: 'Download and merge remote changes.' },
    { front: 'git branch', back: 'List branches in the repository.' },
    { front: 'git checkout -b name', back: 'Create and switch to a new branch.' },
    { front: 'git merge', back: 'Combine one branch into another.' },
    { front: 'git stash', back: 'Temporarily save uncommitted changes.' },
    { front: 'git cherry-pick', back: 'Copy a specific commit to the current branch.' },
    { front: '.gitignore', back: 'A file that tells Git which files to ignore.' }
  ],

  miniChallenges: [
    {
      id: 'c1',
      title: 'Fix the Repository',
      description: 'You accidentally committed a large file. Which command undoes the last commit while keeping changes?',
      options: ['git reset --hard HEAD~1', 'git reset --soft HEAD~1', 'git revert HEAD'],
      answer: 1,
      explanation: '--soft keeps your changes in the working directory so you can fix the commit.'
    },
    {
      id: 'c2',
      title: 'Resolve the Conflict',
      description: 'A merge conflict marker shows incoming changes you want to keep. Which resolution should you choose?',
      options: ['Keep mine', 'Keep theirs', 'Keep both'],
      answer: 1,
      explanation: '"Theirs" refers to the incoming branch changes.'
    },
    {
      id: 'c3',
      title: 'Push a Branch',
      description: 'You created a local feature branch. Which command uploads it to GitHub?',
      options: ['git push', 'git push origin feature-name', 'git push origin main'],
      answer: 1,
      explanation: 'You must specify the remote and branch name to push a new branch.'
    },
    {
      id: 'c4',
      title: 'Recover Deleted Commit',
      description: 'After a soft reset, how do you restore your stashed changes?',
      options: ['git stash pop', 'git stash drop', 'git reset --hard'],
      answer: 0,
      explanation: 'git stash pop restores stashed changes into the working directory.'
    }
  ]
};
