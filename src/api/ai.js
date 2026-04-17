export async function callClaude(system, userMsg) {
  const res = await fetch('/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system, userMsg }),
  })
  const data = await res.json()
  if (data.error) throw new Error(data.error.message)
  return data.content.map((b) => b.text || '').join('')
}

export async function callGemini(prompt) {
  const res = await fetch('/api/gemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  })
  const data = await res.json()
  if (data.error) throw new Error(data.error.message)
  return data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || ''
}

export async function callAI(engine, system, userMsg) {
  if (engine === 'gemini') return callGemini(`${system}\n\n${userMsg}`)
  return callClaude(system, userMsg)
}
