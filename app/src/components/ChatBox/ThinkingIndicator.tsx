import React from "react";

export default function ThinkingIndicator() {
  return (
    <div className="flex items-center space-x-1 p-3 rounded-lg max-w-[70%] mr-auto">
      <span className="text-sm text-gray-400 ml-2 italic">I am thinking</span>

      <div className="flex space-x-1 self-end mb-1">
        <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}
