const Practice = {
  init() {
    this.render();
  },

  render() {
    const container = document.getElementById('practiceContainer');
    if (!container) return;

    let html = `
      <div class="git-flow-container">
        <h3>Practice Playground</h3>
        <p>Edit the examples below. Your code is saved automatically in your browser.</p>
      </div>
    `;

    AppData.practiceExamples.forEach((example) => {
      const savedCode = Progress.getPracticeCode(example.id) || example.code;
      html += `
        <div class="playground" data-example="${example.id}">
          <div class="playground-header">
            <span class="playground-title"><i class="ph ph-code"></i> ${example.title}</span>
            <span class="lesson-tag">${example.type.toUpperCase()}</span>
          </div>
          <div class="playground-body">
            <div class="playground-editor">
              <textarea id="editor-${example.id}" spellcheck="false" data-type="${example.type}">${this.escapeHtml(savedCode)}</textarea>
            </div>
            <div class="playground-preview" id="preview-${example.id}"></div>
          </div>
        </div>
      `;
    });

    // Flashcards
    html += `
      <div class="git-flow-container">
        <h3><i class="ph ph-cards"></i> Flashcards</h3>
        <p>Click a card to flip it and test your memory.</p>
        <div class="flashcard-container" id="flashcardContainer">
          <div class="flashcard" id="flashcard">
            <div class="flashcard-inner">
              <div class="flashcard-front">
                <div class="flashcard-content" id="flashcardFront">git init</div>
                <div class="flashcard-hint">Click to flip</div>
              </div>
              <div class="flashcard-back">
                <div class="flashcard-content" id="flashcardBack">Initialize a new Git repository.</div>
              </div>
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:center;gap:0.75rem;margin-top:1rem;">
          <button class="btn btn-outline" id="prevFlashcardBtn"><i class="ph ph-arrow-left"></i> Previous</button>
          <span id="flashcardCounter" style="display:flex;align-items:center;color:var(--text-secondary);">1 / ${AppData.flashcards.length}</span>
          <button class="btn btn-outline" id="nextFlashcardBtn">Next <i class="ph ph-arrow-right"></i></button>
        </div>
      </div>
    `;

    // Mini Challenges
    html += `
      <div class="git-flow-container">
        <h3><i class="ph ph-lightning"></i> Mini Challenges</h3>
        <p>Solve these quick Git scenarios.</p>
        <div id="miniChallengeContainer"></div>
      </div>
    `;

    container.innerHTML = html;
    this.attachEvents();
    this.updateAllPreviews();
    this.setupFlashcards();
    this.renderMiniChallenge(0);
  },

  attachEvents() {
    AppData.practiceExamples.forEach((example) => {
      const editor = document.getElementById(`editor-${example.id}`);
      if (!editor) return;

      editor.addEventListener('input', () => {
        Progress.savePracticeCode(example.id, editor.value);
        this.updatePreview(example.id, editor.value, example.type);
      });
    });
  },

  updateAllPreviews() {
    AppData.practiceExamples.forEach((example) => {
      const editor = document.getElementById(`editor-${example.id}`);
      if (editor) {
        this.updatePreview(example.id, editor.value, example.type);
      }
    });
  },

  updatePreview(id, code, type) {
    const preview = document.getElementById(`preview-${id}`);
    if (!preview) return;

    if (type === 'html') {
      preview.innerHTML = code;
    } else if (type === 'markdown') {
      preview.innerHTML = this.simpleMarkdown(code);
    } else {
      preview.innerHTML = `<pre style="font-family:monospace;white-space:pre-wrap;">${this.escapeHtml(code)}</pre>`;
    }
  },

  simpleMarkdown(text) {
    return text
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/\n/gim, '<br>');
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },

  setupFlashcards() {
    const flashcard = document.getElementById('flashcard');
    const front = document.getElementById('flashcardFront');
    const back = document.getElementById('flashcardBack');
    const counter = document.getElementById('flashcardCounter');
    const prevBtn = document.getElementById('prevFlashcardBtn');
    const nextBtn = document.getElementById('nextFlashcardBtn');

    if (!flashcard) return;

    let index = 0;
    const cards = AppData.flashcards;

    const update = () => {
      flashcard.classList.remove('flipped');
      front.textContent = cards[index].front;
      back.textContent = cards[index].back;
      counter.textContent = `${index + 1} / ${cards.length}`;
    };

    flashcard.addEventListener('click', () => {
      flashcard.classList.toggle('flipped');
    });

    prevBtn.addEventListener('click', () => {
      index = (index - 1 + cards.length) % cards.length;
      update();
    });

    nextBtn.addEventListener('click', () => {
      index = (index + 1) % cards.length;
      update();
    });

    update();
  },

  renderMiniChallenge(index) {
    const container = document.getElementById('miniChallengeContainer');
    if (!container) return;

    const challenge = AppData.miniChallenges[index];

    container.innerHTML = `
      <div class="mini-challenge" data-index="${index}">
        <h4>${challenge.title}</h4>
        <p>${challenge.description}</p>
        <div class="challenge-options" style="display:flex;flex-direction:column;gap:0.5rem;margin:1rem 0;">
          ${challenge.options.map((opt, i) => `
            <button class="btn btn-outline challenge-option" data-index="${i}">${opt}</button>
          `).join('')}
        </div>
        <div id="challengeFeedback"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1rem;">
          <button class="btn btn-sm btn-outline" id="prevChallengeBtn" ${index === 0 ? 'disabled' : ''}><i class="ph ph-arrow-left"></i> Previous</button>
          <span style="color:var(--text-secondary);">${index + 1} / ${AppData.miniChallenges.length}</span>
          <button class="btn btn-sm btn-outline" id="nextChallengeBtn" ${index === AppData.miniChallenges.length - 1 ? 'disabled' : ''}>Next <i class="ph ph-arrow-right"></i></button>
        </div>
      </div>
    `;

    container.querySelectorAll('.challenge-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = parseInt(btn.dataset.index);
        const correct = selected === challenge.answer;
        const feedback = document.getElementById('challengeFeedback');

        container.querySelectorAll('.challenge-option').forEach((b, i) => {
          b.disabled = true;
          if (i === challenge.answer) {
            b.style.borderColor = 'var(--color-success)';
            b.style.backgroundColor = 'rgba(22,163,74,0.1)';
          } else if (i === selected && !correct) {
            b.style.borderColor = 'var(--color-danger)';
            b.style.backgroundColor = 'rgba(220,38,38,0.1)';
          }
        });

        feedback.innerHTML = correct
          ? `<p style="color:var(--color-success);"><i class="ph ph-check-circle"></i> Correct! ${challenge.explanation}</p>`
          : `<p style="color:var(--color-danger);"><i class="ph ph-x-circle"></i> Not quite. ${challenge.explanation}</p>`;
      });
    });

    document.getElementById('prevChallengeBtn').addEventListener('click', () => {
      this.renderMiniChallenge(index - 1);
    });

    document.getElementById('nextChallengeBtn').addEventListener('click', () => {
      this.renderMiniChallenge(index + 1);
    });
  }
};
