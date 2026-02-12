
# Human+ Application Blueprint

## Overview

Human+ is a web-based application designed to be a strategic partner in AI-driven job redesign. It allows users to input job details, break down the role into specific tasks, and then receive an analysis of how AI can automate, augment, or leave tasks to humans. This helps organizations strategically redesign jobs for the future of work.

## Implemented Features

### Core Application
*   **Job Input:** Users can input a job title and a full job description.
*   **Task Breakdown:** An interactive table allows users to add, remove, and define specific tasks, the tools required for those tasks, and the skillsets involved.
*   **Analysis Dashboard:** Displays the results of the job analysis with a bar chart and qualitative feedback.
*   **Benchmark Analysis:** Compares the user's job analysis to a simulated industry knowledge base to provide context and strategic recommendations.

### Web Components
*   **`<tasks-table>`:** A custom element that provides the interactive table for task input.
*   **`<analysis-dashboard>`:** A custom element to display the analysis, including a bar chart with four categories (Automation, Augmentation, Human, and Uncertainty).
*   **`<benchmark-analysis>`:** A new custom element to display the benchmark comparison.

### Analysis Engine
*   **`AnalysisEngine.js`:** A module containing the core logic for analyzing the job data.
*   **Keyword-Based Analysis:** The engine uses a keyword-based approach to score tasks against four categories: automation, augmentation, human-centric, and uncertainty.
*   **Qualitative Feedback:** Based on the analysis scores, the application provides a qualitative summary with recommendations.
*   **Benchmark Comparison:** A new function in the analysis engine will compare the user's input to a mock knowledge base.

### Knowledge Base
*   **`LinkedInKnowledgeBase.js`:** A file containing a mock dataset of job roles, common tasks, and augmentation strategies to simulate a real-world knowledge base.

### Styling
*   **Modern CSS:** The application has a clean and modern look and feel, with a responsive layout.

## Current Plan: Add Benchmark Analysis

The current plan is to add a new "Benchmark Analysis" section below the analysis dashboard. This feature will compare the user's role and tasks to a simulated LinkedIn knowledge base to provide a richer analysis.

*   **Create Mock Knowledge Base:** I will create a `LinkedInKnowledgeBase.js` file to house the simulated data.
*   **Enhance Analysis Engine:** I will add a new function to the `AnalysisEngine.js` to perform the benchmark comparison.
*   **Create Benchmark Component:** I will create a new `<benchmark-analysis>` web component to display the results.
*   **Integrate into Application:** I will add the new component to the `index.html` and update `main.js` to orchestrate the data flow.
