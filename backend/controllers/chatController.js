import { chatWithOllama } from "../services/ollamaService.js";

export async function chat(req, res) {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const reply = await chatWithOllama(prompt);

    res.json({
      success: true,
      response: reply,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}