const localLLMEndpoint = process.env.LOCAL_LLM_ENDPOINT || 'http://localhost:8000/v1/chat/completions';
const localLLMApiKey = process.env.LOCAL_LLM_API_KEY || '';
const localLLMModel = process.env.LOCAL_LLM_MODEL || 'gpt-4o-mini';
const localLLMType = (process.env.LOCAL_LLM_TYPE || 'openai').toLowerCase();

function buildOpenAIPayload(prompt) {
  return {
    model: localLLMModel,
    messages: [
      {
        role: 'system',
        content: 'You are a test plan and test case generator. Produce a JSON object with keys `plan` and `csv`.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.2,
    max_tokens: 1600,
  };
}

function buildPlainPayload(prompt) {
  return {
    prompt,
    model: localLLMModel,
    temperature: 0.2,
    max_tokens: 1600,
  };
}

function buildTextGenPayload(prompt) {
  return {
    prompt,
    model: localLLMModel,
    temperature: 0.2,
    max_new_tokens: 1600,
    top_p: 0.9,
  };
}

export async function queryLocalLLM(prompt) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (localLLMApiKey) {
    headers.Authorization = `Bearer ${localLLMApiKey}`;
  }

  const body = localLLMType === 'openai' ? buildOpenAIPayload(prompt) : buildTextGenPayload(prompt);
  const response = await fetch(localLLMEndpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Local LLM request failed: ${response.status} ${response.statusText} - ${errorText}`);
  }

  const raw = await response.text();

  try {
    const parsed = JSON.parse(raw);

    if (localLLMType === 'openai') {
      if (parsed.choices && Array.isArray(parsed.choices) && parsed.choices[0]?.message?.content) {
        return parseLLMContent(parsed.choices[0].message.content);
      }
    }

    if (parsed.plan && parsed.csv) {
      return parsed;
    }

    const textResponse = parseTextGenerationResponse(parsed);
    if (textResponse) {
      return parseLLMContent(textResponse);
    }

    throw new Error('Unexpected local LLM JSON format.');
  } catch (jsonError) {
    if (localLLMType === 'openai') {
      throw new Error(`Failed to parse local OpenAI-style response as JSON. Response was: ${raw}`);
    }
    return parseLLMContent(raw);
  }
}

function parseTextGenerationResponse(parsed) {
  if (!parsed || typeof parsed !== 'object') {
    return null;
  }

  if (typeof parsed.generated_text === 'string') {
    return parsed.generated_text;
  }

  if (typeof parsed.output_text === 'string') {
    return parsed.output_text;
  }

  if (Array.isArray(parsed.results) && parsed.results.length > 0) {
    const first = parsed.results[0];
    if (typeof first.text === 'string') {
      return first.text;
    }
    if (typeof first.generated_text === 'string') {
      return first.generated_text;
    }
  }

  if (Array.isArray(parsed.generations) && parsed.generations.length > 0) {
    const firstGen = parsed.generations[0];
    if (Array.isArray(firstGen) && firstGen.length > 0 && typeof firstGen[0].text === 'string') {
      return firstGen[0].text;
    }
  }

  return null;
}

function parseLLMContent(content) {
  if (typeof content !== 'string') {
    throw new Error('LLM content is not a string.');
  }

  try {
    const parsed = JSON.parse(content);
    if (parsed.plan && parsed.csv) {
      return parsed;
    }
    throw new Error('Parsed content does not contain plan and csv keys.');
  } catch {
    const trimmed = content.trim();
    const jsonText = extractJsonFromText(trimmed);
    if (!jsonText) {
      throw new Error('Failed to parse LLM response content as JSON. Ensure the model replies with valid JSON containing plan and csv.');
    }

    const parsed = JSON.parse(jsonText);
    if (parsed.plan && parsed.csv) {
      return parsed;
    }

    throw new Error('Parsed content does not contain plan and csv keys.');
  }
}

function extractJsonFromText(text) {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return null;
  }

  return jsonMatch[0];
}
