import React from "react";

interface Props {
	onClick: () => void;
}

export const NewChat = ({ onClick }: Props) => {
	return (
		<div className="p-4 border-b border-gray-200">
			<button
				onClick={onClick}
				className="w-full cursor-pointer bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center gap-2 justify-center"
			>
				<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
				</svg>
				New Chat
			</button>
		</div>
	)
}
