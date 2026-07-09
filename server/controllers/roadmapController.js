const roadmapPrompt = require("../../prompts/roadmapPrompt");
const {
  generateRoadmap,
} = require("../services/geminiService");

function parseRoadmapText(rawText) {
  if (!rawText || typeof rawText !== "string") return rawText;

  let trimmed = rawText.trim();

  // Strip markdown code fences if present.
  if (trimmed.startsWith("```") && trimmed.endsWith("```")) {
    trimmed = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  }

  // Attempt direct JSON parse.
  try {
    return JSON.parse(trimmed);
  } catch (err) {
    // Try to extract the first JSON object from the text.
    const match = trimmed.match(/({[\s\S]*})/);
    if (match) {
      try {
        return JSON.parse(match[1]);
      } catch (parseErr) {
        console.warn("Failed to parse embedded JSON:", parseErr.message);
      }
    }
  }

  return rawText;
}

const generate = async (req, res) => {
  try {
    const { topic, level, goal, hours, customPrompt } = req.body;

    const prompt = roadmapPrompt(topic, level, goal, hours, customPrompt);
    const result = await generateRoadmap(prompt);
    const parsed = parseRoadmapText(result);

    res.json({
      success: true,
      roadmap: parsed,
      rawRoadmap: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate roadmap",
    });
  }
};

module.exports = {
  generate,
};
