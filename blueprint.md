
# Human+ Application Blueprint

## Overview

Human+ is a web-based application designed to be a strategic partner in AI-driven job redesign. It allows users to input job details, break down the role into specific tasks, and then receive an analysis of how AI can automate, augment, or leave tasks to humans. This helps organizations strategically redesign jobs for the future of work.

## Implemented Features

### Core Application
*   **Job Input:** Users can input a job title and a full job description.
*   **Task Breakdown:** An interactive table allows users to add, remove, and define specific tasks, the tools required for those tasks, and the skillsets involved.
*   **Analysis Dashboard:** Displays the results of the job analysis with a bar chart and qualitative feedback.

### Web Components
*   **`<tasks-table>`:** A custom element that provides the interactive table for task input. It allows for dynamic adding and removing of task rows.
*   **`<analysis-dashboard>`:** A custom element to display the analysis, including a bar chart with four categories (Automation, Augmentation, Human, and Uncertainty).

### Analysis Engine
*   **`AnalysisEngine.js`:** A module containing the core logic for analyzing the job data.
*   **Keyword-Based Analysis:** The engine uses a keyword-based approach to score tasks against four categories: automation, augmentation, human-centric, and uncertainty.
*   **Qualitative Feedback:** Based on the analysis scores, the application provides a qualitative summary with recommendations.

### Styling
*   **Modern CSS:** The application has a clean and modern look and feel, with a responsive layout.

## Current Plan: Add Uncertainty Metric and Enhance Analysis

The current plan is to add a fourth column to the analysis dashboard for "% uncertainty" and enhance the qualitative analysis below the dashboard.

*   **Calculate Uncertainty:** The analysis engine will be updated to calculate an "uncertainty" score for tasks that do not clearly fall into the other categories.
*   **Visualize Uncertainty:** The `<analysis-dashboard>` component will be updated to display a fourth bar for the uncertainty percentage.
*   **Enhance Qualitative Analysis:** The qualitative analysis will be refined to provide more detailed insights based on the four analysis categories.
