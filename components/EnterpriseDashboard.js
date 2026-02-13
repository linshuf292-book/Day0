class EnterpriseDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          --secondary-color: #FFC107;
        }
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 1.5rem;
        }
        .metric-card {
          background-color: #f8f9fd;
          padding: 1.5rem;
          border-radius: 8px;
          text-align: center;
          border-top: 4px solid var(--secondary-color, #FFC107);
        }
        .metric-value {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--secondary-color, #FFC107);
        }
        .metric-label {
          font-size: 1rem;
          color: #666;
          margin-top: 0.5rem;
        }
        .chart-container {
          margin-top: 2rem;
          background-color: #f8f9fd;
          padding: 1.5rem;
          border-radius: 8px;
        }
      </style>
      <div class="dashboard-container">
        <p>This dashboard provides a high-level overview of your workforce's AI augmentation potential. The analysis is based on the uploaded CVs and current market trends.</p>
        <div class="dashboard-grid">
          <div class="metric-card">
            <div class="metric-value" id="automation-potential">0%</div>
            <div class="metric-label">Average Automation Potential</div>
          </div>
          <div class="metric-card">
            <div class="metric-value" id="augmentation-potential">0%</div>
            <div class="metric-label">Average Augmentation Potential</div>
          </div>
          <div class="metric-card">
            <div class="metric-value" id="key-skills">...</div>
            <div class="metric-label">Top Skill Identified</div>
          </div>
        </div>
        <div class="chart-container">
          <h4>Role Distribution by AI Impact</h4>
          <!-- In a real application, this would be a real chart library -->
          <p>Chart will be displayed here.</p>
        </div>
      </div>
    `;
  }

  // Method to update the dashboard
  updateDashboard(data) {
    const automationPotential = this.shadowRoot.getElementById('automation-potential');
    const augmentationPotential = this.shadowRoot.getElementById('augmentation-potential');
    const keySkills = this.shadowRoot.getElementById('key-skills');

    if (data) {
      automationPotential.textContent = `${data.automationPotential}%`;
      augmentationPotential.textContent = `${data.augmentationPotential}%`;
      keySkills.textContent = data.topSkill;
    } else {
        automationPotential.textContent = `42%`;
        augmentationPotential.textContent = `78%`;
        keySkills.textContent = "Project Management";
    }
  }

  connectedCallback() {
    // Example of updating the dashboard. In a real app, this would be triggered by the CV analysis.
    setTimeout(() => {
      this.updateDashboard({
        automationPotential: 42,
        augmentationPotential: 78,
        topSkill: "Project Management"
      });
    }, 1500);
  }
}

customElements.define('enterprise-dashboard', EnterpriseDashboard);