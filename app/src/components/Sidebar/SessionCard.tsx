import React from "react";
import { ChatSession } from "../../types/message";
import { formatDate } from "../../helpers/common";
import { useAtom, useAtomValue } from "jotai";
import { currentSessionAtom, deleteSessionAtom, loadSessionAtom } from "../../stores/message";

interface Props {
	session: ChatSession;
}

export const SessionCard = ({ session }: Props) => {
  const currentSession = useAtomValue(currentSessionAtom);
  const loadSession = useAtom(loadSessionAtom)[1];
  const deleteSession = useAtom(deleteSessionAtom)[1];

	const handleLoadSession = (sessionId: string) => {
    loadSession(sessionId);
  };

	const handleDeleteSession = (sessionId: string) => {
    if (confirm("Are you sure you want to delete this session?")) {
      deleteSession(sessionId);
    }
  };

	return (
		<div
			key={session.id}
			className={`group relative p-3 rounded-lg cursor-pointer transition-colors duration-200 ${
				currentSession?.id === session.id 
					? "bg-purple-100 text-purple-800" 
					: "hover:bg-gray-100 text-gray-700"
			}`}
			onClick={() => handleLoadSession(session.id)}
		>
			<div className="flex items-center justify-between">
				<div className="flex-1 min-w-0">
					<div className="font-medium truncate text-sm">
						{session.name}
					</div>
					<div className="text-xs text-gray-500 mt-1">
						{formatDate(session.updatedAt)}
					</div>
				</div>
				
				{currentSession?.id !== session.id && (
					<button
						onClick={(e) => {
							e.stopPropagation();
							handleDeleteSession(session.id);
						}}
						className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 p-1 transition-all duration-200"
						title="Delete session"
					>
						<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
						</svg>
					</button>
				)}
			</div>
		</div>
	)
}	