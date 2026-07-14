const App = {
  init() {
    this.setupSidebar();
    this.setupAccountModal();
    this.setupLessonModal();
    this.setupTheme();
    this.setupAchievementToast();

    // Restore last visited page or default to home
    const saved = Progress.load();
    if (saved.settings.lastVisited && saved.settings.lastVisited !== 'home') {
      window.location.hash = saved.settings.lastVisited;
    }

    Router.init();
    this.updateStats();
    Progress.checkAchievements();
  },

  setupSidebar() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });
    }

    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
          sidebar.classList.remove('open');
        }
      }
    });
  },

  setupAccountModal() {
    const accountBtn = document.getElementById('accountBtn');
    const modal = document.getElementById('accountModal');
    const closeBtn = document.getElementById('closeAccountModal');
    const backdrop = modal.querySelector('.modal-backdrop');
    const nameInput = document.getElementById('studentNameInput');
    const deleteBtn = document.getElementById('deleteEverythingBtn');

    if (accountBtn) {
      accountBtn.addEventListener('click', () => {
        nameInput.value = Progress.getUserName();
        const canChange = Progress.canChangeName();
        const lockedMessage = document.getElementById('nameLockedMessage');
        nameInput.disabled = !canChange;
        nameInput.title = canChange ? '' : 'Name cannot be changed after creating a certificate.';
        if (lockedMessage) lockedMessage.style.display = canChange ? 'none' : 'block';
        if (!canChange) {
          nameInput.style.backgroundColor = 'var(--bg-hover)';
          nameInput.style.cursor = 'not-allowed';
        } else {
          nameInput.style.backgroundColor = '';
          nameInput.style.cursor = '';
        }
        modal.classList.add('active');
      });
    }

    const closeModal = () => modal.classList.remove('active');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    nameInput.addEventListener('input', (e) => {
      if (!Progress.canChangeName()) {
        e.preventDefault();
        nameInput.value = Progress.getUserName();
        return;
      }
      Progress.setUserName(e.target.value.trim());
      this.updateStats();
    });

    deleteBtn.addEventListener('click', () => {
      if (confirm('This will permanently delete ALL your progress, settings, and saved code. Are you sure?')) {
        Progress.resetAll();
      }
    });
  },

  setupLessonModal() {
    const modal = document.getElementById('lessonModal');
    const closeBtn = document.getElementById('closeLessonModal');
    const backdrop = modal.querySelector('.modal-backdrop');
    const markBtn = document.getElementById('markCompleteBtn');
    const nextBtn = document.getElementById('nextLessonBtn');
    const prevBtn = document.getElementById('prevLessonBtn');

    const closeModal = () => Lessons.close();
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    if (markBtn) {
      markBtn.addEventListener('click', () => Lessons.markComplete());
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => Lessons.next());
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => Lessons.previous());
    }
  },

  setupTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = Progress.getSetting('theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        Progress.setSetting('theme', next);
        Settings.applyTheme();
      });
    }
    Settings.applyTheme();
  },

  setupAchievementToast() {
    window.showAchievement = (badgeId) => {
      const badge = AppData.achievements.find((a) => a.id === badgeId);
      if (!badge) return;

      const toast = document.createElement('div');
      toast.style.cssText = `
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-lg);
        padding: 1rem 1.25rem;
        box-shadow: var(--shadow-lg);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 300;
        animation: slideUp 0.4s ease;
      `;
      toast.innerHTML = `
        <i class="ph ${badge.icon}" style="font-size:1.75rem;color:var(--color-warning);"></i>
        <div>
          <div style="font-weight:700;">Achievement Unlocked!</div>
          <div style="font-size:0.9rem;color:var(--text-secondary);">${badge.title}</div>
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
      }, 4000);
    };
  },

  updateStats() {
    const stats = Progress.getStats();
    const els = {
      lessonsCompleted: document.getElementById('lessonsCompleted'),
      quizAverage: document.getElementById('quizAverage'),
      badgesEarned: document.getElementById('badgesEarned'),
      progressPercent: document.getElementById('progressPercent')
    };

    if (els.lessonsCompleted) els.lessonsCompleted.textContent = stats.completed;
    if (els.quizAverage) els.quizAverage.textContent = stats.quizAverage + '%';
    if (els.badgesEarned) els.badgesEarned.textContent = stats.badges;
    if (els.progressPercent) els.progressPercent.textContent = stats.progressPercent + '%';
  }
};

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
