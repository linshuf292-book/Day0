class TasksTable extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                table {
                    width: 100%;
                    border-collapse: collapse;
                }
                th, td {
                    border: 1px solid #ccc;
                    padding: 8px;
                    text-align: left;
                }
                th {
                    background-color: #f2f2f2;
                }
                .task-row {
                    margin-bottom: 5px;
                }
                input {
                    width: 95%;
                }
                button {
                    padding: 5px 10px;
                    background-color: #ff4d4d;
                    color: white;
                    border: none;
                    cursor: pointer;
                }
            </style>
            <table>
                <thead>
                    <tr>
                        <th>Specific Tasks</th>
                        <th>Tools Required</th>
                        <th>Skillset</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody id="task-body">
                </tbody>
            </table>
            <button id="add-row">Add Task</button>
        `;

        this.shadowRoot.getElementById('add-row').addEventListener('click', () => this.addRow());
    }

    connectedCallback() {
        if (this.shadowRoot.getElementById('task-body').children.length === 0) {
            this.addRow();
        }
    }

    addRow() {
        const tbody = this.shadowRoot.getElementById('task-body');
        const row = document.createElement('tr');
        row.classList.add('task-row');
        row.innerHTML = `
            <td><input type="text" class="task-input" placeholder="e.g., Analyze sales data"></td>
            <td><input type="text" class="tools-input" placeholder="e.g., Power BI, Excel"></td>
            <td><input type="text" class="skill-input" placeholder="e.g., Data Analysis"></td>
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
}

customElements.define('tasks-table', TasksTable);
