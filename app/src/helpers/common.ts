import React from "react";

export const formatDate = (timestamp: number) => {
  return new Date(timestamp).toLocaleDateString();
};

export const scrollToBottom = (
  messagesEndRef: React.RefObject<HTMLDivElement | null>
) => {
  messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
};
