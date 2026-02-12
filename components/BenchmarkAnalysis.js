class BenchmarkAnalysis extends HTMLElement {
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
                    --text-color: #333;
                }
                #benchmark-container {
                    background-color: var(--background-color);
                    padding: 1.5rem;
                    border-radius: 8px;
                    border: 1px solid var(--border-color);
                }
                h3 {
                    margin-top: 0;
                    color: var(--primary-color);
                }
                ul {
                    padding-left: 20px;
                }
                strong {
                    color: var(--primary-color);
                }
            </style>
            <div id="benchmark-container">
                <h3>Benchmark Analysis</h3>
                <div id="benchmark-content">
                    <p>Enter a job title to see how it compares to our knowledge base.</p>
                </div>
            </div>
        `;
    }

    updateBenchmark(benchmark) {
        const benchmarkContent = this.shadowRoot.getElementById('benchmark-content');
        if (benchmark.found) {
            let recommendationsHtml = '<ul>';
            benchmark.augmentationRecommendations.forEach(rec => {
                recommendationsHtml += `<li><strong>${rec.task}:</strong> ${rec.tool} - <em>${rec.benefit}</em></li>`;
            });
            recommendationsHtml += '</ul>';

            benchmarkContent.innerHTML = `
                <h4>Common Tasks for this Role:</h4>
                <ul>
                    ${benchmark.commonTasks.map(task => `<li>${task}</li>`).join('')}
                </ul>
                <h4>AI Augmentation Recommendations from our Knowledge Base:</h4>
                ${recommendationsHtml}
            `;
        } else {
            benchmarkContent.innerHTML = `<p>${benchmark.message}</p>`;
        }
    }
}

customElements.define('benchmark-analysis', BenchmarkAnalysis);
