const Simulation = {
  init() {
    this.render();
  },

  render() {
    const container = document.getElementById('simulationContainer');
    if (!container) return;

    const steps = AppData.simulationSteps;
    let allComplete = true;

    let html = `
      <div class="git-flow-container">
        <h3>Library Management System Workflow</h3>
        <p>Complete each step to finish the project. Steps unlock one by one.</p>
        <div class="simulation-steps" style="margin-top:1.5rem;display:flex;flex-direction:column;gap:1rem;">
    `;

    steps.forEach((step, index) => {
      const previousComplete = index === 0 || Progress.isSimulationStepComplete(steps[index - 1].id);
      const isComplete = Progress.isSimulationStepComplete(step.id);
      const isUnlocked = previousComplete || isComplete;

      if (!isComplete) allComplete = false;

      html += `
        <div class="lesson-card ${isComplete ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}" data-step="${step.id}" style="${!isUnlocked ? 'pointer-events:none;' : ''}">
          <div class="lesson-status">
            ${isComplete ? '<i class="ph ph-check"></i>' : `<span>${index + 1}</span>`}
          </div>
          <div class="lesson-info">
            <h4>${step.title}</h4>
            <p>${step.description}</p>
            ${isUnlocked ? `<div class="code-block" style="margin:0.5rem 0;"><code>${step.command}</code></div>` : ''}
          </div>
          ${isUnlocked && !isComplete ? `<button class="btn btn-primary" onclick="Simulation.completeStep('${step.id}')">Run Step</button>` : ''}
          ${isComplete ? '<span style="color:var(--color-success);font-weight:600;">Done</span>' : ''}
        </div>
      `;
    });

    html += `
        </div>
        ${allComplete ? `
          <div style="text-align:center;margin-top:2rem;">
            <i class="ph ph-trophy" style="font-size:3rem;color:var(--color-warning);"></i>
            <h3>Project Complete!</h3>
            <p>You have completed the full Library Management System workflow.</p>
          </div>
        ` : ''}
      </div>
    `;

    container.innerHTML = html;

    if (allComplete && !Progress.load().simulationCompleted) {
      Progress.completeSimulation();
    }
  },

  completeStep(stepId) {
    Progress.completeSimulationStep(stepId);
    this.render();
    App.updateStats();
  }
};
