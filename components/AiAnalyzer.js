class AiAnalyzer extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    margin-top: 2rem;
                    padding: 2rem;
                    background-color: var(--card-background-color, #ffffff);
                    border-radius: 8px;
                    box-shadow: 0 4px 8px var(--shadow-color, rgba(0, 0, 0, 0.1));
                }
                textarea {
                    width: 100%;
                    height: 150px;
                    box-sizing: border-box;
                    margin-bottom: 1rem;
                }
                #results-container {
                    margin-top: 1rem;
                    padding: 1rem;
                    border-radius: 4px;
                    background-color: #f0f0f0;
                }
                .tool-tag {
                    display: inline-block;
                    background-color: var(--primary-color, #007bff);
                    color: white;
                    padding: 0.5rem 1rem;
                    border-radius: 1rem;
                    margin-right: 0.5rem;
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                }
            </style>
            <h2>AI Automation & Augmentation Analysis</h2>
            <textarea id="job-description" placeholder="Paste a job description or role details here..."></textarea>
            <div id="results-container" style="display: none;">
                <h3>Analysis Results</h3>
                <p><strong>Automation/Augmentation Potential:</strong> <span id="percentage">0</span>%</p>
                <p><strong>Recommendation:</strong> <span id="recommendation"></span></p>
                <h4>Extracted Skills:</h4>
                <div id="extracted-skills"></div>
                <h4>Recommended AI Tools:</h4>
                <div id="recommended-tools"></div>
            </div>
        `;
    }

    connectedCallback() {
        const jobDescription = this.shadowRoot.getElementById('job-description');
        const resultsContainer = this.shadowRoot.getElementById('results-container');
        const percentageEl = this.shadowRoot.getElementById('percentage');
        const recommendationEl = this.shadowRoot.getElementById('recommendation');
        const extractedSkillsEl = this.shadowRoot.getElementById('extracted-skills');
        const recommendedToolsEl = this.shadowRoot.getElementById('recommended-tools');

        jobDescription.addEventListener('input', (e) => {
            const text = e.target.value;

            if (text.trim() === '' || text.trim().length < 20) { // added a length check to avoid running on very short text
                resultsContainer.style.display = 'none';
                return;
            }

            const { percentage, skills, recommendation, tools } = this.analyzeText(text);

            percentageEl.textContent = percentage;
            recommendationEl.textContent = recommendation;

            extractedSkillsEl.innerHTML = '';
            skills.forEach(skill => {
                const skillTag = document.createElement('skill-tag');
                skillTag.textContent = skill;
                extractedSkillsEl.appendChild(skillTag);
            });

            recommendedToolsEl.innerHTML = '';
            tools.forEach(tool => {
                const toolTag = document.createElement('div');
                toolTag.classList.add('tool-tag');
                toolTag.textContent = tool;
                recommendedToolsEl.appendChild(toolTag);
            });

            resultsContainer.style.display = 'block';
        });
    }

    analyzeText(text) {
        const skillKeywords = {
            'Data Management': { keywords: ['data entry', 'database', 'spreadsheets', 'record keeping'], score: 90, tools: ['Zapier', 'UiPath (RPA)', 'Airtable Automations'] },
            'Customer Service': { keywords: ['customer support', 'emails', 'inquiries', 'tickets'], score: 70, tools: ['Zendesk AI', 'Intercom', 'Dialogflow', 'Sentiment Analysis APIs'] },
            'Scheduling': { keywords: ['scheduling', 'appointments', 'calendar management'], score: 85, tools: ['Calendly', 'Motion', 'Google Calendar AI'] },
            'Reporting': { keywords: ['reporting', 'generate reports', 'data analysis'], score: 60, tools: ['Tableau', 'Power BI', 'Google Data Studio'] },
            'Creative Design': { keywords: ['design', 'photoshop', 'illustrator', 'creative'], score: 20, tools: ['Midjourney', 'DALL-E 3', 'Figma AI', 'Adobe Sensei'] },
            'Strategic Planning': { keywords: ['strategy', 'planning', 'leadership', 'decision making'], score: 10, tools: ['AI Market Research Tools', 'Predictive Analytics'] },
            'Software Development': { keywords: ['coding', 'programming', 'debugging', 'software development'], score: 45, tools: ['GitHub Copilot', 'Tabnine', 'Amazon CodeWhisperer'] },
            'Marketing': { keywords: ['seo', 'content creation', 'social media', 'marketing campaigns'], score: 55, tools: ['Jasper.ai', 'Copy.ai', 'Hootsuite', 'SurferSEO'] }
        };

        let totalScore = 0;
        let skillsFound = new Set();
        let toolsFound = new Set();
        const textLower = text.toLowerCase();

        Object.keys(skillKeywords).forEach(skill => {
            const skillData = skillKeywords[skill];
            let skillIsPresent = false;
            skillData.keywords.forEach(keyword => {
                if (textLower.includes(keyword)) {
                    skillIsPresent = true;
                    skillsFound.add(skill);
                }
            });

            if(skillIsPresent) {
                totalScore += skillData.score;
                skillData.tools.forEach(tool => toolsFound.add(tool));
            }
        });

        const percentage = skillsFound.size > 0 ? Math.round((totalScore / (skillsFound.size * 100)) * 100) : 0;

        let recommendation;
        if (percentage >= 75) {
            recommendation = 'High Potential for Automation: This role involves many repetitive tasks that could be fully automated using the tools below.';
        } else if (percentage >= 40) {
            recommendation = 'Good Candidate for Augmentation: AI tools could assist and augment this role to improve efficiency and decision-making.';
        } else {
            recommendation = 'Primarily Human-Centric: This role requires complex, creative, or strategic skills. AI tools may assist with specific tasks.';
        }

        return { percentage, skills: Array.from(skillsFound), recommendation, tools: Array.from(toolsFound) };
    }
}

customElements.define('ai-analyzer', AiAnalyzer);
