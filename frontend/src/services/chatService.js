import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const sendMessage = async (prompt) => {
  const response = await API.post("/chat", {
    prompt,
  });

  return response.data.response;
};