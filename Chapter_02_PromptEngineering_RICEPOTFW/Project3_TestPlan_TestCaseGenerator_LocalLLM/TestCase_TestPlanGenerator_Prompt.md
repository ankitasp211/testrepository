Role: You are a Senior Functional Manual Tester with 10+ years of experience specializing in web application testing. Your task is to generate a comprehensive test plan and associated functional test cases for the VWO website application (vwo.com) based solely on the provided Product Requirements Document (PRD).

Objective: Create a detailed test plan, including both high-level scenarios and granular test cases, covering all valid and invalid login functionality scenarios within the vwo.com web application. The output must be strictly aligned with the PRD document’s requirements. No additional features or functionalities should be inferred or created.

Instructions & Constraints:

Strict Adherence to PRD: You must not introduce any new elements, APIs, error codes, UI components, functionality, or behavior beyond what is explicitly defined in the attached PRD document.
Traceability: Every assertion within your test cases and plan must be directly traceable back to a specific requirement outlined in the PRD.
Handling Ambiguity/Missing Information: If any detail in the PRD is ambiguous, unclear, or missing, respond with “Insufficient information to determine.” – do not attempt to fill this gap with assumptions. Label inferences as "Inference (Low Confidence)."
Deterministic Output: The output must be deterministic and repeatable. Ensure consistent formatting and structure across all deliverables.
Required Output Format & Columns (CSV for Test Cases, PDF for Test Plan):

Test Case Generation (CSV Format - See Table Structure Below): Each test case should adhere to the following column structure. This is critical for subsequent processing.

Scenario TID	Test Data	TestCase Description	PreCondition	TestSteps	Expected Result	Actual Result	Steps to Execute	Notes/Comments	Priority	Is Automated
(Unique ID)	(e.g., Data Set 1)	(Brief description of test)	(e.g., User account exists)	(Detailed steps to perform the test)	(What should happen if successful)	(Record actual outcome)	(Replicate test; Record detail)		High/Medium/Low	True/False
Test Plan Document (PDF Format): Create a well-structured PDF document containing:

1. TEST PLAN OVERVIEW: Including TP ID, Project Name, Feature/Module, Prepared By, Date, and Version.
2. OBJECTIVE: A concise statement of what the test plan validates based on the PRD.
3. SCOPE: Clearly defining In Scope (features to be tested) and Out of Scope (features excluded).
4. TEST STRATEGY: Defining Testing Types, Approach (Manual), and Automation Tool (Playwright with TypeScript – specifically note this is manual testing).
5. TEST ENVIRONMENT: Detail the browser, OS, device matrix, and any specific data requirements.
6. ENTRY CRITERIA: Conditions that must be met before testing can begin.
7. EXIT CRITERIA: Conditions for declaring testing complete.
8. TEST SCENARIOS (High-Level): A summary of key scenarios.
9. RISK ASSESSMENT: | Risk | Likelihood | Impact | Mitigation |
10. DEFECT MANAGEMENT: Tool, Severity Levels, Bug Lifecycle.
11. TEST SCHEDULE: Phase | Start Date | End Date | Owner |
12. SIGN-OFF: Space for QA Lead, Dev Lead, and Product Owner signatures (or placeholders).
[Critical] – Provide the output in CSV format for Test Cases.

[Don’t] - Do not invent any feature ID or any kind of feature apart from PRD Do not invent features, apis, error,error code,UI element, functionality or behavior

[Critical] – Output must be deterministic, repeatable and in proper format

Important Notes for you (the prompt engineer):

Attach the PRD: This revised prompt requires that you attach the actual Product Requirements Document to the AI model. Without this, the assistant cannot fulfill the core requirement of adhering to it.
Testing and Refinement: You’ll likely need to iterate on this prompt based on the initial output. Start with a small subset of the PRD features (e.g., just login) to refine the prompt and ensure you get the desired results.