const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-4-20250514";

async function callLLM(prompt: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");

  const body = {
    model: MODEL,
    max_tokens: 1500,
    messages: [{ role: "user", content: prompt }],
    system:
      "You are a WhatsApp sales copywriter for small businesses. Always respond with valid JSON only. No markdown, no code fences, no explanation. Output pure JSON.",
  };

  const res = await fetch(ANTHROPIC_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`LLM request failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  const content = data.content?.[0]?.text ?? "";
  return content;
}

async function fixJson(badJson: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");

  const body = {
    model: MODEL,
    max_tokens: 1500,
    messages: [
      {
        role: "user",
        content: `The following text should be valid JSON but is not. Fix it and return only the corrected JSON with no other text:\n\n${badJson}`,
      },
    ],
    system: "Return only valid JSON. No markdown, no explanation.",
  };

  const res = await fetch(ANTHROPIC_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`Fix JSON request failed (${res.status})`);

  const data = await res.json();
  return data.content?.[0]?.text ?? "";
}

export async function generateJSON<T>(prompt: string): Promise<T> {
  let raw = await callLLM(prompt);

  // Strip accidental markdown fences
  raw = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

  let parsed: T;
  try {
    parsed = JSON.parse(raw) as T;
  } catch {
    // One retry with fix instruction
    const fixed = await fixJson(raw);
    const cleaned = fixed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    parsed = JSON.parse(cleaned) as T;
  }

  return parsed;
}
