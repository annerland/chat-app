import { sendPost } from "../base";

export const sendMessage = async (message: string) => {
  return sendPost("/chat", {
    messages: [{ role: "user", content: message }],
    stream: false,
  });
};
