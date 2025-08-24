import React, { useEffect, useRef } from "react";
import { useAtomValue } from "jotai";
import MessageComp from "./Message";
import ThinkingIndicator from "./ThinkingIndicator";
import { messagesAtom } from "../../stores/message";
import { scrollToBottom } from "../../helpers/common";
import { EmptyState } from "./EmptyState";

export const ChatBox = () => {
  const messages = useAtomValue(messagesAtom);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom(messagesEndRef);
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gradient-to-b from-gray-50 to-white">
      {!messages.length && <EmptyState />}

      {messages.map((msg) => (
        <MessageComp
          key={msg.id}
          message={msg}
          pending={msg.pending}
        />
      ))}
      
      {messages.length > 0 && messages[messages.length - 1]?.pending && (
        <ThinkingIndicator />
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
}
