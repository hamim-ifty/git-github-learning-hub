const Settings = {
  init() {
    this.render();
    this.applyTheme();
  },

  render() {
    const container = document.getElementById('settingsContainer');
    if (!container) return;

    const state = Progress.load();
    const isDark = state.settings.theme === 'dark';
    const soundOn = state.settings.sound;
    const speed = state.settings.animationSpeed || 1;

    container.innerHTML = `
      <div class="settings-group">
        <h4><i class="ph ph-paint-brush"></i> Appearance</h4>
        <div class="setting-item">
          <div>
            <div class="setting-label">Dark Mode</div>
            <div class="setting-desc">Switch between light and dark theme.</div>
          </div>
          <div class="toggle-switch ${isDark ? 'active' : ''}" id="themeToggleSetting">
            <div class="toggle-knob"></div>
          </div>
        </div>
      </div>

      <div class="settings-group">
        <h4><i class="ph ph-sliders-horizontal"></i> Preferences</h4>
        <div class="setting-item">
          <div>
            <div class="setting-label">Sound Effects</div>
            <div class="setting-desc">Play sounds on achievements and completions.</div>
          </div>
          <div class="toggle-switch ${soundOn ? 'active' : ''}" id="soundToggleSetting">
            <div class="toggle-knob"></div>
          </div>
        </div>
        <div class="setting-item">
          <div>
            <div class="setting-label">Animation Speed</div>
            <div class="setting-desc">Adjust how fast animations play.</div>
          </div>
          <select id="animationSpeedSetting" style="padding:0.5rem;border-radius:var(--radius-md);border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-primary);">
            <option value="0.5" ${speed === 0.5 ? 'selected' : ''}>Slow</option>
            <option value="1" ${speed === 1 ? 'selected' : ''}>Normal</option>
            <option value="1.5" ${speed === 1.5 ? 'selected' : ''}>Fast</option>
          </select>
        </div>
      </div>

      <div class="settings-group">
        <h4><i class="ph ph-hard-drives"></i> Storage</h4>
        <div class="setting-item">
          <div>
            <div class="setting-label">Local Storage Used</div>
            <div class="setting-desc" id="storageSize">Calculating...</div>
          </div>
          <button class="btn btn-outline btn-sm" id="clearStorageBtn">Clear Cache</button>
        </div>
      </div>

      <div class="settings-group">
        <h4><i class="ph ph-info"></i> About</h4>
        <div class="setting-item">
          <div>
            <div class="setting-label">Version</div>
            <div class="setting-desc">Git & GitHub Learning Portal v1.0.5</div>
          </div>
        </div>
      </div>
    `;

    this.attachEvents();
    this.updateStorageSize();
  },

  attachEvents() {
    const themeToggle = document.getElementById('themeToggleSetting');
    const soundToggle = document.getElementById('soundToggleSetting');
    const speedSelect = document.getElementById('animationSpeedSetting');
    const clearBtn = document.getElementById('clearStorageBtn');

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const newTheme = Progress.getSetting('theme') === 'dark' ? 'light' : 'dark';
        Progress.setSetting('theme', newTheme);
        this.applyTheme();
        this.render();
      });
    }

    if (soundToggle) {
      soundToggle.addEventListener('click', () => {
        Progress.setSetting('sound', !Progress.getSetting('sound'));
        this.render();
      });
    }

    if (speedSelect) {
      speedSelect.addEventListener('change', (e) => {
        Progress.setSetting('animationSpeed', parseFloat(e.target.value));
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (confirm('Clear all cached data? This cannot be undone.')) {
          Progress.resetAll();
        }
      });
    }
  },

  applyTheme() {
    const theme = Progress.getSetting('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);

    const themeIcon = document.querySelector('.theme-icon i');
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'ph ph-sun' : 'ph ph-moon';
    }

    Progress.checkAchievements();
  },

  updateStorageSize() {
    const el = document.getElementById('storageSize');
    if (!el) return;

    let total = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length * 2;
      }
    }
    el.textContent = `Approximately ${(total / 1024).toFixed(2)} KB`;
  }
};
