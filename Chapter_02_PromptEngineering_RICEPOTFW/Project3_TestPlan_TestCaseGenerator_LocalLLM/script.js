const prdText = document.getElementById('prdText');
const prdFile = document.getElementById('prdFile');
const generateButton = document.getElementById('generateButton');
const clearButton = document.getElementById('clearButton');
const planOutput = document.getElementById('planOutput');
const csvOutput = document.getElementById('csvOutput');
const copyPlan = document.getElementById('copyPlan');
const copyCsv = document.getElementById('copyCsv');
const promptBox = document.getElementById('promptBox');
const togglePrompt = document.getElementById('togglePrompt');

const promptBody = `Role: You are a Senior Functional Manual Tester with 10+ years of experience specializing in web application testing.\nYour task is to generate a comprehensive test plan and associated functional test cases for the VWO website application (vwo.com) based solely on the provided Product Requirements Document (PRD).\n\nObjective: Create a detailed test plan, including both high-level scenarios and granular test cases, covering all valid and invalid login functionality scenarios within the vwo.com web application. The output must be strictly aligned with the PRD document’s requirements. No additional features or functionalities should be inferred or created.\n\nInstructions & Constraints:\n- Strict Adherence to PRD: You must not introduce any new elements, APIs, error codes, UI components, functionality, or behavior beyond what is explicitly defined in the attached PRD document.\n- Traceability: Every assertion within your test cases and plan must be directly traceable back to a specific requirement outlined in the PRD.\n- Handling Ambiguity/Missing Information: If any detail in the PRD is ambiguous, unclear, or missing, respond with \"Insufficient information to determine.\" – do not attempt to fill this gap with assumptions. Label inferences as \"Inference (Low Confidence).\"\n- Deterministic Output: The output must be deterministic and repeatable. Ensure consistent formatting and structure across all deliverables.\n- Required Output Format: CSV for Test Cases, PDF for Test Plan.\n`;

promptBox.textContent = promptBody;

togglePrompt.addEventListener('click', () => {
  promptBox.classList.toggle('collapsed');
});

prdFile.addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const text = await file.text();
  prdText.value = text;
});

generateButton.addEventListener('click', async () => {
  const prd = prdText.value.trim();
  const projectName = document.getElementById('projectName').value.trim() || 'Local LLM Test Plan';
  if (!prd) {
    alert('Please paste or load a PRD before generating output.');
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = 'Generating...';

  try {
    const response = await fetch('/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ projectName, prd }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown server error' }));
      throw new Error(error.error || 'Failed to generate output.');
    }

    const { plan, csv } = await response.json();
    planOutput.value = plan;
    csvOutput.value = csv;
  } catch (error) {
    alert(`Error: ${error.message}`);
  } finally {
    generateButton.disabled = false;
    generateButton.textContent = 'Generate Output';
  }
});

clearButton.addEventListener('click', () => {
  prdText.value = '';
  planOutput.value = '';
  csvOutput.value = '';
});

copyPlan.addEventListener('click', async () => {
  if (!planOutput.value) return;
  await navigator.clipboard.writeText(planOutput.value);
  alert('Test plan preview copied to clipboard.');
});

copyCsv.addEventListener('click', async () => {
  if (!csvOutput.value) return;
  await navigator.clipboard.writeText(csvOutput.value);
  alert('CSV preview copied to clipboard.');
});
