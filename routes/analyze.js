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
You are an AI chat analyzer.

Analyze this conversation:
${messages.join("\n")}

Return JSON:
{
  "summary": "",
  "sentiment": "",
  "suggested_replies": ["", "", ""]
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

    res.json({ result: text });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;