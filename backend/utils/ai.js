const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateFlashcards(text) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Generate 5 flashcards in JSON format [{question, answer}]." },
      { role: "user", content: `Create 5 flashcards from this text:\n${text}` }
    ],
    max_tokens: 400,
  });

  const output = response.choices[0].message.content;

  try {
    return JSON.parse(output);
  } catch {
    return output.split("\n").filter(line => line.trim() !== "");
  }
}

module.exports = { generateFlashcards };
