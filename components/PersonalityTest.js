class PersonalityTest extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .test-container {
          padding: 1.5rem;
        }
        h3 {
          margin-top: 0;
          color: var(--primary-color, #367BF5);
        }
        .question {
          font-weight: 600;
          margin-bottom: 1rem;
        }
        .answers label {
          display: block;
          margin-bottom: 0.5rem;
          cursor: pointer;
        }
        .result {
          margin-top: 1rem;
          padding: 1rem;
          background-color: #f8f9fd;
          border-radius: 8px;
        }
      </style>
      <div class="test-container">
        <h3>Free Personality & Aptitude Test</h3>
        <p class="question">When faced with a complex problem, you are more likely to:</p>
        <div class="answers">
          <label><input type="radio" name="personality" value="analytical"> Analyze the data and create a logical plan.</label>
          <label><input type="radio" name="personality" value="creative"> Brainstorm innovative and unconventional solutions.</label>
          <label><input type="radio" name="personality" value="collaborative"> Discuss the problem with your team to get different perspectives.</label>
        </div>
        <div class="result" id="test-result" style="display:none;">
          <h4>Your Result:</h4>
          <p id="result-text"></p>
        </div>
      </div>
    `;
  }

  connectedCallback() {
    const radioButtons = this.shadowRoot.querySelectorAll('input[name="personality"]');
    const resultContainer = this.shadowRoot.getElementById('test-result');
    const resultText = this.shadowRoot.getElementById('result-text');

    const results = {
      analytical: "Your approach is analytical and data-driven. You excel in roles that require logical thinking and problem-solving.",
      creative: "You are a creative thinker, able to come up with novel solutions. Roles in design, innovation, and R&D would be a great fit.",
      collaborative: "You are a natural collaborator and team player. You thrive in environments that foster communication and shared goals."
    };

    radioButtons.forEach(radio => {
      radio.addEventListener('change', (event) => {
        resultText.textContent = results[event.target.value];
        resultContainer.style.display = 'block';
      });
    });
  }
}

customElements.define('personality-test', PersonalityTest);