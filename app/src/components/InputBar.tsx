import React, { useState } from "react";
import { useSetAtom } from "jotai";
import { sendUserMessageAtom } from "../stores/message";

export default function InputBar() {
  const sendUserMessage = useSetAtom(sendUserMessageAtom);
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendUserMessage(input);
    setInput("");
  };

  return (
    <div className="bg-white border-t border-gray-200 p-4 shadow-lg">
      <form className="flex gap-3" onSubmit={handleSubmit}>
        <input
          className="flex-1 border rounded-lg p-3 text-gray-800 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
        />
        <button
          className="bg-purple-500 text-white px-8 py-2 rounded-lg cursor-pointer hover:bg-purple-600 transition-colors duration-200 font-medium flex items-center gap-2"
          type="submit"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          Send
        </button>
      </form>
    </div>
  );
}
