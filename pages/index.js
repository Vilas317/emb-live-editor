import dynamic from 'next/dynamic'

// Editor ko SSR ke bina load karna (fix for Tiptap hydration error)
const EditorShell = dynamic(() => import('../components/EditorShell'), {
  ssr: false,
})

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-800">
            EMB — Live Collaborative Editor (Demo)
          </h1>

          {/* Tailwind Test Button → red hona chahiye agar Tailwind chal raha hai */}
          <button className="bg-red-500 text-white px-4 py-2 rounded">
            Tailwind Test
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <EditorShell />
      </main>
    </div>
  )
}
