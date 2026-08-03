import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const OLLAMA_URL = process.env.OLLAMA_URL;
const MODEL = process.env.MODEL;

export async function chatWithOllama(prompt) {
  const response = await axios.post(`${OLLAMA_URL}/api/generate`, {
    model: MODEL,
    prompt,
    stream: false,
  });

  return response.data.response;
}