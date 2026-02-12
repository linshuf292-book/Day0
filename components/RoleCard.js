class RoleCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    border: 1px solid #eee;
                    padding: 2rem;
                    border-radius: 8px;
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
                }
                h2 {
                    color: var(--headline-color, #343a40);
                    font-size: 1.75rem;
                    margin-top: 0;
                }
                h3 {
                    color: var(--headline-color, #343a40);
                    border-bottom: 2px solid var(--primary-color, #007bff);
                    padding-bottom: 0.5rem;
                    margin-top: 1.5rem;
                }
                p {
                    white-space: pre-wrap;
                }
                .department {
                    font-weight: bold;
                    color: var(--secondary-color, #6c757d);
                    margin-bottom: 1rem;
                }
                .skills-container {
                    margin-top: 1rem;
                }
            </style>
            <div id="role-card-content">
                <h2 id="title">Job Title</h2>
                <div id="department" class="department">Department</div>
                <h3>Summary</h3>
                <p id="summary">Job summary will appear here.</p>
                <h3>Responsibilities</h3>
                <p id="responsibilities">Key responsibilities will be listed here.</p>
                <h3>Skills</h3>
                <div id="skills" class="skills-container"></div>
            </div>
        `;
    }

    static get observedAttributes() {
        return ['title', 'department', 'summary', 'responsibilities', 'skills'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue) return;
        switch (name) {
            case 'title':
                this.shadowRoot.getElementById('title').textContent = newValue;
                break;
            case 'department':
                this.shadowRoot.getElementById('department').textContent = newValue;
                break;
            case 'summary':
                this.shadowRoot.getElementById('summary').textContent = newValue;
                break;
            case 'responsibilities':
                this.shadowRoot.getElementById('responsibilities').textContent = newValue;
                break;
            case 'skills':
                const skillsContainer = this.shadowRoot.getElementById('skills');
                skillsContainer.innerHTML = '';
                if (newValue) {
                    newValue.split(',').forEach(skill => {
                        if (skill.trim()) {
                            const skillTag = document.createElement('skill-tag');
                            skillTag.textContent = skill.trim();
                            skillsContainer.appendChild(skillTag);
                        }
                    });
                }
                break;
        }
    }
}

customElements.define('role-card', RoleCard);
