const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

router.post("/", async (req, res) => {
  try {
    const { messages } = req.body;

    const prompt = `
Analyze this conversation:
${messages.join("\n")}

Return ONLY valid JSON. No explanation.

{
  "summary": "short summary",
  "sentiment": "positive | negative | neutral",
  "suggested_replies": ["reply1", "reply2", "reply3"]
}
`;

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "user", content: prompt }
      ],
      temperature: 0.7
    });

    const text = response.choices[0].message.content;

    // Extract JSON safely
    const match = text.match(/\{[\s\S]*\}/);

    let parsed;

    try {
      parsed = JSON.parse(match[0]);
    } catch {
      parsed = { error: "Parsing failed", raw: text };
    }

    res.json(parsed);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;