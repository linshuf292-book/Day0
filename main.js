document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    // Router logic
    if (path.includes('index.html') || path === '/') {
        const individualBtn = document.getElementById('individual-user-btn');
        const enterpriseBtn = document.getElementById('enterprise-user-btn');

        individualBtn.addEventListener('click', () => {
            window.location.href = 'individual.html';
        });

        enterpriseBtn.addEventListener('click', () => {
            window.location.href = 'enterprise.html';
        });
    } else if (path.includes('individual.html')) {
        import('./components/IndividualDashboard.js');
        import('./components/CareerAdvisory.js');
        import('./components/PersonalityTest.js');
        
        const analyzeBtn = document.getElementById('analyze-cv');
        analyzeBtn.addEventListener('click', () => {
            // Placeholder for analysis logic
            alert('CV analysis is in progress!');
        });

    } else if (path.includes('enterprise.html')) {
        const loginBtn = document.getElementById('login-btn');
        loginBtn.addEventListener('click', () => {
            // Placeholder for login logic
            window.location.href = 'enterprise-dashboard.html';
        });

    } else if (path.includes('enterprise-dashboard.html')) {
        import('./components/EnterpriseDashboard.js');
        import('./components/JobRedesignRecommendations.js');

        const analyzeCvsBtn = document.getElementById('analyze-cvs');
        analyzeCvsBtn.addEventListener('click', () => {
            // Placeholder for analysis logic
            alert('Bulk CV analysis is in progress!');
        });
    } 
    // Keep old logic for backwards compatibility with the original page, if needed.
    else {
        initializeOldPage();
    }
});


function initializeOldPage() {
    // Dynamically import old components only if they are on the page
    if (document.querySelector('tasks-table')) {
        import('./components/TasksTable.js');
    }
    if (document.querySelector('analysis-dashboard')) {
        import('./components/AnalysisDashboard.js');
    }
    if (document.querySelector('benchmark-analysis')) {
        import('./components/BenchmarkAnalysis.js');
    }
    if (document.querySelector('history-panel')) {
        import('./components/HistoryPanel.js');
    }
    if (document.querySelector('skills-and-tools-analysis')) {
        import('./components/SkillsAndToolsAnalysis.js');
    }
    
    // Import analysis engine
    import('./AnalysisEngine.js').then(({ analyzeJob, benchmarkAnalysis, analyzeCommonSkillsAndTools }) => {

        const jobTitleEl = document.getElementById('jobTitle');
        const jobDescriptionEl = document.getElementById('jobDescription');
        const tasksTableEl = document.querySelector('tasks-table');
        const analysisDashboardEl = document.querySelector('analysis-dashboard');
        const benchmarkAnalysisEl = document.querySelector('benchmark-analysis');
        const historyPanelEl = document.querySelector('history-panel');
        const skillsAndToolsAnalysisEl = document.querySelector('skills-and-tools-analysis');
        const saveAnalysisBtn = document.getElementById('saveAnalysis');

        if (!jobTitleEl) return; // Exit if we are not on the old page

        let analysisHistory = JSON.parse(localStorage.getItem('analysisHistory')) || [];

        function performAnalysis() {
            const jobTitle = jobTitleEl.value;
            const jobDescription = jobDescriptionEl.value;
            const tasks = tasksTableEl.getTasks();

            const analysis = analyzeJob(jobTitle, jobDescription, tasks);
            analysisDashboardEl.updateDashboard(analysis);

            const benchmark = benchmarkAnalysis(jobTitle);
            benchmarkAnalysisEl.updateBenchmark(benchmark, tasks);
        }

        function performCommonSkillsAndToolsAnalysis() {
            const commonAnalysis = analyzeCommonSkillsAndTools(analysisHistory);
            skillsAndToolsAnalysisEl.updateAnalysis(commonAnalysis);
        }

        function saveAnalysis() {
            const newAnalysis = {
                jobTitle: jobTitleEl.value,
                jobDescription: jobDescriptionEl.value,
                tasks: tasksTableEl.getTasks(),
                timestamp: new Date().toISOString()
            };
            analysisHistory.unshift(newAnalysis); // Add to the beginning
            if (analysisHistory.length > 10) { // Keep only the last 10
                analysisHistory.pop();
            }
            localStorage.setItem('analysisHistory', JSON.stringify(analysisHistory));
            historyPanelEl.updateHistory(analysisHistory);
            performCommonSkillsAndToolsAnalysis(); // Re-run the common skills analysis
            alert('Analysis saved!');
        }

        function loadAnalysisFromHistory(index) {
            const selectedAnalysis = analysisHistory[index];
            jobTitleEl.value = selectedAnalysis.jobTitle;
            jobDescriptionEl.value = selectedAnalysis.jobDescription;
            tasksTableEl.setTasks(selectedAnalysis.tasks);
            performAnalysis();
        }

        jobTitleEl.addEventListener('input', performAnalysis);
        jobDescriptionEl.addEventListener('input', performAnalysis);
        tasksTableEl.addEventListener('tasks-updated', performAnalysis);
        saveAnalysisBtn.addEventListener('click', saveAnalysis);
        historyPanelEl.addEventListener('history-selected', (e) => {
            loadAnalysisFromHistory(e.detail.index);
        });

        // Initial Load
        historyPanelEl.updateHistory(analysisHistory);
        if (analysisHistory.length > 0) {
            loadAnalysisFromHistory(0); // Load the most recent analysis
        }
        performCommonSkillsAndToolsAnalysis(); // Perform initial analysis of skills/tools
    });
}
