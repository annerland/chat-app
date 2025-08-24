import React from "react";
import { Role, type Message as MessageType } from "../../types/message";

interface Props {
  message: MessageType;
  pending?: boolean;
}

export default function Message({ message, pending }: Props) {
  const isUser = message.role === Role.User;
  
  if (pending) return null;

  return (
    <div className={`w-fit max-w-[70%] mb-4 ${isUser ? "ml-auto" : "mr-auto"}`}>
      <div
        className={`px-4 py-2 rounded-3xl ${
          isUser 
            ? "bg-gradient-to-r from-purple-500 shadow-sm border to-purple-600 text-white" 
            : "text-gray-700"
        }`}
      >
        <div className="text-sm leading-relaxed">{message.content}</div>
      </div>
    </div>
  );
}
