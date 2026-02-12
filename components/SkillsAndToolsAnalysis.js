class SkillsAndToolsAnalysis extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    margin-top: 2rem;
                    --primary-color: #4A90E2;
                    --background-color: #f8f9fa;
                    --border-color: #e0e0e0;
                    --card-background: #FFFFFF;
                }
                .analysis-container {
                    background-color: var(--card-background);
                    padding: 1.5rem;
                    border-radius: 8px;
                    border: 1px solid var(--border-color);
                }
                h3 {
                    margin-top: 0;
                    color: var(--primary-color);
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 1rem;
                }
                th, td {
                    border: 1px solid var(--border-color);
                    padding: 12px;
                    text-align: left;
                }
                th {
                    background-color: #f2f2f2;
                }
                h4 {
                    margin-top: 1.5rem;
                    margin-bottom: 0.5rem;
                    color: var(--secondary-color);
                }
            </style>
            <div class="analysis-container">
                <h3>Common Skills & Tools Analysis</h3>
                <div id="skills-tools-table">
                    <p>No analysis performed yet. Save some analyses to see the common skills and tools.</p>
                </div>
            </div>
        `;
    }

    updateAnalysis(analysis) {
        const container = this.shadowRoot.getElementById('skills-tools-table');
        if (analysis && analysis.skills.length > 0) {
            let tableHtml = `
                <h4>Top 5 Skills</h4>
                <table>
                    <thead>
                        <tr>
                            <th>Skill</th>
                            <th>Frequency</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${analysis.skills.map(item => `<tr><td>${item.skill}</td><td>${item.count}</td></tr>`).join('')}
                    </tbody>
                </table>
            `;
             if (analysis.tools.length > 0) {
                tableHtml += `
                    <h4>Top 5 Tools</h4>
                    <table>
                        <thead>
                            <tr>
                                <th>Tool</th>
                                <th>Frequency</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${analysis.tools.map(item => `<tr><td>${item.tool}</td><td>${item.count}</td></tr>`).join('')}
                        </tbody>
                    </table>
                `;
            }
            container.innerHTML = tableHtml;
        } else {
            container.innerHTML = '<p>No analysis performed yet. Save some analyses to see the common skills and tools.</p>';
        }
    }
}

customElements.define('skills-and-tools-analysis', SkillsAndToolsAnalysis);
