class AnalysisDashboard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    --primary-color: #4A90E2;
                    --automation-color: #E74C3C;
                    --augmentation-color: #F5A623;
                    --human-color: #2ECC71;
                    --uncertainty-color: #95a5a6;
                    --background-color: #f8f9fa;
                    --border-color: #e0e0e0;
                    --text-color: #333;
                }
                #chart-container {
                    width: 100%;
                    margin-bottom: 2rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 1rem;
                    box-sizing: border-box;
                }
                .chart {
                    width: 100%;
                    display: flex;
                    justify-content: space-around;
                    height: 200px;
                    border-left: 2px solid var(--border-color);
                    border-bottom: 2px solid var(--border-color);
                }
                .bar-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: flex-end;
                    width: 24%;
                }
                .bar {
                    width: 50px;
                    background-color: var(--primary-color);
                    transition: height 0.5s ease-in-out;
                    text-align: center;
                    color: white;
                    font-weight: bold;
                }
                .bar-label {
                    margin-top: 0.5rem;
                    font-weight: 500;
                    color: var(--text-color);
                }
                #automation-bar {
                    background-color: var(--automation-color);
                }
                #augmentation-bar {
                    background-color: var(--augmentation-color);
                }
                #human-bar {
                    background-color: var(--human-color);
                }
                #uncertainty-bar {
                    background-color: var(--uncertainty-color);
                }
                #qualitative-analysis {
                    background-color: var(--background-color);
                    padding: 1.5rem;
                    border-radius: 8px;
                    border: 1px solid var(--border-color);
                }
                #qualitative-analysis h3 {
                    margin-top: 0;
                    color: var(--primary-color);
                }
                #qualitative-analysis strong {
                    color: var(--primary-color);
                }
            </style>
            <div id="chart-container">
                <div class="chart">
                    <div class="bar-container">
                        <div id="automation-bar" class="bar"></div>
                        <div class="bar-label">Automation</div>
                    </div>
                    <div class="bar-container">
                        <div id="augmentation-bar" class="bar"></div>
                        <div class="bar-label">Augmentation</div>
                    </div>
                    <div class="bar-container">
                        <div id="human-bar" class="bar"></div>
                        <div class="bar-label">Human</div>
                    </div>
                    <div class="bar-container">
                        <div id="uncertainty-bar" class="bar"></div>
                        <div class="bar-label">Uncertainty</div>
                    </div>
                </div>
            </div>
            <div id="qualitative-analysis">
                <h3>Job Redesign Recommendations</h3>
                <p>Analysis will appear here once you input job details.</p>
            </div>
        `;
    }

    updateDashboard(analysis) {
        const { percentages, qualitativeAnalysis } = analysis;

        const automationBar = this.shadowRoot.getElementById('automation-bar');
        const augmentationBar = this.shadowRoot.getElementById('augmentation-bar');
        const humanBar = this.shadowRoot.getElementById('human-bar');
        const uncertaintyBar = this.shadowRoot.getElementById('uncertainty-bar');

        automationBar.style.height = `${percentages.automation}%`;
        automationBar.textContent = `${Math.round(percentages.automation)}%`;
        augmentationBar.style.height = `${percentages.augmentation}%`;
        augmentationBar.textContent = `${Math.round(percentages.augmentation)}%`;
        humanBar.style.height = `${percentages.human}%`;
        humanBar.textContent = `${Math.round(percentages.human)}%`;
        uncertaintyBar.style.height = `${percentages.uncertainty}%`;
        uncertaintyBar.textContent = `${Math.round(percentages.uncertainty)}%`;

        const qualitativeAnalysisEl = this.shadowRoot.getElementById('qualitative-analysis');
        qualitativeAnalysisEl.innerHTML = qualitativeAnalysis.replace(/\n/g, '<br>').replace(/### (.*)/g, '<h3>$1</h3>').replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>');
    }
}

customElements.define('analysis-dashboard', AnalysisDashboard);
