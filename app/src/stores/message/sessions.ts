import { atom } from "jotai";
import { messagesAtom, currentSessionIdAtom, sessionsAtom } from "./states";
import type { ChatSession } from "../../types/message";

export const createSessionAtom = atom(null, (get, set, name: string) => {
  const sessionId = crypto.randomUUID();
  const newSession: ChatSession = {
    id: sessionId,
    name,
    messages: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messageCount: 0,
  };

  const sessions = get(sessionsAtom);
  set(sessionsAtom, [...sessions, newSession]);
  set(currentSessionIdAtom, sessionId);
  set(messagesAtom, []);
});

export const loadSessionAtom = atom(null, (get, set, sessionId: string) => {
  const sessions = get(sessionsAtom);
  const session = sessions.find((s) => s.id === sessionId);
  if (session) {
    set(messagesAtom, session.messages);
    set(currentSessionIdAtom, sessionId);
  }
});

export const deleteSessionAtom = atom(null, (get, set, sessionId: string) => {
  const sessions = get(sessionsAtom);
  const filteredSessions = sessions.filter((s) => s.id !== sessionId);
  set(sessionsAtom, filteredSessions);

  if (get(currentSessionIdAtom) === sessionId) {
    set(currentSessionIdAtom, null);
    set(messagesAtom, []);
  }
});

export const saveAndResetAtom = atom(null, (get, set) => {
  const currentMessages = get(messagesAtom);
  const currentSessionId = get(currentSessionIdAtom);

  if (currentMessages.length > 0 && !currentSessionId) {
    const firstMessage = currentMessages[0];
    const sessionName =
      firstMessage.content.length > 30
        ? firstMessage.content.substring(0, 30) + "..."
        : firstMessage.content;

    const sessionId = crypto.randomUUID();
    const newSession: ChatSession = {
      id: sessionId,
      name: sessionName,
      messages: currentMessages,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messageCount: currentMessages.length,
    };

    const sessions = get(sessionsAtom);
    set(sessionsAtom, [...sessions, newSession]);
  }

  set(messagesAtom, []);
  set(currentSessionIdAtom, null);
});

export const updateSessionContextAtom = atom(null, (get, set) => {
  const currentSessionId = get(currentSessionIdAtom);
  const currentMessages = get(messagesAtom);

  if (currentSessionId && currentMessages.length > 0) {
    const sessions = get(sessionsAtom);
    const sessionIndex = sessions.findIndex((s) => s.id === currentSessionId);

    if (sessionIndex !== -1) {
      const updatedSessions = [...sessions];
      updatedSessions[sessionIndex] = {
        ...updatedSessions[sessionIndex],
        messages: currentMessages,
        updatedAt: Date.now(),
        messageCount: currentMessages.length,
      };
      set(sessionsAtom, updatedSessions);
    }
  }
});
