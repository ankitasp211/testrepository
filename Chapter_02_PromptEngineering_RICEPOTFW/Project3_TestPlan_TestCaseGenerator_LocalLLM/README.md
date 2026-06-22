# Local Test Plan & Test Case Generator UI

This project folder now includes a browser-based UI and a backend for local model integration.

## Files added

- `index.html` — main UI page
- `styles.css` — styling for the interface
- `script.js` — frontend behavior and backend request handler
- `server.js` — local Express server
- `llm-client.js` — local LLM request wrapper
- `package.json` — project dependencies and start script

## How to use

1. Install dependencies:
   `npm install`
2. Set local server environment variables as needed.
3. Start the backend server:
   `npm start`
4. Open `http://localhost:3000` in your browser.
5. Paste the PRD content into the PRD field, or click **Load PRD file**.
6. Click **Generate Output** to send the request to the local backend.
7. Use **Copy Plan** or **Copy CSV** to export results.

## Local LLM integration

The backend can route requests to your local model endpoint. Configure the environment variables as needed:

- `LOCAL_LLM_ENDPOINT` — URL for your local model API (default: `http://localhost:8000/v1/chat/completions`)
- `LOCAL_LLM_API_KEY` — optional bearer token for the local model server
- `LOCAL_LLM_MODEL` — model name for the local endpoint (default: `gpt-4o-mini`)
- `LOCAL_LLM_TYPE` — `openai` for OpenAI-style chat completions or `plain` for simple text APIs (default: `openai`)

Example Windows PowerShell setup:

```powershell
$env:LOCAL_LLM_ENDPOINT = 'http://localhost:8000/v1/chat/completions'
$env:LOCAL_LLM_API_KEY = 'your_api_key_here'
$env:LOCAL_LLM_MODEL = 'gpt-4o-mini'
$env:LOCAL_LLM_TYPE = 'openai'
npm start
```

## Expected response format

The backend supports these response patterns:

1. OpenAI-style chat response:

```json
{
  "choices": [
    {
      "message": {
        "content": "{ \"plan\": \"...\", \"csv\": \"...\" }"
      }
    }
  ]
}
```

2. Direct JSON response:

```json
{
  "plan": "...full test plan text...",
  "csv": "...CSV text..."
}
```

If your model returns text only, wrap the response so the returned content is valid JSON with `plan` and `csv` keys.

## Notes

- The server now retries `3001`, `3002`, etc., if port `3000` is already in use.
- The UI sends POST requests to `/generate` and displays the returned `plan` and `csv`.

## Next step

Run the server and point the UI at your local LLM service. If you want, I can also add a sample wrapper specifically for `gpt4all` or `llama.cpp` to make the integration plug-and-play.