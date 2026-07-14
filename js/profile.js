const Profile = {
  init() {
    this.render();
  },

  render() {
    const container = document.getElementById('profileContainer');
    if (!container) return;

    const state = Progress.load();
    const stats = Progress.getStats();
    const badges = Progress.getUnlockedBadges();

    const recentActivity = state.completedLessons.slice(-5).map((id) => {
      const lesson = [...AppData.basicLessons, ...AppData.workflowLessons].find((l) => l.id === id);
      return lesson ? lesson.title : id;
    });

    const continueTarget = Progress.getContinueTarget();
    const certificateUnlocked = Progress.isCertificateUnlocked();
    const hasCertificate = Progress.hasCertificate();
    const certificateDate = state.certificateDate ? new Date(state.certificateDate).toLocaleDateString() : null;

    container.innerHTML = `
      <div class="profile-card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius-lg);padding:2rem;text-align:center;margin-bottom:1.5rem;">
        <div style="width:80px;height:80px;background:linear-gradient(135deg,var(--color-primary),var(--color-secondary));border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;color:white;font-size:2rem;">
          <i class="ph ph-user"></i>
        </div>
        <h2>${state.userName || 'Student'}</h2>
        <p style="color:var(--text-secondary);">${state.userName ? 'Welcome back!' : 'Set your name in Account'}</p>
        ${continueTarget ? `
          <div style="margin-top:1.25rem;">
            <button class="btn btn-primary" id="continueLearningBtn">
              <i class="ph ph-play-circle"></i> Continue: ${continueTarget.title}
            </button>
          </div>
        ` : '<div style="margin-top:1.25rem;color:var(--color-success);font-weight:600;"><i class="ph ph-check-circle"></i> All lessons complete!</div>'}
      </div>

      <div class="git-flow-container" style="text-align:center;">
        <h3><i class="ph ph-certificate"></i> Certificate</h3>
        ${hasCertificate ? `
          <p style="color:var(--color-success);font-weight:600;margin:0.75rem 0;"><i class="ph ph-check-circle"></i> Certificate earned on ${certificateDate}</p>
          <button class="btn btn-primary" id="viewCertificateBtn"><i class="ph ph-eye"></i> View Certificate</button>
        ` : certificateUnlocked ? `
          <p style="color:var(--text-secondary);margin:0.75rem 0;">You have reached 50% progress. Create your certificate now!</p>
          <button class="btn btn-primary" id="createCertificateBtn"><i class="ph ph-certificate"></i> Create Certificate</button>
          ${!state.userName ? '<p style="color:var(--color-danger);font-size:0.85rem;margin-top:0.5rem;">Set your name in Account before creating a certificate.</p>' : ''}
        ` : `
          <p style="color:var(--text-secondary);margin:0.75rem 0;">Reach 50% overall progress to unlock your certificate.</p>
          <button class="btn btn-outline" disabled><i class="ph ph-lock-key"></i> Locked</button>
        `}
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">${stats.completed}/${stats.totalLessons}</div>
          <div class="stat-label">Lessons Completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.quizAverage}%</div>
          <div class="stat-label">Best Quiz Score</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.badges}/${stats.totalBadges}</div>
          <div class="stat-label">Badges Earned</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.progressPercent}%</div>
          <div class="stat-label">Overall Progress</div>
        </div>
      </div>

      <div class="git-flow-container">
        <h4><i class="ph ph-medal"></i> Badges</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1rem;margin-top:1rem;">
          ${badges.map((badge) => `
            <div class="achievement-card unlocked">
              <div class="achievement-icon"><i class="ph ${badge.icon}"></i></div>
              <h4>${badge.title}</h4>
              <p>${badge.description}</p>
            </div>
          `).join('')}
          ${badges.length === 0 ? '<p style="color:var(--text-secondary);grid-column:1/-1;">Complete lessons and quizzes to earn badges!</p>' : ''}
        </div>
      </div>

      <div class="git-flow-container">
        <h4><i class="ph ph-clock-counter-clockwise"></i> Recent Activity</h4>
        ${recentActivity.length > 0 ? `
          <ul style="margin-top:0.5rem;padding-left:1.25rem;color:var(--text-secondary);">
            ${recentActivity.map((title) => `<li>Completed: ${title}</li>`).join('')}
          </ul>
        ` : '<p style="color:var(--text-secondary);">No recent activity.</p>'}
      </div>

      <div class="git-flow-container">
        <h4><i class="ph ph-download-simple"></i> Data</h4>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:1rem;">
          <button class="btn btn-outline" id="exportDataBtn"><i class="ph ph-download-simple"></i> Export Progress</button>
          <button class="btn btn-danger" id="resetDataBtn"><i class="ph ph-trash"></i> Reset Progress</button>
        </div>
      </div>
    `;

    document.getElementById('exportDataBtn').addEventListener('click', () => this.exportData());
    document.getElementById('resetDataBtn').addEventListener('click', () => {
      if (confirm('Are you sure? This will delete all progress.')) {
        Progress.resetAll();
      }
    });

    const continueBtn = document.getElementById('continueLearningBtn');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        const target = Progress.getContinueTarget();
        if (!target) return;
        if (target.type === 'basic' || target.type === 'workflow') {
          window.location.hash = target.type;
          setTimeout(() => Lessons.open(target.lessonId), 100);
        } else if (target.type === 'simulation') {
          window.location.hash = 'simulation';
        } else if (target.type === 'quiz') {
          window.location.hash = 'quiz';
        }
      });
    }

    const createCertificateBtn = document.getElementById('createCertificateBtn');
    if (createCertificateBtn) {
      createCertificateBtn.addEventListener('click', () => {
        const state = Progress.load();
        if (!state.userName) {
          alert('Please set your name in Account before creating a certificate.');
          return;
        }
        if (Progress.createCertificate()) {
          this.render();
          this.showCertificateModal();
        }
      });
    }

    const viewCertificateBtn = document.getElementById('viewCertificateBtn');
    if (viewCertificateBtn) {
      viewCertificateBtn.addEventListener('click', () => this.showCertificateModal());
    }
  },

  showCertificateModal() {
    const state = Progress.load();
    if (!state.certificateCreated) return;

    const stats = Progress.getStats();
    const existing = document.getElementById('certificateModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'certificateModal';
    modal.innerHTML = `
      <div class="modal-backdrop"></div>
      <div class="modal-content" style="max-width:640px;">
        <div class="modal-header">
          <h3>Certificate of Completion</h3>
          <button class="modal-close" id="closeCertificateModal">&times;</button>
        </div>
        <div class="modal-body" style="text-align:center;">
          <div class="certificate" style="border:3px solid var(--color-primary);border-radius:var(--radius-lg);padding:2.5rem;background:linear-gradient(135deg,var(--bg-card),var(--bg-hover));">
            <i class="ph ph-certificate" style="font-size:3.5rem;color:var(--color-warning);"></i>
            <h2 style="margin:1rem 0 0.25rem;">Certificate of Achievement</h2>
            <p style="color:var(--text-secondary);">This certifies that</p>
            <h1 style="font-size:2rem;margin:1rem 0;color:var(--color-primary);">${state.userName}</h1>
            <p style="color:var(--text-secondary);">has successfully completed</p>
            <h3>Git & GitHub Interactive Learning Portal</h3>
            <p style="margin:1rem 0;color:var(--text-secondary);">with <strong>${stats.progressPercent}%</strong> overall progress</p>
            <p style="color:var(--text-muted);font-size:0.9rem;">Awarded on ${new Date(state.certificateDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <button class="btn btn-outline" id="downloadCertificateBtn" style="margin-top:1.5rem;"><i class="ph ph-download-simple"></i> Download as JSON</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('.modal-backdrop').addEventListener('click', () => modal.remove());
    document.getElementById('closeCertificateModal').addEventListener('click', () => modal.remove());
    document.getElementById('downloadCertificateBtn').addEventListener('click', () => {
      const certData = {
        name: state.userName,
        course: 'Git & GitHub Interactive Learning Portal',
        progress: stats.progressPercent,
        date: state.certificateDate
      };
      const blob = new Blob([JSON.stringify(certData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `certificate-${state.userName.replace(/\s+/g, '-').toLowerCase()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  },

  exportData() {
    const data = Progress.load();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'git-learn-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  }
};
