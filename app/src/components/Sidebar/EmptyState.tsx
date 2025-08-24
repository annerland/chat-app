import React from "react";

export const EmptyState = () => {
	return (
		<div className="text-center text-gray-500 py-8">
			<div className="text-4xl mb-2">💬</div>
			<p className="text-sm">No conversations yet</p>
			<p className="text-xs text-gray-400 mt-1">Start chatting to see your history</p>
		</div>
	)
}
