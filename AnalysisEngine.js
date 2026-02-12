const knowledgeBase = {
    automation: ['data entry', 'reporting', 'scheduling', 'processing', 'excel', 'repetitive', 'routine'],
    augmentation: ['analysis', 'planning', 'designing', 'writing', 'power bi', 'optimize', 'troubleshoot'],
    human: ['strategy', 'leadership', 'coaching', 'relationship', 'development', 'negotiation', 'emotional intelligence']
};

export function analyzeJob(jobTitle, jobDescription, tasks) {
    let automationScore = 0;
    let augmentationScore = 0;
    let humanScore = 0;
    let uncertaintyScore = 0;

    // Initial scoring based on title and description
    const jobHeaderText = `${jobTitle} ${jobDescription}`.toLowerCase();
    knowledgeBase.automation.forEach(keyword => {
        if (jobHeaderText.includes(keyword)) automationScore++;
    });
    knowledgeBase.augmentation.forEach(keyword => {
        if (jobHeaderText.includes(keyword)) augmentationScore++;
    });
    knowledgeBase.human.forEach(keyword => {
        if (jobHeaderText.includes(keyword)) humanScore++;
    });

    // Task-specific scoring
    tasks.forEach(task => {
        const taskText = `${task.task} ${task.tools} ${task.skills}`.toLowerCase();
        if (!taskText.trim()) return; // Skip empty tasks

        let isClassified = false;

        knowledgeBase.automation.forEach(keyword => {
            if (taskText.includes(keyword)) {
                automationScore++;
                isClassified = true;
            }
        });

        knowledgeBase.augmentation.forEach(keyword => {
            if (taskText.includes(keyword)) {
                augmentationScore++;
                isClassified = true;
            }
        });

        knowledgeBase.human.forEach(keyword => {
            if (taskText.includes(keyword)) {
                humanScore++;
                isClassified = true;
            }
        });

        if (!isClassified) {
            uncertaintyScore++;
        }
    });

    const total = automationScore + augmentationScore + humanScore + uncertaintyScore;
    if (total === 0) {
        return {
            percentages: { automation: 0, augmentation: 0, human: 0, uncertainty: 100 },
            qualitativeAnalysis: "Please enter a job title, description, and at least one task to begin the analysis."
        };
    }

    const percentages = {
        automation: (automationScore / total) * 100,
        augmentation: (augmentationScore / total) * 100,
        human: (humanScore / total) * 100,
        uncertainty: (uncertaintyScore / total) * 100,
    };

    let qualitativeAnalysis = "### Detailed Job Redesign Analysis\n\n";
    const primaryCategory = Object.keys(percentages).reduce((a, b) => percentages[a] > percentages[b] ? a : b);

    switch (primaryCategory) {
        case 'automation':
            qualitativeAnalysis += "**High Potential for Automation:** A significant portion of this role involves repetitive or data-driven tasks. \n\n**Recommendation:** Identify the most time-consuming, routine tasks and explore AI tools to automate them. This could free up the employee to focus on higher-value activities that require critical thinking and problem-solving. Look into robotic process automation (RPA) or specific software that handles data processing and reporting.";
            break;
        case 'augmentation':
            qualitativeAnalysis += "**Prime for Augmentation:** This role can be significantly enhanced with AI tools. The tasks involve complex analysis, planning, or creative work where AI can act as a powerful assistant. \n\n**Recommendation:** Introduce AI-powered tools for data analysis (like Power BI with AI features), content creation assistants, or design tools. This will boost productivity, improve the quality of work, and allow the employee to tackle more complex challenges.";
            break;
        case 'human':
            qualitativeAnalysis += "**Human-Centric Role:** The core responsibilities of this job rely heavily on uniquely human skills like leadership, strategic thinking, emotional intelligence, and relationship building. \n\n**Recommendation:** Focus on leveraging AI to support, not replace, these core functions. AI can handle administrative tasks (scheduling, email sorting) to free up more time for strategic work and human interaction. AI can also provide data-driven insights to inform better decision-making.";
            break;
        case 'uncertainty':
             qualitativeAnalysis += "**High Uncertainty:** The tasks for this role are not clearly defined or do not align well with the analysis model. \n\n**Recommendation:** Please provide more specific details about the tasks, tools, and skills required. Use descriptive language and avoid jargon where possible. The more detailed the input, the more accurate the analysis will be.";
             break;
    }

    if (percentages.uncertainty > 20 && primaryCategory !== 'uncertainty') {
        qualitativeAnalysis += `\n\n**Note on Uncertainty:** There is a ${Math.round(percentages.uncertainty)}% level of uncertainty in this analysis. This suggests some tasks are not well-defined or fall outside of clear automation, augmentation, or human-centric categories. Refining the task descriptions could yield a more precise analysis.`;
    }

    return {
        percentages,
        qualitativeAnalysis
    };
}
