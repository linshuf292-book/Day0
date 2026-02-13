class JobRedesignRecommendations extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .recommendations-list {
          list-style-type: none;
          padding: 0;
        }
        .recommendation-item {
          background-color: #f8f9fd;
          padding: 1.5rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          border-left: 4px solid var(--secondary-color, #FFC107);
        }
        .recommendation-title {
          font-weight: 600;
          margin: 0 0 0.5rem 0;
        }
        .recommendation-details {
          font-size: 0.95rem;
          line-height: 1.5;
        }
      </style>
      <div class="recommendations-container">
        <p>Based on the workforce analysis, here are strategic recommendations for job redesign and targeted training to maximize productivity and employee satisfaction.</p>
        <ul class="recommendations-list" id="recommendations-list"></ul>
      </div>
    `;
  }

  // Method to update recommendations
  updateRecommendations(recommendations) {
    const list = this.shadowRoot.getElementById('recommendations-list');
    list.innerHTML = ''; // Clear existing recommendations

    if (!recommendations || recommendations.length === 0) {
        recommendations = [
          {
            title: "Develop AI-Assisted Project Managers",
            details: "Transition traditional project managers to oversee AI-driven project management tools. Focus training on data interpretation, strategic decision-making, and exception handling.",
          },
          {
            title: "Create 'Human-in-the-Loop' Customer Service Roles",
            details: "Redesign customer service workflows to have AI handle initial queries, while human agents focus on complex, high-empathy interactions and escalations.",
          },
          {
            title: "Implement a 'Digital Upskilling' Program for Administrative Staff",
            details: "Train administrative staff to manage and maintain the AI systems that automate routine tasks, shifting their focus to higher-value activities like data analysis and process improvement.",
          },
        ];
    }

    recommendations.forEach(rec => {
      const item = document.createElement('li');
      item.classList.add('recommendation-item');
      item.innerHTML = `
        <h4 class="recommendation-title">${rec.title}</h4>
        <p class="recommendation-details">${rec.details}</p>
      `;
      list.appendChild(item);
    });
  }

  connectedCallback() {
    // Example of updating recommendations. In a real app, this would be based on the analysis.
    this.updateRecommendations();
  }
}

customElements.define('job-redesign-recommendations', JobRedesignRecommendations);