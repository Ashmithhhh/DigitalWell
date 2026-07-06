// server.js — DigitalWell backend
// A minimal Express server that securely proxies requests to the Google Gemini API.
// Your API key lives ONLY here, on the server — never in the browser.
//
// The frontend (public/index.html) was originally built against Anthropic's
// Messages API shape. To avoid touching any frontend code, this server
// translates requests/responses between that shape and Gemini's API shape.

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

if (!GEMINI_API_KEY) {
  console.error('❌ Missing GEMINI_API_KEY in .env file. See .env.example.');
  process.exit(1);
}

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static('public')); // serves index.html

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'DigitalWell backend is running (Gemini)' });
});

// ─── Helpers: translate between Anthropic-style shape (used by the frontend) and Gemini's shape ───

// Anthropic messages [{role:'user'|'assistant', content:'...'}] -> Gemini contents [{role:'user'|'model', parts:[{text}]}]
function toGeminiContents(messages) {
  return messages.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: typeof m.content === 'string' ? m.content : JSON.stringify(m.content) }],
  }));
}

// Anthropic tool definition {name, description, input_schema} -> Gemini function declaration {name, description, parameters}
function toGeminiTools(tools) {
  if (!tools || !tools.length) return undefined;
  const clean = (schema) => JSON.parse(JSON.stringify(schema));
  return [{
    functionDeclarations: tools.map(t => ({
      name: t.name,
      description: t.description,
      parameters: clean(t.input_schema),
    })),
  }];
}

// Gemini response -> Anthropic-style {content: [...]}
function fromGeminiResponse(data) {
  const candidate = data.candidates?.[0];
  const parts = candidate?.content?.parts || [];
  const content = [];

  for (const part of parts) {
    if (part.text) {
      content.push({ type: 'text', text: part.text });
    }
    if (part.functionCall) {
      content.push({
        type: 'tool_use',
        name: part.functionCall.name,
        input: part.functionCall.args || {},
      });
    }
  }

  if (content.length === 0) {
    content.push({ type: 'text', text: '' });
  }

  return { content };
}

async function callGemini({ system, contents, tools, forceFunctionName }) {
  const body = { contents };
  if (system) {
    body.systemInstruction = { parts: [{ text: system }] };
  }
  if (tools) {
    body.tools = tools;
    if (forceFunctionName) {
      body.toolConfig = {
        functionCallingConfig: { mode: 'ANY', allowedFunctionNames: [forceFunctionName] },
      };
    }
  }

  const response = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await response.json();
  if (!response.ok) {
    const msg = data.error?.message || 'Gemini API error';
    const err = new Error(msg);
    err.status = response.status;
    err.data = data;
    throw err;
  }
  return data;
}

// Main chat endpoint — used for the conversational Wells chatbot
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, system } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    const data = await callGemini({
      system,
      contents: toGeminiContents(messages),
    });

    res.json(fromGeminiResponse(data));
  } catch (err) {
    console.error('Server error in /api/chat:', err.data || err.message);
    res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
  }
});

// Report endpoint — used for the final structured wellbeing report (tool use / function calling)
app.post('/api/report', async (req, res) => {
  try {
    const { messages, system, tools, tool_choice } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    const geminiTools = toGeminiTools(tools);
    const forceFunctionName = tool_choice?.type === 'tool' ? tool_choice.name : undefined;

    const data = await callGemini({
      system,
      contents: toGeminiContents(messages),
      tools: geminiTools,
      forceFunctionName,
    });

    res.json(fromGeminiResponse(data));
  } catch (err) {
    console.error('Server error in /api/report:', err.data || err.message);
    res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ DigitalWell backend running at http://localhost:${PORT}`);
  console.log(`   Powered by Google Gemini (${MODEL})`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
});
