class IndividualDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          --primary-color: #367BF5;
        }
        .dashboard-container {
          text-align: center;
        }
        .score-circle {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background: conic-gradient(var(--primary-color) 0deg, #e0e0e0 0deg);
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 1rem auto 1.5rem;
          position: relative;
          transition: background 1s ease-in-out;
        }
        .score-text {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }
        .explanation {
          font-size: 1rem;
          color: #666;
          max-width: 300px;
          margin: 0 auto;
          text-align: center;
        }
      </style>
      <div class="dashboard-container">
        <div class="score-circle">
          <div class="score-text">0%</div>
        </div>
        <p class="explanation">This score represents the potential for AI to augment or automate tasks based on your CV.</p>
      </div>
    `;
  }

  // Method to update the score
  updateScore(score) {
    const scoreCircle = this.shadowRoot.querySelector('.score-circle');
    const scoreText = this.shadowRoot.querySelector('.score-text');
    
    // Clamp score between 0 and 100
    const clampedScore = Math.max(0, Math.min(100, score));
    
    scoreText.textContent = `${clampedScore}%`;
    scoreCircle.style.background = `conic-gradient(var(--primary-color) ${clampedScore * 3.6}deg, #e0e0e0 ${clampedScore * 3.6}deg)`;

    // Trigger the analysis after a short delay to simulate processing
    setTimeout(() => {
        scoreText.textContent = `${clampedScore}%`;
        scoreCircle.style.background = `conic-gradient(var(--primary-color) ${clampedScore * 3.6}deg, #e0e0e0 ${clampedScore * 3.6}deg)`;
    }, 500);
  }

  connectedCallback() {
    // Example of updating the score. In a real app, this would be triggered by an event.
    setTimeout(() => this.updateScore(75), 1000); 
  }
}

customElements.define('individual-dashboard', IndividualDashboard);