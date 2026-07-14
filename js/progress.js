const Progress = {
  defaultState: {
    completedLessons: [],
    quizScores: [],
    quizBestScore: 0,
    simulationSteps: {},
    simulationCompleted: false,
    badges: [],
    lastVisited: 'home',
    settings: {
      theme: 'light',
      animationSpeed: 1,
      sound: false
    },
    userName: '',
    practiceCode: {},
    certificateCreated: false,
    certificateDate: null
  },

  load() {
    return Storage.get('progress', this.defaultState);
  },

  save(state) {
    Storage.set('progress', state);
  },

  getState() {
    return this.load();
  },

  completeLesson(lessonId) {
    const state = this.load();
    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId);
      this.save(state);
      this.checkAchievements();
    }
  },

  isLessonComplete(lessonId) {
    return this.load().completedLessons.includes(lessonId);
  },

  saveQuizScore(score) {
    const state = this.load();
    state.quizScores.push({ score, date: new Date().toISOString() });
    if (score > state.quizBestScore) {
      state.quizBestScore = score;
    }
    this.save(state);
    this.checkAchievements();
  },

  completeSimulationStep(stepId) {
    const state = this.load();
    state.simulationSteps[stepId] = true;
    this.save(state);
  },

  isSimulationStepComplete(stepId) {
    return !!this.load().simulationSteps[stepId];
  },

  completeSimulation() {
    const state = this.load();
    state.simulationCompleted = true;
    this.save(state);
    this.checkAchievements();
  },

  setSetting(key, value) {
    const state = this.load();
    state.settings[key] = value;
    this.save(state);
  },

  getSetting(key) {
    return this.load().settings[key];
  },

  setUserName(name) {
    const state = this.load();
    state.userName = name;
    this.save(state);
  },

  getUserName() {
    return this.load().userName;
  },

  savePracticeCode(id, code) {
    const state = this.load();
    state.practiceCode[id] = code;
    this.save(state);
  },

  getPracticeCode(id) {
    return this.load().practiceCode[id];
  },

  resetAll() {
    Storage.clear();
    this.save(this.defaultState);
    window.location.reload();
  },

  getStats() {
    const state = this.load();
    const totalLessons = AppData.basicLessons.length + AppData.workflowLessons.length;
    const completed = state.completedLessons.length;
    const progressPercent = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
    const quizAverage = state.quizBestScore;
    const badges = this.getUnlockedBadges().length;

    return {
      completed,
      totalLessons,
      progressPercent,
      quizAverage,
      badges,
      totalBadges: AppData.achievements.length
    };
  },

  getUnlockedBadges() {
    const state = this.load();
    return AppData.achievements.filter((ach) => ach.condition(state, AppData));
  },

  checkAchievements() {
    const state = this.load();
    const unlocked = this.getUnlockedBadges().map((a) => a.id);
    const newlyUnlocked = unlocked.filter((id) => !state.badges.includes(id));
    if (newlyUnlocked.length > 0) {
      state.badges.push(...newlyUnlocked);
      this.save(state);
      if (window.showAchievement) {
        newlyUnlocked.forEach((id) => window.showAchievement(id));
      }
    }
  },

  getContinueTarget() {
    const state = this.load();

    // First unfinished basic lesson
    for (const lesson of AppData.basicLessons) {
      if (!state.completedLessons.includes(lesson.id)) {
        return { type: 'basic', lessonId: lesson.id, title: lesson.title };
      }
    }

    // First unfinished workflow lesson
    for (const lesson of AppData.workflowLessons) {
      if (!state.completedLessons.includes(lesson.id)) {
        return { type: 'workflow', lessonId: lesson.id, title: lesson.title };
      }
    }

    // First unfinished simulation step
    for (const step of AppData.simulationSteps) {
      if (!state.simulationSteps[step.id]) {
        return { type: 'simulation', title: step.title };
      }
    }

    // If everything is done, suggest quiz
    if (state.quizBestScore < 100) {
      return { type: 'quiz', title: 'Retake Quiz' };
    }

    return null;
  },

  isCertificateUnlocked() {
    const stats = this.getStats();
    return stats.progressPercent >= 50;
  },

  hasCertificate() {
    return this.load().certificateCreated;
  },

  createCertificate() {
    const state = this.load();
    if (!state.certificateCreated && this.isCertificateUnlocked()) {
      state.certificateCreated = true;
      state.certificateDate = new Date().toISOString();
      this.save(state);
      return true;
    }
    return false;
  },

  canChangeName() {
    return !this.load().certificateCreated;
  }
};
