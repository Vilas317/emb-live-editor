import { useState, useEffect } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import ChatSidebar from './ChatSidebar'
import FloatingToolbar from './FloatingToolbar'
import ModalPreview from './ModalPreview'

export default function EditorShell() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: `<h2>Demo Document</h2><p>Select some text to see the floating toolbar.</p>`,
    immediatelyRender: false,   // 👈 Add this line
  })
  

  const [selectionText, setSelectionText] = useState('')
  const [selectionRange, setSelectionRange] = useState(null)
  const [aiSuggestion, setAiSuggestion] = useState(null)
  const [previewOpen, setPreviewOpen] = useState(false)

  useEffect(() => {
    if (!editor) return

    const handler = () => {
      const sel = editor.state.selection
      if (!sel?.empty) {
        const text = editor.state.doc.textBetween(sel.from, sel.to, '\n')
        setSelectionText(text)
        setSelectionRange({ from: sel.from, to: sel.to })
      } else {
        setSelectionText('')
        setSelectionRange(null)
      }
    }

    editor.on('selectionUpdate', handler)
    editor.on('transaction', handler)
    return () => {
      editor.off('selectionUpdate', handler)
      editor.off('transaction', handler)
    }
  }, [editor])

  async function handleEditWithAI(text) {
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      const data = await res.json()
      setAiSuggestion(data.suggestion)
      setPreviewOpen(true)
    } catch (err) {
      console.error('AI error', err)
    }
  }

  function confirmReplace() {
    if (!editor || !selectionRange || !aiSuggestion) return
    editor.chain().focus().deleteRange(selectionRange).insertContent(aiSuggestion).run()
    setAiSuggestion(null)
    setPreviewOpen(false)
  }

  return (
    <div className="relative flex gap-6">
      <div className="flex-1 bg-white rounded-lg shadow p-4 min-h-[60vh]">
        <EditorContent editor={editor} />
        {selectionRange && (
          <FloatingToolbar
            selectionText={selectionText}
            onEditWithAI={() => handleEditWithAI(selectionText)}
          />
        )}
      </div>

      <div className="w-80">
        <ChatSidebar
          editor={editor}
          onApplySuggestion={(sugg) => {
            if (!editor) return
            editor.chain().focus().insertContent(sugg).run()
          }}
        />
      </div>

      <ModalPreview
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        original={selectionText}
        suggestion={aiSuggestion}
        onConfirm={confirmReplace}
      />
    </div>
  )
}
