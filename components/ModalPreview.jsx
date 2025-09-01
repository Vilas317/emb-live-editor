export default function ModalPreview({ open, onClose, original, suggestion, onConfirm }) {
    if (!open) return null
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-white max-w-3xl w-full p-6 rounded-md">
          <h3 className="text-lg font-semibold">AI Suggestion Preview</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium">Original</h4>
              <div className="p-3 border rounded min-h-[6rem]">{original}</div>
            </div>
            <div>
              <h4 className="font-medium">Suggestion</h4>
              <div className="p-3 border rounded min-h-[6rem]">{suggestion}</div>
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button onClick={onClose} className="px-3 py-2 border rounded">Cancel</button>
            <button onClick={onConfirm} className="px-3 py-2 bg-indigo-600 text-white rounded">
              Confirm
            </button>
          </div>
        </div>
      </div>
    )
  }
  