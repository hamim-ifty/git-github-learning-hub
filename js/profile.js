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

    container.innerHTML = `
      <div class="profile-card" style="background:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius-lg);padding:2rem;text-align:center;margin-bottom:1.5rem;">
        <div style="width:80px;height:80px;background:linear-gradient(135deg,var(--color-primary),var(--color-secondary));border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;color:white;font-size:2rem;">
          <i class="ph ph-user"></i>
        </div>
        <h2>${state.userName || 'Student'}</h2>
        <p style="color:var(--text-secondary);">${state.userName ? 'Welcome back!' : 'Set your name in Account'}</p>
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
