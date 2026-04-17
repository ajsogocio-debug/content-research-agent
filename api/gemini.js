export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } })
  }

  const key = process.env.GEMINI_API_KEY
  if (!key) {
    return res.status(500).json({
      error: { message: 'GEMINI_API_KEY is not set. Add it in your Vercel project environment variables.' },
    })
  }

  const { prompt } = req.body
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: 1200 },
    }),
  })

  const data = await response.json()
  res.status(response.status).json(data)
}
