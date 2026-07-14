const Lessons = {
  currentLesson: null,
  currentList: [],

  render(type) {
    const containerId = type === 'basic' ? 'basicLessons' : 'workflowLessons';
    const container = document.getElementById(containerId);
    if (!container) return;

    this.currentList = type === 'basic' ? AppData.basicLessons : AppData.workflowLessons;

    container.innerHTML = this.currentList.map((lesson, index) => {
      const isComplete = Progress.isLessonComplete(lesson.id);
      const isLocked = index > 0 && !Progress.isLessonComplete(this.currentList[index - 1].id);

      return `
        <div class="lesson-card ${isComplete ? 'completed' : ''} ${isLocked ? 'locked' : ''}" data-lesson="${lesson.id}">
          <div class="lesson-status">
            ${isComplete ? '<i class="ph ph-check"></i>' : `<span>${index + 1}</span>`}
          </div>
          <div class="lesson-info">
            <h4>${lesson.title}</h4>
            <p>${lesson.duration} · ${lesson.level}</p>
            ${isLocked ? '<span class="lesson-tag"><i class="ph ph-lock-key"></i> Locked</span>' : ''}
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.lesson-card:not(.locked)').forEach((card) => {
      card.addEventListener('click', () => this.open(card.dataset.lesson));
    });
  },

  open(lessonId) {
    const lesson = [...AppData.basicLessons, ...AppData.workflowLessons].find((l) => l.id === lessonId);
    if (!lesson) return;

    this.currentLesson = lesson;
    const modal = document.getElementById('lessonModal');
    const title = document.getElementById('lessonModalTitle');
    const body = document.getElementById('lessonModalBody');

    title.innerHTML = lesson.title;
    body.innerHTML = `
      <div class="lesson-content">
        ${lesson.content}
      </div>
      <div class="lesson-interactive">
        <h4 style="margin:1.5rem 0 0.75rem;"><i class="ph ph-hand-tap"></i> Try It</h4>
        ${lesson.interactive}
      </div>
    `;

    const markBtn = document.getElementById('markCompleteBtn');
    markBtn.textContent = Progress.isLessonComplete(lesson.id) ? 'Completed' : 'Mark as Complete';
    markBtn.disabled = Progress.isLessonComplete(lesson.id);

    modal.classList.add('active');
    this.attachInteractiveEvents(lesson);
  },

  close() {
    document.getElementById('lessonModal').classList.remove('active');
    this.currentLesson = null;
  },

  markComplete() {
    if (!this.currentLesson) return;
    Progress.completeLesson(this.currentLesson.id);

    const markBtn = document.getElementById('markCompleteBtn');
    markBtn.textContent = 'Completed';
    markBtn.disabled = true;

    const card = document.querySelector(`.lesson-card[data-lesson="${this.currentLesson.id}"]`);
    if (card) {
      card.classList.add('completed');
      card.querySelector('.lesson-status').innerHTML = '<i class="ph ph-check"></i>';
    }

    App.updateStats();
  },

  next() {
    if (!this.currentLesson) return;
    const index = this.currentList.findIndex((l) => l.id === this.currentLesson.id);
    if (index < this.currentList.length - 1) {
      this.open(this.currentList[index + 1].id);
    }
  },

  previous() {
    if (!this.currentLesson) return;
    const index = this.currentList.findIndex((l) => l.id === this.currentLesson.id);
    if (index > 0) {
      this.open(this.currentList[index - 1].id);
    }
  },

  attachInteractiveEvents(lesson) {
    setTimeout(() => {
      // Version slider
      const slider = document.getElementById('versionSlider');
      if (slider) {
        slider.addEventListener('input', (e) => {
          const versions = ['Hello World', 'Added CSS', 'Added JavaScript'];
          document.getElementById('versionPreview').innerHTML = `<strong>Version ${e.target.value}:</strong> ${versions[e.target.value - 1]}`;
        });
      }

      // git init demo
      const initBtn = document.getElementById('initRepoBtn');
      if (initBtn) {
        initBtn.addEventListener('click', () => {
          document.getElementById('repoStatus').innerHTML = '<i class="ph ph-check-circle" style="color:var(--color-success);"></i> Repository initialized! <code>.git</code> folder created.';
        });
      }

      // Clone demo
      const cloneBtn = document.getElementById('cloneBtn');
      if (cloneBtn) {
        cloneBtn.addEventListener('click', () => {
          const url = document.getElementById('cloneUrl').value;
          document.getElementById('cloneOutput').innerHTML = `Cloning into 'project'...<br>remote: Enumerating objects: 12<br>remote: Total 12<br>Receiving objects: 100% (12/12), done.<br>Resolving deltas: 100% (2/2), done.`;
        });
      }

      // Drag and drop staging
      this.setupDragAndDrop();

      // Commit button
      const commitBtn = document.getElementById('commitBtn');
      if (commitBtn) {
        commitBtn.addEventListener('click', () => {
          const msg = document.getElementById('commitMsg').value || 'Initial commit';
          const staged = document.querySelectorAll('#stagingArea .file-chip');
          const repo = document.querySelector('#repository .stage-files');
          if (staged.length === 0) {
            document.getElementById('commitOutput').innerHTML = '<span style="color:var(--color-danger);">Nothing staged! Add files first.</span>';
            return;
          }
          staged.forEach((chip) => repo.appendChild(chip));
          document.getElementById('commitOutput').innerHTML = `<span style="color:var(--color-success);"><i class="ph ph-check"></i> Committed: "${msg}"</span>`;
        });
      }

      // Push/Pull demo
      const pushBtn = document.getElementById('pushDemoBtn');
      const pullBtn = document.getElementById('pullDemoBtn');
      const ppOutput = document.getElementById('pushPullOutput');
      if (pushBtn) {
        pushBtn.addEventListener('click', () => {
          ppOutput.innerHTML = '<i class="ph ph-arrow-up" style="color:var(--color-success);"></i> Pushed 3 commits to origin/main';
        });
      }
      if (pullBtn) {
        pullBtn.addEventListener('click', () => {
          ppOutput.innerHTML = '<i class="ph ph-arrow-down" style="color:var(--color-primary);"></i> Pulled 2 commits from origin/main';
        });
      }

      // Log graph
      const logGraph = document.getElementById('logGraph');
      const addLogCommitBtn = document.getElementById('addLogCommitBtn');
      if (logGraph && addLogCommitBtn) {
        let commits = ['Initial commit', 'Add navbar', 'Fix typo'];
        const renderLog = () => {
          logGraph.innerHTML = commits.map((c, i) => `
            <div class="branch-row">
              <span class="branch-name">main</span>
              <div class="commits">
                ${Array(i + 1).fill(0).map(() => '<div class="commit-dot"><i class="ph ph-check"></i></div>').join('<div class="commit-connector"></div>')}
              </div>
              <span style="margin-left:1rem;color:var(--text-secondary);">${c}</span>
            </div>
          `).join('');
        };
        renderLog();
        addLogCommitBtn.addEventListener('click', () => {
          commits.push(`Commit ${commits.length + 1}`);
          renderLog();
        });
      }

      // gitignore editor
      const gitignoreEditor = document.getElementById('gitignoreEditor');
      if (gitignoreEditor) {
        const updateGitignore = () => {
          const lines = gitignoreEditor.value.split('\n');
          document.getElementById('gitignorePreview').innerHTML = `
            <p style="margin-bottom:0.5rem;font-weight:600;">Ignored files:</p>
            <ul style="padding-left:1.25rem;color:var(--text-secondary);">
              ${lines.filter(l => l.trim()).map(l => `<li>${l}</li>`).join('')}
            </ul>
          `;
        };
        gitignoreEditor.addEventListener('input', updateGitignore);
        updateGitignore();
      }

      // Repository structure
      const addFolderBtn = document.getElementById('addFolderBtn');
      if (addFolderBtn) {
        let structure = `project/\n  frontend/\n  backend/\n  database/\n  README.md\n  .gitignore`;
        addFolderBtn.addEventListener('click', () => {
          if (!structure.includes('docs/')) {
            structure += '\n  docs/';
            document.getElementById('structureCode').textContent = structure;
            addFolderBtn.textContent = 'Added!';
            addFolderBtn.disabled = true;
          }
        });
      }

      // Branch graph
      const branchGraph = document.getElementById('branchGraph');
      const createBranchBtn = document.getElementById('createBranchBtn');
      if (branchGraph && createBranchBtn) {
        createBranchBtn.addEventListener('click', () => {
          const name = document.getElementById('branchName').value || 'feature/new-branch';
          branchGraph.innerHTML = `
            <div class="branch-row">
              <span class="branch-name">main</span>
              <div class="commits"><div class="commit-dot"></div><div class="commit-connector"></div><div class="commit-dot"></div></div>
            </div>
            <div class="branch-row">
              <span class="branch-name" style="color:var(--color-secondary);">${name}</span>
              <div class="commits"><div style="width:64px;"></div><div class="commit-connector"></div><div class="commit-dot feature"></div></div>
            </div>
          `;
        });
      }

      // Merge animation
      const mergeBtn = document.getElementById('mergeBranchBtn');
      if (mergeBtn) {
        mergeBtn.addEventListener('click', () => {
          document.getElementById('mergeAnimation').innerHTML = `
            <div style="display:flex;align-items:center;gap:1rem;justify-content:center;animation:fadeIn 0.5s;">
              <div class="commit-dot"></div>
              <div class="commit-dot feature"></div>
              <i class="ph ph-arrow-right"></i>
              <div class="commit-dot" style="background:var(--color-success);"><i class="ph ph-check"></i></div>
            </div>
            <p style="text-align:center;margin-top:0.5rem;color:var(--color-success);">Merged successfully!</p>
          `;
        });
      }

      // Fetch/Pull
      const fetchBtn = document.getElementById('fetchBtn');
      const pullBtn2 = document.getElementById('pullBtn');
      const fpOutput = document.getElementById('fetchPullOutput');
      if (fetchBtn) {
        fetchBtn.addEventListener('click', () => {
          fpOutput.innerHTML = '<i class="ph ph-download-simple"></i> Fetched 3 commits. Not merged yet.';
        });
      }
      if (pullBtn2) {
        pullBtn2.addEventListener('click', () => {
          fpOutput.innerHTML = '<i class="ph ph-git-merge"></i> Pulled and merged 3 commits.';
        });
      }

      // Conflict resolver
      this.setupConflictResolver();

      // Cherry pick
      const cherryBtn = document.getElementById('cherryPickBtn');
      if (cherryBtn) {
        cherryBtn.addEventListener('click', () => {
          const hash = document.getElementById('cherryHash').value;
          document.getElementById('cherryResult').innerHTML = `<span style="color:var(--color-success);"><i class="ph ph-check"></i> Cherry-picked commit ${hash} into current branch.</span>`;
        });
      }

      // Reset/Stash
      const resetOutput = document.getElementById('resetOutput');
      if (document.getElementById('softResetBtn')) {
        document.getElementById('softResetBtn').addEventListener('click', () => {
          resetOutput.innerHTML = 'Soft reset: HEAD moved back, changes kept staged.';
        });
      }
      if (document.getElementById('mixedResetBtn')) {
        document.getElementById('mixedResetBtn').addEventListener('click', () => {
          resetOutput.innerHTML = 'Mixed reset: HEAD moved back, changes unstaged.';
        });
      }
      if (document.getElementById('hardResetBtn')) {
        document.getElementById('hardResetBtn').addEventListener('click', () => {
          if (confirm('Hard reset will delete changes. Continue?')) {
            resetOutput.innerHTML = '<span style="color:var(--color-danger);">Hard reset: changes deleted.</span>';
          }
        });
      }
      if (document.getElementById('stashBtn')) {
        document.getElementById('stashBtn').addEventListener('click', () => {
          resetOutput.innerHTML = 'Changes stashed safely. Use <code>git stash pop</code> to restore.';
        });
      }

      // PR
      const prBtn = document.getElementById('openPRBtn');
      if (prBtn) {
        prBtn.addEventListener('click', () => {
          document.getElementById('prOutput').innerHTML = '<span style="color:var(--color-success);"><i class="ph ph-check"></i> Pull request opened for review.</span>';
        });
      }

      // Issue creation
      const createIssueBtn = document.getElementById('createIssueBtn');
      if (createIssueBtn) {
        createIssueBtn.addEventListener('click', () => {
          const title = document.getElementById('issueTitle').value || 'New Issue';
          const list = document.getElementById('issueList');
          const item = document.createElement('div');
          item.style.cssText = 'padding:0.5rem;background:var(--bg-hover);border-radius:6px;margin-bottom:0.5rem;';
          item.innerHTML = `<i class="ph ph-circle" style="color:var(--color-danger);"></i> ${title}`;
          list.appendChild(item);
          document.getElementById('issueTitle').value = '';
        });
      }

      // Delete branch
      document.querySelectorAll('.delete-branch-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const branch = btn.dataset.branch;
          const item = btn.closest('.branch-item');
          item.style.opacity = '0';
          setTimeout(() => item.remove(), 200);
          document.getElementById('deleteBranchOutput').innerHTML = `<span style="color:var(--color-success);"><i class="ph ph-check"></i> Deleted branch <code>${branch}</code></span>`;
        });
      });

      // Create milestone
      const createMilestoneBtn = document.getElementById('createMilestoneBtn');
      if (createMilestoneBtn) {
        createMilestoneBtn.addEventListener('click', () => {
          const title = document.getElementById('milestoneTitle').value || 'Untitled Milestone';
          const date = document.getElementById('milestoneDate').value;
          const output = document.getElementById('milestoneOutput');
          output.innerHTML = `
            <div style="padding:1rem;background:var(--bg-hover);border-radius:var(--radius-md);">
              <div style="font-weight:600;"><i class="ph ph-flag"></i> ${title}</div>
              ${date ? `<div style="color:var(--text-secondary);font-size:0.9rem;">Due: ${date}</div>` : ''}
              <div style="margin-top:0.75rem;background:var(--bg-body);border-radius:999px;height:8px;overflow:hidden;">
                <div style="width:0%;height:100%;background:var(--color-primary);transition:width 0.5s;"></div>
              </div>
            </div>
          `;
          setTimeout(() => {
            output.querySelector('[style*="width:0%"]').style.width = '35%';
          }, 50);
        });
      }

      // Kanban drag and drop
      this.setupKanban();

      // Create release
      const createReleaseBtn = document.getElementById('createReleaseBtn');
      if (createReleaseBtn) {
        createReleaseBtn.addEventListener('click', () => {
          const tag = document.getElementById('releaseTag').value || 'v1.0.0';
          const title = document.getElementById('releaseTitle').value || 'New Release';
          document.getElementById('releaseOutput').innerHTML = `
            <div style="padding:1rem;background:var(--bg-hover);border-radius:var(--radius-md);">
              <div style="font-weight:600;color:var(--color-success);"><i class="ph ph-tag"></i> ${tag}</div>
              <div style="font-weight:600;">${title}</div>
              <div style="color:var(--text-secondary);font-size:0.9rem;margin-top:0.25rem;">Published just now</div>
            </div>
          `;
        });
      }
    }, 0);
  },

  setupDragAndDrop() {
    const workingDir = document.getElementById('workingDir');
    const stagingArea = document.getElementById('stagingArea');
    const repository = document.getElementById('repository');
    if (!workingDir || !stagingArea || !repository) return;

    const chips = workingDir.querySelectorAll('.file-chip');
    chips.forEach((chip) => {
      chip.draggable = true;
      chip.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', chip.textContent);
        e.dataTransfer.setData('element', 'file-chip');
        chip.classList.add('dragging');
      });
      chip.addEventListener('dragend', () => chip.classList.remove('dragging'));
    });

    [workingDir, stagingArea, repository].forEach((box) => {
      box.addEventListener('dragover', (e) => e.preventDefault());
      box.addEventListener('drop', (e) => {
        e.preventDefault();
        const dragging = document.querySelector('.file-chip.dragging');
        if (dragging) {
          const filesContainer = box.querySelector('.stage-files');
          filesContainer.appendChild(dragging);
        }
      });
    });
  },

  setupConflictResolver() {
    const keepMine = document.getElementById('keepMineBtn');
    const keepTheirs = document.getElementById('keepTheirsBtn');
    const keepBoth = document.getElementById('keepBothBtn');
    const result = document.getElementById('conflictResult');

    if (!keepMine) return;

    keepMine.addEventListener('click', () => {
      result.innerHTML = '<span style="color:var(--color-success);"><i class="ph ph-check"></i> Kept current version.</span>';
    });
    keepTheirs.addEventListener('click', () => {
      result.innerHTML = '<span style="color:var(--color-success);"><i class="ph ph-check"></i> Kept incoming version.</span>';
    });
    keepBoth.addEventListener('click', () => {
      result.innerHTML = '<span style="color:var(--color-success);"><i class="ph ph-check"></i> Kept both versions.</span>';
    });
  },

  setupKanban() {
    const board = document.getElementById('kanbanBoard');
    if (!board) return;

    let draggedCard = null;

    board.querySelectorAll('.kanban-card').forEach((card) => {
      card.addEventListener('dragstart', () => {
        draggedCard = card;
        card.style.opacity = '0.5';
      });
      card.addEventListener('dragend', () => {
        draggedCard = null;
        card.style.opacity = '1';
      });
    });

    board.querySelectorAll('.kanban-cards').forEach((column) => {
      column.addEventListener('dragover', (e) => e.preventDefault());
      column.addEventListener('drop', (e) => {
        e.preventDefault();
        if (draggedCard) {
          column.appendChild(draggedCard);
        }
      });
    });
  }
};
