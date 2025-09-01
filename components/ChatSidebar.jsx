import { useState } from 'react'

export default function ChatSidebar({ editor, onApplySuggestion }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')

  async function send() {
    if (!input.trim()) return
    const userMsg = { id: Date.now(), role: 'user', text: input }
    setMessages((m) => [...m, userMsg])
    setInput('')

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      })
      const data = await res.json()
      const aiMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        text: data.text,
        suggestion: data.suggestion
      }
      setMessages((m) => [...m, aiMsg])
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 h-[60vh] flex flex-col">
      <div className="flex-1 overflow-auto space-y-3">
        {messages.map((m) => (
          <div key={m.id} className={m.role === 'user' ? 'text-right' : 'text-left'}>
            <div className={`inline-block px-3 py-2 rounded ${
              m.role === 'user' ? 'bg-indigo-100' : 'bg-gray-100'
            }`}>
              {m.text}
            </div>
            {m.suggestion && (
              <div className="mt-1">
                <button
                  onClick={() => onApplySuggestion(m.suggestion)}
                  className="text-sm underline"
                >
                  Apply suggestion into editor
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the assistant..."
          className="flex-1 px-3 py-2 border rounded"
        />
        <button onClick={send} className="px-3 py-2 bg-indigo-600 text-white rounded">
          Send
        </button>
      </div>
    </div>
  )
}
