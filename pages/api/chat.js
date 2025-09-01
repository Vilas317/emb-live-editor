export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end()
    const { message } = req.body
  
    let suggestion = null
    if (message.toLowerCase().includes('fix grammar')) {
      suggestion = 'This is a corrected version of your sentence.'
    }
    const text = `Echo: ${message}`
    res.status(200).json({ text, suggestion })
  }
  