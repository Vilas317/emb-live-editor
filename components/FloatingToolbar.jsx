export default function FloatingToolbar({ selectionText, onEditWithAI }) {
    return (
      <div className="absolute bottom-6 left-6 z-20">
        <div className="bg-gray-800 text-white px-3 py-2 rounded-md shadow flex gap-2 items-center">
          <span className="text-sm">Selected:</span>
          <div className="max-w-xs truncate text-sm italic">{selectionText}</div>
          <button
            onClick={onEditWithAI}
            className="ml-2 bg-indigo-500 px-2 py-1 rounded text-sm"
          >
            Edit with AI
          </button>
        </div>
      </div>
    )
  }
  