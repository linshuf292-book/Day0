
class JobRoleForm extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                label {
                    font-weight: bold;
                }
                input, textarea {
                    width: 100%;
                    box-sizing: border-box; /* Ensures padding doesn't affect width */
                    border-radius: 4px;
                    border: 1px solid #ced4da;
                    padding: 0.75rem;
                }
                textarea {
                    height: 120px;
                    font-family: inherit;
                }
                .skills-input-container {
                    display: flex;
                    gap: 0.5rem;
                }
                .skills-input-container input {
                    flex-grow: 1;
                }
                #skills-container {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                    margin-top: 0.5rem;
                }
                button {
                    background-color: var(--primary-color, #007bff);
                    color: white;
                    border: none;
                    cursor: pointer;
                    padding: 0.75rem;
                    border-radius: 4px;
                }
            </style>
            <form id="job-role-form">
                <label for="title">Job Title</label>
                <input type="text" id="title" name="title" required>

                <label for="department">Department</label>
                <input type="text" id="department" name="department" required>

                <label for="summary">Job Summary</label>
                <textarea id="summary" name="summary" required></textarea>

                <label for="responsibilities">Key Responsibilities</label>
                <textarea id="responsibilities" name="responsibilities" required></textarea>

                <label for="skills">Skills</label>
                <div class="skills-input-container">
                    <input type="text" id="skills-input" placeholder="Add a skill">
                    <button type="button" id="add-skill-btn">Add</button>
                </div>
                <div id="skills-container"></div>
                <input type="hidden" id="skills" name="skills">
            </form>
        `;

        this.skills = [];
    }

    connectedCallback() {
        const form = this.shadowRoot.getElementById('job-role-form');
        const addSkillBtn = this.shadowRoot.getElementById('add-skill-btn');
        const skillsInput = this.shadowRoot.getElementById('skills-input');
        const skillsContainer = this.shadowRoot.getElementById('skills-container');
        const hiddenSkillsInput = this.shadowRoot.getElementById('skills');

        const updateSkills = () => {
            skillsContainer.innerHTML = '';
            this.skills.forEach((skill, index) => {
                const skillTag = document.createElement('skill-tag');
                skillTag.textContent = skill;
                const removeBtn = document.createElement('button');
                removeBtn.textContent = 'x';
                removeBtn.style.marginLeft = '5px';
                removeBtn.style.cursor = 'pointer';
                removeBtn.onclick = () => {
                    this.skills.splice(index, 1);
                    updateSkills();
                };
                skillTag.appendChild(removeBtn);
                skillsContainer.appendChild(skillTag);
            });
            hiddenSkillsInput.value = this.skills.join(',');
            this.dispatchFormChange('skills', hiddenSkillsInput.value);
        };

        addSkillBtn.addEventListener('click', () => {
            const skill = skillsInput.value.trim();
            if (skill && !this.skills.includes(skill)) {
                this.skills.push(skill);
                skillsInput.value = '';
                updateSkills();
            }
        });
        
        skillsInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addSkillBtn.click();
            }
        });

        form.addEventListener('input', (e) => {
            if (e.target.id !== 'skills-input') {
                this.dispatchFormChange(e.target.name, e.target.value);
            }
        });
    }

    dispatchFormChange(name, value) {
        this.dispatchEvent(new CustomEvent('form-change', {
            bubbles: true,
            composed: true,
            detail: { name, value }
        }));
    }
}

customElements.define('job-role-form', JobRoleForm);
