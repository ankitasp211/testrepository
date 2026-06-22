import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { queryLocalLLM } from './llm-client.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/generate', async (req, res) => {
  const { projectName, prd } = req.body;

  if (!prd || !projectName) {
    return res.status(400).json({ error: 'projectName and prd are required.' });
  }

  const prompt = `Role: You are a Senior Functional Manual Tester with 10+ years of experience specializing in web application testing.\nYour task is to generate a comprehensive test plan and associated functional test cases for the VWO website application (vwo.com) based solely on the provided Product Requirements Document (PRD).\n\nObjective: Create a detailed test plan, including both high-level scenarios and granular test cases, covering all valid and invalid login functionality scenarios within the vwo.com web application. The output must be strictly aligned with the PRD document’s requirements. No additional features or functionalities should be inferred or created.\n\nInstructions & Constraints:\n- Strict Adherence to PRD: You must not introduce any new elements, APIs, error codes, UI components, functionality, or behavior beyond what is explicitly defined in the attached PRD document.\n- Traceability: Every assertion within your test cases and plan must be directly traceable back to a specific requirement outlined in the PRD.\n- Handling Ambiguity/Missing Information: If any detail in the PRD is ambiguous, unclear, or missing, respond with \"Insufficient information to determine.\" – do not attempt to fill this gap with assumptions. Label inferences as \"Inference (Low Confidence).\"\n- Deterministic Output: The output must be deterministic and repeatable. Ensure consistent formatting and structure across all deliverables.\n- Required Output Format: CSV for Test Cases, PDF for Test Plan.\n\nProduct Requirements Document:\n${prd}`;

  try {
    const generated = await generateTestOutput({ projectName, prd, prompt });
    return res.json(generated);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message || 'Failed to generate output.' });
  }
});

async function generateTestOutput({ projectName, prd, prompt }) {
  const llmResponse = await queryLocalLLM(prompt);

  if (!llmResponse || !llmResponse.plan || !llmResponse.csv) {
    throw new Error('Local LLM returned invalid output. Expected JSON with plan and csv keys.');
  }

  return llmResponse;
}

async function queryLocalLLM(payload) {
  const headers = {
    'Content-Type': 'application/json',
  };
  if (localLLMApiKey) {
    headers.Authorization = `Bearer ${localLLMApiKey}`;
  }

  const response = await fetch(localLLMEndpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Local LLM request failed: ${response.status} ${response.statusText} - ${errorText}`);
  }

  const result = await response.json();

  if (result.choices && Array.isArray(result.choices) && result.choices[0]?.message?.content) {
    try {
      return JSON.parse(result.choices[0].message.content);
    } catch {
      throw new Error('Failed to parse JSON from local LLM response. Ensure the model returns valid JSON with plan and csv.');
    }
  }

  if (result.plan && result.csv) {
    return result;
  }

  throw new Error('Unexpected local LLM response format.');
}

function startServer(listenPort, retryLimit = 10) {
  const server = app.listen(listenPort, () => {
    console.log(`Local generator running at http://localhost:${listenPort}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      const nextPort = listenPort + 1;
      if (nextPort <= port + retryLimit) {
        console.warn(`Port ${listenPort} is already in use. Trying port ${nextPort}...`);
        startServer(nextPort, retryLimit);
      } else {
        console.error(`Could not start server: all ports ${port}-${nextPort} are in use.`);
        process.exit(1);
      }
    } else {
      console.error('Server error:', error);
      process.exit(1);
    }
  });
}

startServer(port);
