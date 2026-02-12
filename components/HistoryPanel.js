class HistoryPanel extends HTMLElement {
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
                }
                #history-container {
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
                    list-style-type: none;
                    padding: 0;
                }
                li {
                    padding: 0.5rem;
                    cursor: pointer;
                    border-bottom: 1px solid var(--border-color);
                }
                li:hover {
                    background-color: #e9ecef;
                }
                li:last-child {
                    border-bottom: none;
                }
            </style>
            <div id="history-container">
                <h3>Input History</h3>
                <ul id="history-list">
                    <p>No history yet. Perform an analysis to save it here.</p>
                </ul>
            </div>
        `;
    }

    connectedCallback() {
        this.shadowRoot.getElementById('history-list').addEventListener('click', (e) => {
            if (e.target.tagName === 'LI') {
                const historyIndex = e.target.dataset.index;
                this.dispatchEvent(new CustomEvent('history-selected', {
                    detail: { index: historyIndex },
                    bubbles: true,
                    composed: true
                }));
            }
        });
    }

    updateHistory(history) {
        const historyList = this.shadowRoot.getElementById('history-list');
        if (history.length > 0) {
            let historyHtml = '';
            history.forEach((item, index) => {
                historyHtml += `<li data-index="${index}">${item.jobTitle} - ${new Date(item.timestamp).toLocaleString()}</li>`;
            });
            historyList.innerHTML = historyHtml;
        } else {
            historyList.innerHTML = '<p>No history yet. Perform an analysis to save it here.</p>';
        }
    }
}

customElements.define('history-panel', HistoryPanel);
