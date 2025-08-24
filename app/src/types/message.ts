export enum Role {
  User = "user",
  Assistant = "assistant",
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
  pending?: boolean;
}

export interface ChatSession {
  id: string;
  name: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
  messageCount: number;
}

export interface ChatState {
  messages: Message[];
  currentSessionId: string | null;
}
