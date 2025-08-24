import { atom } from "jotai";
import { sendMessage } from "../../api/chat";
import { messagesAtom, errorAtom } from "./states";
import { updateSessionContextAtom } from "./sessions";
import type { Message } from "../../types/message";
import { Role } from "../../types/message";

export const addUserMessageAtom = atom(null, (get, set, text: string) => {
  const userMsg: Message = {
    id: crypto.randomUUID(),
    role: Role.User,
    content: text,
    timestamp: Date.now(),
  };

  const currentMessages = get(messagesAtom);
  set(messagesAtom, [...currentMessages, userMsg]);

  set(updateSessionContextAtom);
});

export const addAssistantResponseAtom = atom(
  null,
  async (get, set, text: string) => {
    const pendingMsg: Message = {
      id: crypto.randomUUID(),
      role: Role.Assistant,
      content: "",
      timestamp: Date.now(),
      pending: true,
    };

    const currentMessages = get(messagesAtom);
    set(messagesAtom, [...currentMessages, pendingMsg]);

    try {
      const res = (await sendMessage(text)) as { reply: string };

      const updatedMessages = get(messagesAtom);
      const lastIndex = updatedMessages.length - 1;
      if (lastIndex >= 0) {
        const newMessages = [...updatedMessages];
        newMessages[lastIndex] = {
          ...newMessages[lastIndex],
          content: res.reply,
          pending: false,
        };
        set(messagesAtom, newMessages);
      }

      set(updateSessionContextAtom);

      set(errorAtom, null);
    } catch (error) {
      const updatedMessages = get(messagesAtom);
      const lastIndex = updatedMessages.length - 1;
      if (lastIndex >= 0) {
        const newMessages = [...updatedMessages];
        newMessages[lastIndex] = {
          ...newMessages[lastIndex],
          content: "I am not able to answer that question. Please try again.",
          pending: false,
        };
        set(messagesAtom, newMessages);
      }

      set(
        errorAtom,
        error instanceof Error ? error.message : "Unknown error occurred"
      );
    }
  }
);

export const sendUserMessageAtom = atom(
  null,
  async (get, set, text: string) => {
    set(addUserMessageAtom, text);
    set(addAssistantResponseAtom, text);
  }
);
