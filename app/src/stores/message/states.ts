import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import type { Message, ChatSession } from "../../types/message";

export const messagesAtom = atomWithStorage<Message[]>("chat-messages", []);
export const errorAtom = atom<string | null>(null);
export const currentSessionIdAtom = atomWithStorage<string | null>(
  "chat-current-session-id",
  null
);
export const sessionsAtom = atomWithStorage<ChatSession[]>("chat-sessions", []);

export const currentSessionAtom = atom((get) => {
  const currentSessionId = get(currentSessionIdAtom);
  const sessions = get(sessionsAtom);
  return sessions.find((s) => s.id === currentSessionId) || null;
});
