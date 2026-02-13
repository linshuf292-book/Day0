class CareerAdvisory extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .advisory-container {
          padding: 1.5rem;
          border-left: 4px solid var(--primary-color, #367BF5);
          background-color: #f8f9fd;
          border-radius: 8px;
        }
        h3 {
          margin-top: 0;
          color: var(--primary-color, #367BF5);
        }
        p {
          line-height: 1.6;
        }
      </style>
      <div class="advisory-container">
        <h3>AI Career Advisor</h3>
        <p id="advice-text">Analyzing your profile to provide personalized career recommendations...</p>
      </div>
    `;
  }

  updateAdvice(newAdvice) {
    const adviceText = this.shadowRoot.getElementById('advice-text');
    adviceText.textContent = newAdvice;
  }

  connectedCallback() {
    // Example of updating the advice. In a real app, this would be based on the CV analysis.
    setTimeout(() => {
      this.updateAdvice("Based on your skills in JavaScript and UI/UX, consider exploring roles in Front-End Development with a focus on interactive data visualization. Upskilling in libraries like D3.js or Three.js could open up new opportunities.");
    }, 2000);
  }
}

customElements.define('career-advisory', CareerAdvisory);