const Router = {
  routes: {
    home: { title: 'Home', init: () => App.updateStats() },
    basic: { title: 'Basic Git & GitHub', init: () => Lessons.render('basic') },
    workflow: { title: 'University Project Workflow', init: () => Lessons.render('workflow') },
    simulation: { title: '3rd Year Project Simulation', init: () => Simulation.init() },
    practice: { title: 'Practice Playground', init: () => Practice.init() },
    quiz: { title: 'Quiz Challenge', init: () => Quiz.init() },
    achievements: { title: 'Achievements', init: () => Achievements.render() },
    profile: { title: 'Profile', init: () => Profile.init() },
    settings: { title: 'Settings', init: () => Settings.init() }
  },

  currentPage: 'home',

  init() {
    window.addEventListener('hashchange', () => this.navigate());
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          document.getElementById('sidebar').classList.remove('open');
        }
      });
    });
    this.navigate();
  },

  navigate() {
    const hash = window.location.hash.replace('#', '') || 'home';
    const route = this.routes[hash] || this.routes.home;
    this.currentPage = hash;

    document.querySelectorAll('.page').forEach((page) => page.classList.remove('active'));
    const targetPage = document.getElementById(hash);
    if (targetPage) targetPage.classList.add('active');

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.page === hash);
    });

    const breadcrumb = document.getElementById('breadcrumb');
    if (breadcrumb) breadcrumb.textContent = route.title;

    Progress.setSetting('lastVisited', hash);
    route.init();
    window.scrollTo(0, 0);
  },

  goTo(page) {
    window.location.hash = page;
  }
};
