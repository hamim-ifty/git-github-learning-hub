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

    container.innerHTML = html;
    this.attachEvents();
    this.updateAllPreviews();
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
  }
};
