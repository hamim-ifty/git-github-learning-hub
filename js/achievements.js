const Achievements = {
  render() {
    const container = document.getElementById('achievementsGrid');
    if (!container) return;

    const unlockedIds = Progress.getUnlockedBadges().map((a) => a.id);

    container.innerHTML = AppData.achievements.map((ach) => {
      const unlocked = unlockedIds.includes(ach.id);
      return `
        <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="achievement-icon"><i class="ph ${ach.icon}"></i></div>
          <h4>${ach.title}</h4>
          <p>${ach.description}</p>
          ${unlocked ? '<span style="color:var(--color-success);font-size:0.85rem;font-weight:600;"><i class="ph ph-check"></i> Unlocked</span>' : '<span style="color:var(--text-muted);font-size:0.85rem;"><i class="ph ph-lock-key"></i> Locked</span>'}
        </div>
      `;
    }).join('');
  }
};
