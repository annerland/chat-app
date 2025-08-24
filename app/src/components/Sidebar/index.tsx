import React from "react";
import { useAtom, useSetAtom } from "jotai";
import { 
  sessionsAtom, 
  resetMessagesAtom,
} from "../../stores/message";
import { NewChat } from "./NewChat";
import { EmptyState } from "./EmptyState";
import { SessionCard } from "./SessionCard";

export const Sidebar = () => {
  const [sessions] = useAtom(sessionsAtom);
  const resetMessages = useSetAtom(resetMessagesAtom);

  const handleNewChat = () => {
    resetMessages();
  };

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-full flex flex-col">
      <NewChat onClick={handleNewChat} />

      <div className="flex-1 overflow-y-auto p-2">
        {!sessions.length ? <EmptyState /> : (
          <div className="space-y-1">
            {sessions.map((session) => <SessionCard key={session.id} session={session} />)}
          </div>
        )}
      </div>
    </div>
  );
}
