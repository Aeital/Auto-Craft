const express = require("express");
const cors = require("cors");
require("dotenv").config();
const GroqSDK = require("groq-sdk");

const app = express();
const client = new GroqSDK.Groq({
  apiKey: process.env.GROQ_API_KEY,
});



app.use(cors({ origin: /^http:\/\/localhost:\d+$/ }));
app.use(express.json());

function buildSystemPrompt(tone, outputFormat) {
  const toneMap = {
    formal:       "You are a professional writer. Use formal, polished language.",
    casual:       "You are a friendly writer. Use casual, conversational language.",
    persuasive:   "You are a persuasive writer. Use compelling, motivating language.",
    creative:     "You are a creative writer. Use imaginative, expressive language.",
    neutral:      "You are a balanced writer. Use neutral, objective language.",
    friendly:     "You are a warm writer. Use friendly, approachable language.",
    professional: "You are a business writer. Use professional, polished language.",
  };
  const formatMap = {
    paragraph: "Return the output as flowing paragraphs.",
    bullets:   "Return the output as bullet points.",
    numbered:  "Return the output as a numbered list.",
    short:     "Return a very short, concise version in 2-3 sentences max.",
    detailed:  "Return a detailed, in-depth version with examples and elaboration.",
  };
  return `${toneMap[tone] || toneMap.formal} ${formatMap[outputFormat] || formatMap.paragraph} Be concise and clear.`;
}

app.post("/api/summarize", async (req, res) => {
  const { text, tone = "formal", outputFormat = "paragraph" } = req.body;
  if (!text) return res.status(400).json({ error: "Text is required" });
  try {
    const response = await client.chat.completions.create({
      model: "llama3-70b-8192",
      messages: [
        { role: "system", content: buildSystemPrompt(tone, outputFormat) },
        { role: "user",   content: `Summarize the following text:\n\n${text}` },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });
    res.json({ result: response.choices[0].message.content });
  } catch (err) {
    console.error("Summarize error:", err.message);
    res.status(500).json({ error: "Summarization failed", details: err.message });
  }
});

app.post("/api/create-content", async (req, res) => {
  const { prompt, tone = "formal", outputFormat = "paragraph" } = req.body;
  if (!prompt) return res.status(400).json({ error: "Prompt is required" });
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: buildSystemPrompt(tone, outputFormat) },
        { role: "user",   content: `Create content based on: ${prompt}` },
      ],
      max_tokens: 800,
      temperature: 0.8,
    });
    res.json({ result: response.choices[0].message.content });
  } catch (err) {
    console.error("Content FULL error:", err);
    res.status(500).json({ error: "Content creation failed", details: err.message });
  }
});

app.post("/api/generate-caption", async (req, res) => {
  const { topic, platform = "instagram", tone = "casual" } = req.body;
  if (!topic) return res.status(400).json({ error: "Topic is required" });
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: `You generate ${platform} captions. ${buildSystemPrompt(tone, "paragraph")}` },
        { role: "user",   content: `Write a ${platform} caption about: ${topic}. Include relevant hashtags.` },
      ],
      max_tokens: 200,
      temperature: 0.9,
    });
    res.json({ result: response.choices[0].message.content });
  } catch (err) {
    console.error("Caption error:", err.message);
    res.status(500).json({ error: "Caption generation failed", details: err.message });
  }
});

app.get("/", (req, res) => res.send("Backend running"));

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server started on port ${process.env.PORT || 5000}`);
});