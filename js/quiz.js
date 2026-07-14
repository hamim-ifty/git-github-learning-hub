const Quiz = {
  currentQuestion: 0,
  score: 0,
  answers: [],

  init() {
    this.currentQuestion = 0;
    this.score = 0;
    this.answers = [];
    this.render();
  },

  render() {
    const container = document.getElementById('quizContainer');
    if (!container) return;

    const questions = AppData.quizQuestions;
    const q = questions[this.currentQuestion];
    const type = q.type || 'mcq';

    let html = `
      <div class="git-flow-container">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <span>Question ${this.currentQuestion + 1} of ${questions.length}</span>
          <span>Score: ${this.score}</span>
        </div>
        <div class="progress-bar" style="height:8px;background:var(--bg-hover);border-radius:4px;margin-bottom:1.5rem;overflow:hidden;">
          <div style="width:${((this.currentQuestion) / questions.length) * 100}%;height:100%;background:var(--color-primary);transition:width 0.3s;"></div>
        </div>
        <h3>${q.question}</h3>
        <div class="quiz-options" id="quizOptions">
    `;

    if (type === 'mcq' || type === 'command') {
      q.options.forEach((option, index) => {
        html += `
          <label class="quiz-option" data-index="${index}">
            <input type="radio" name="quizAnswer" value="${index}">
            <span>${option}</span>
          </label>
        `;
      });
    } else if (type === 'truefalse') {
      [true, false].forEach((value, index) => {
        html += `
          <label class="quiz-option" data-index="${index}">
            <input type="radio" name="quizAnswer" value="${value}">
            <span>${value ? 'True' : 'False'}</span>
          </label>
        `;
      });
    } else if (type === 'match') {
      html += `<div class="match-question" style="display:flex;flex-direction:column;gap:0.75rem;margin-top:1rem;">`;
      q.pairs.forEach((pair, index) => {
        const shuffled = this.shuffle([...q.pairs.map((p) => p.description)]);
        html += `
          <div class="match-row" style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
            <code style="min-width:180px;background:var(--bg-code);color:#e2e8f0;padding:0.35rem 0.6rem;border-radius:var(--radius-sm);">${pair.command}</code>
            <select class="match-select" data-index="${index}" style="flex:1;min-width:180px;padding:0.5rem;border-radius:var(--radius-md);border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-primary);">
              <option value="">Select description...</option>
              ${shuffled.map((desc) => `<option value="${desc}">${desc}</option>`).join('')}
            </select>
          </div>
        `;
      });
      html += `</div>`;
    }

    html += `
        </div>
        <div id="quizFeedback" style="margin-top:1rem;"></div>
        <button class="btn btn-primary" id="submitAnswerBtn" style="margin-top:1rem;" disabled>Submit Answer</button>
      </div>
    `;

    container.innerHTML = html;
    this.attachEvents(type);
  },

  attachEvents(type) {
    const submitBtn = document.getElementById('submitAnswerBtn');

    if (type === 'match') {
      const selects = document.querySelectorAll('.match-select');
      const checkComplete = () => {
        const allSelected = Array.from(selects).every((s) => s.value !== '');
        submitBtn.disabled = !allSelected;
      };
      selects.forEach((select) => select.addEventListener('change', checkComplete));
      checkComplete();
    } else {
      const options = document.querySelectorAll('.quiz-option');
      options.forEach((option) => {
        option.addEventListener('click', () => {
          options.forEach((o) => o.classList.remove('selected'));
          option.classList.add('selected');
          const input = option.querySelector('input');
          input.checked = true;
          submitBtn.disabled = false;
        });
      });
    }

    submitBtn.addEventListener('click', () => this.submitAnswer());
  },

  submitAnswer() {
    const questions = AppData.quizQuestions;
    const q = questions[this.currentQuestion];
    const type = q.type || 'mcq';
    let correct = false;

    const feedback = document.getElementById('quizFeedback');
    const submitBtn = document.getElementById('submitAnswerBtn');

    if (type === 'mcq' || type === 'command') {
      const selected = document.querySelector('input[name="quizAnswer"]:checked');
      if (!selected) return;
      const answer = parseInt(selected.value);
      correct = answer === q.answer;
      const options = document.querySelectorAll('.quiz-option');
      options.forEach((opt, idx) => {
        opt.style.pointerEvents = 'none';
        if (idx === q.answer) opt.classList.add('correct');
        if (idx === answer && !correct) opt.classList.add('wrong');
      });
    } else if (type === 'truefalse') {
      const selected = document.querySelector('input[name="quizAnswer"]:checked');
      if (!selected) return;
      const answer = selected.value === 'true';
      correct = answer === q.answer;
      const options = document.querySelectorAll('.quiz-option');
      const answerIndex = q.answer ? 0 : 1;
      const selectedIndex = answer ? 0 : 1;
      options.forEach((opt, idx) => {
        opt.style.pointerEvents = 'none';
        if (idx === answerIndex) opt.classList.add('correct');
        if (idx === selectedIndex && !correct) opt.classList.add('wrong');
      });
    } else if (type === 'match') {
      const selects = document.querySelectorAll('.match-select');
      let allCorrect = true;
      selects.forEach((select) => {
        const index = parseInt(select.dataset.index);
        const expected = q.pairs[index].description;
        const isPairCorrect = select.value === expected;
        select.style.borderColor = isPairCorrect ? 'var(--color-success)' : 'var(--color-danger)';
        select.disabled = true;
        if (!isPairCorrect) allCorrect = false;
      });
      correct = allCorrect;
    }

    if (correct) this.score++;
    this.answers.push({ questionId: q.id, correct });

    feedback.innerHTML = correct
      ? '<p style="color:var(--color-success);"><i class="ph ph-check-circle"></i> Correct!</p>'
      : '<p style="color:var(--color-danger);"><i class="ph ph-x-circle"></i> Not quite. Review the lesson to learn more.</p>';

    submitBtn.textContent = this.currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz';
    submitBtn.disabled = false;
    submitBtn.onclick = () => this.nextQuestion();
  },

  nextQuestion() {
    this.currentQuestion++;
    const questions = AppData.quizQuestions;
    if (this.currentQuestion < questions.length) {
      this.render();
    } else {
      this.finish();
    }
  },

  finish() {
    const questions = AppData.quizQuestions;
    const percent = Math.round((this.score / questions.length) * 100);
    Progress.saveQuizScore(percent);

    const container = document.getElementById('quizContainer');
    container.innerHTML = `
      <div class="git-flow-container" style="text-align:center;">
        <i class="ph ph-trophy" style="font-size:4rem;color:var(--color-warning);"></i>
        <h2>Quiz Complete!</h2>
        <p style="font-size:1.25rem;margin:1rem 0;">You scored <strong>${this.score}/${questions.length}</strong> (${percent}%)</p>
        <div style="margin:1.5rem 0;">
          ${this.answers.map((a, i) => `
            <span style="display:inline-flex;align-items:center;gap:0.25rem;margin:0.25rem;padding:0.35rem 0.7rem;border-radius:999px;background:${a.correct ? 'rgba(22,163,74,0.1)' : 'rgba(220,38,38,0.1)'};color:${a.correct ? 'var(--color-success)' : 'var(--color-danger)'}">
              <i class="ph ph-${a.correct ? 'check' : 'x'}"></i> Q${i + 1}
            </span>
          `).join('')}
        </div>
        <button class="btn btn-primary" id="retakeQuizBtn">Retake Quiz</button>
      </div>
    `;

    document.getElementById('retakeQuizBtn').addEventListener('click', () => this.init());
    App.updateStats();
  },

  shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
};
