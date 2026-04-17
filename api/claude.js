export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } })
  }

  const key = process.env.ANTHROPIC_API_KEY
  if (!key) {
    return res.status(500).json({
      error: { message: 'ANTHROPIC_API_KEY is not set. Add it in your Vercel project environment variables.' },
    })
  }

  const { system, userMsg } = req.body
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-opus-4-5',
      max_tokens: 1200,
      system,
      messages: [{ role: 'user', content: userMsg }],
    }),
  })

  const data = await response.json()
  res.status(response.status).json(data)
}
