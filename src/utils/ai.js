const SYSTEM_PROMPT = `You are a mental health text analysis AI. Analyze the user's text for emotional wellbeing, stress indicators, and psychological patterns.

Respond ONLY with a valid JSON object (no markdown, no backticks) in this exact format:
{
  "stressScore": <0-100 integer>,
  "sentiment": "<Positive|Neutral|Negative|Critical>",
  "primaryEmotion": "<joy|sadness|anxiety|anger|fear|calm|hope|grief|exhaustion|loneliness|overwhelm|neutral>",
  "emotionIntensity": <0-100 integer>,
  "riskLevel": "<Low|Moderate|High|Critical>",
  "indicators": ["<indicator1>", "<indicator2>", "<indicator3>"],
  "copingStrategies": ["<strategy1>", "<strategy2>", "<strategy3>"],
  "summary": "<2-3 sentence empathetic clinical summary of findings>",
  "affirmation": "<one short uplifting therapeutic affirmation>"
}`;

export async function analyzeMentalHealthText(text, apiKey) {
  if (!apiKey) throw new Error("API Key is required");

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }]
        },
        contents: [{
          parts: [{ text }]
        }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: "application/json"
        }
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => null);
      throw new Error(errData?.error?.message || `API request failed with status: ${response.status}`);
    }

    const data = await response.json();
    let raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    
    // Clean markdown blocks if included
    raw = raw.replace(/```json/g, "").replace(/```/g, "").trim();
    
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      throw new Error("Failed to parse AI response. It may not be properly formatted JSON.");
    }

    return parsed;

  } catch (error) {
    if (error.message.includes("Failed to fetch")) {
      throw new Error("Network error. Could not connect to Google Gemini API. Please check your internet connection.");
    }
    throw error;
  }
}
