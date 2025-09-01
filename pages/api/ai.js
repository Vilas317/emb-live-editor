export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end()
    const { text } = req.body
  
    // Demo logic — replace with OpenAI call
    const suggestion =
      text.length > 120 ? text.slice(0, 117) + '...' : text + ' (edited)'
  
    res.status(200).json({ suggestion })
  }
  