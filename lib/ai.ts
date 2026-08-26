/**
 * Unified AI Helper for VibeCode
 * Supports Google Gemini API (v1beta) with local Ollama fallback.
 */

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

const OLLAMA_ENDPOINT = "http://localhost:11434/api/generate";
const OLLAMA_MODEL = "codellama:latest";

/**
 * Clean up markdown blocks from response if needed.
 */
function cleanSuggestion(text: string): string {
  if (!text) return "";
  let cleaned = text;
  if (cleaned.includes("```")) {
    const codeMatch = cleaned.match(/```[\w]*\n?([\s\S]*?)```/);
    cleaned = codeMatch ? codeMatch[1].trim() : cleaned;
  }
  return cleaned.trim();
}

/**
 * Calls Google Gemini API
 */
async function callGemini(
  contents: { role?: string; parts: { text: string }[] }[],
  systemInstruction?: string,
  temperature = 0.7,
  maxTokens = 1000
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "dummy" || apiKey.trim() === "") {
    return null;
  }

  try {
    const modelName = "gemini-2.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

    const body = {
      contents,
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
      },
      ...(systemInstruction
        ? {
            systemInstruction: {
              parts: [
                {
                  text: systemInstruction,
                },
              ],
            },
          }
        : {}),
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn(`Gemini API error: ${response.status} ${response.statusText}`, errText);
      return null;
    }

    const data = await response.json();
    const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return candidateText || null;
  } catch (error) {
    console.error("Failed to query Gemini API:", error);
    return null;
  }
}

/**
 * Calls Local Ollama API
 */
async function callOllama(
  prompt: string,
  temperature = 0.7,
  maxTokens = 1000
): Promise<string> {
  try {
    const response = await fetch(OLLAMA_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        prompt,
        stream: false,
        options: {
          temperature,
          max_tokens: maxTokens,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama service error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.response || "";
  } catch (error) {
    console.error("Failed to query Ollama API:", error);
    throw error;
  }
}

/**
 * Unified text generation (typically for code completion)
 */
export async function generateText(
  prompt: string,
  options: { temperature?: number; maxTokens?: number; systemPrompt?: string } = {}
): Promise<string> {
  const { temperature = 0.7, maxTokens = 300, systemPrompt } = options;

  // 1. Try Gemini
  const contents = [
    {
      parts: [{ text: prompt }],
    },
  ];

  const geminiResponse = await callGemini(contents, systemPrompt, temperature, maxTokens);
  if (geminiResponse !== null) {
    return cleanSuggestion(geminiResponse);
  }

  // 2. Fallback to Ollama
  console.log("Gemini API key not found or call failed; falling back to local Ollama");
  const fullPrompt = systemPrompt ? `System: ${systemPrompt}\n\n${prompt}` : prompt;
  const ollamaResponse = await callOllama(fullPrompt, temperature, maxTokens);
  return cleanSuggestion(ollamaResponse);
}

/**
 * Unified chat completion
 */
export async function generateChatResponse(
  messages: ChatMessage[],
  systemPrompt?: string,
  options: { temperature?: number; maxTokens?: number } = {}
): Promise<string> {
  const { temperature = 0.7, maxTokens = 1000 } = options;

  // Map messages to Gemini format (roles: "user" | "model")
  const geminiContents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

  // 1. Try Gemini
  const geminiResponse = await callGemini(geminiContents, systemPrompt, temperature, maxTokens);
  if (geminiResponse !== null) {
    return geminiResponse;
  }

  // 2. Fallback to Ollama
  console.log("Gemini API key not found or call failed; falling back to local Ollama");
  const ollamaPrompt = [
    systemPrompt ? `system: ${systemPrompt}` : "",
    ...messages.map((msg) => `${msg.role}: ${msg.content}`),
  ]
    .filter(Boolean)
    .join("\n\n") + "\n\nassistant:";

  return await callOllama(ollamaPrompt, temperature, maxTokens);
}
