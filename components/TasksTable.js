class TasksTable extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    --primary-color: #4A90E2;
                    --secondary-color: #F5A623;
                    --danger-color: #E74C3C;
                    --light-gray-color: #f8f9fa;
                    --border-color: #e0e0e0;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 1rem;
                }
                th, td {
                    border: 1px solid var(--border-color);
                    padding: 12px;
                    text-align: left;
                    vertical-align: middle;
                }
                th {
                    background-color: var(--light-gray-color);
                    color: var(--primary-color);
                    font-weight: 500;
                }
                input[type="text"] {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid var(--border-color);
                    border-radius: 4px;
                    box-sizing: border-box;
                    transition: border-color 0.3s ease;
                }
                input[type="text"]:focus {
                    border-color: var(--primary-color);
                    outline: none;
                }
                .remove-row {
                    background-color: var(--danger-color);
                    color: white;
                    border: none;
                    border-radius: 50%;
                    width: 30px;
                    height: 30px;
                    cursor: pointer;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background-color 0.3s ease;
                }
                .remove-row:hover {
                    background-color: #c0392b;
                }
                #add-row {
                    background-color: var(--primary-color);
                    color: white;
                    border: none;
                    border-radius: 4px;
                    padding: 10px 15px;
                    cursor: pointer;
                    font-weight: 500;
                    transition: background-color 0.3s ease;
                    margin-top: 1rem;
                }
                #add-row:hover {
                    background-color: #357ABD;
                }
            </style>
            <table>
                <thead>
                    <tr>
                        <th>Specific Tasks</th>
                        <th>Tools Required</th>
                        <th>Skillset</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody id="task-body">
                </tbody>
            </table>
            <button id="add-row">+ Add Task</button>
        `;

        this.shadowRoot.getElementById('add-row').addEventListener('click', () => this.addRow());
    }

    connectedCallback() {
        if (this.shadowRoot.getElementById('task-body').children.length === 0) {
            this.addRow();
        }
    }

    addRow(task = '', tools = '', skills = '') {
        const tbody = this.shadowRoot.getElementById('task-body');
        const row = document.createElement('tr');
        row.classList.add('task-row');
        row.innerHTML = `
            <td><input type="text" class="task-input" placeholder="e.g., Analyze sales data" value="${task}"></td>
            <td><input type="text" class="tools-input" placeholder="e.g., Power BI, Excel" value="${tools}"></td>
            <td><input type="text" class="skill-input" placeholder="e.g., Data Analysis" value="${skills}"></td>
            <td><button class="remove-row">X</button></td>
        `;
        tbody.appendChild(row);
        row.querySelector('.remove-row').addEventListener('click', () => {
            row.remove();
            this.dispatchEvent(new CustomEvent('tasks-updated'));
        });

        row.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', () => {
                this.dispatchEvent(new CustomEvent('tasks-updated'));
            });
        });
    }

    getTasks() {
        const tasks = [];
        this.shadowRoot.querySelectorAll('.task-row').forEach(row => {
            tasks.push({
                task: row.querySelector('.task-input').value,
                tools: row.querySelector('.tools-input').value,
                skills: row.querySelector('.skill-input').value
            });
        });
        return tasks;
    }

    setTasks(tasks) {
        const tbody = this.shadowRoot.getElementById('task-body');
        tbody.innerHTML = ''; // Clear existing rows
        if (tasks && tasks.length > 0) {
            tasks.forEach(task => {
                this.addRow(task.task, task.tools, task.skills);
            });
        } else {
            this.addRow(); // Add one empty row if there are no tasks
        }
    }
}

customElements.define('tasks-table', TasksTable);
