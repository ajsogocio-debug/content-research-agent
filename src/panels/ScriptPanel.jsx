import { useState, useEffect, useRef } from 'react'
import EngineToggle from '../components/EngineToggle'
import OutputCard, { LoadingCard } from '../components/OutputCard'
import { callAI } from '../api/ai'

export default function ScriptPanel({ active, injectedContext, onNext }) {
  const [topic, setTopic] = useState('')
  const [format, setFormat] = useState('60-second short-form video')
  const [tone, setTone] = useState('casual and relatable')
  const [cta, setCta] = useState('')
  const [ctx, setCtx] = useState('')
  const [engine, setEngine] = useState('claude')
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState('')
  const prevInjected = useRef('')

  useEffect(() => {
    if (injectedContext && injectedContext !== prevInjected.current) {
      setCtx(injectedContext)
      prevInjected.current = injectedContext
    }
  }, [injectedContext])

  const run = async () => {
    if (!topic.trim()) { alert('Enter a script topic.'); return }
    setStatus('loading')

    const sys = `You are a professional social media scriptwriter. Write authentic, platform-native scripts that feel human. Use plain SECTION LABELS: (no ## markdown).`
    const msg = `Write a complete ${format} script.
Topic: ${topic}
Tone: ${tone}
CTA: ${cta || 'follow for more'}
${ctx ? `Context:\n${ctx}` : ''}

Format:
[HOOK] — first 2–3 seconds, stop-scroll line
[SETUP] — brief context or relatable moment
[MAIN CONTENT] — core value points (numbered if multiple)
[PATTERN INTERRUPT] — keep them watching line
[CTA] — direct, natural call to action

Also include:
ON-SCREEN TEXT: (text overlays for each section)
CAPTION: (ready-to-post with emojis and hashtags)
CREATOR NOTES: (delivery tips, pacing, B-roll ideas)`

    try {
      const text = await callAI(engine, sys, msg)
      setResult(text)
      setStatus('done')
    } catch (e) {
      setResult(e.message)
      setStatus('error')
    }
  }

  return (
    <div className={`panel${active ? ' on' : ''}`}>
      <div className="row2">
        <div className="field">
          <label>Topic / hook idea</label>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. 3 skincare mistakes that age you faster..." />
        </div>
        <div className="field">
          <label>Format</label>
          <select value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="60-second short-form video">60-sec short-form video</option>
            <option value="30-second short-form video">30-sec short-form video</option>
            <option value="5–8 minute YouTube video">5–8 min YouTube video</option>
            <option value="5-slide carousel">5-slide carousel</option>
            <option value="10-slide carousel">10-slide carousel</option>
            <option value="7-tweet thread">7-tweet thread</option>
          </select>
        </div>
      </div>
      <div className="row2">
        <div className="field">
          <label>Brand voice</label>
          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option value="casual and relatable">Casual &amp; relatable</option>
            <option value="educational and authoritative">Educational &amp; authoritative</option>
            <option value="motivational and energetic">Motivational &amp; energetic</option>
            <option value="witty and entertaining">Witty &amp; entertaining</option>
            <option value="professional and polished">Professional &amp; polished</option>
            <option value="conversational storytelling">Conversational storytelling</option>
          </select>
        </div>
        <div className="field">
          <label>Call to action</label>
          <input value={cta} onChange={(e) => setCta(e.target.value)} placeholder="e.g. follow for more, link in bio..." />
        </div>
      </div>
      <div className="field">
        <label>Extra context</label>
        <textarea value={ctx} onChange={(e) => setCtx(e.target.value)} placeholder="Paste breakdown output, brand notes, key points, product details..." />
      </div>
      <div className="run-row">
        <button className="btn solid" disabled={status === 'loading'} onClick={run}>
          {status === 'loading' ? <><span className="spin" /> Writing…</> : 'Generate script'}
        </button>
        <EngineToggle engine={engine} setEngine={setEngine} />
      </div>

      {status === 'loading' && (
        <div className="output-area">
          <LoadingCard message={`Writing script via ${engine}…`} />
        </div>
      )}
      {(status === 'done' || status === 'error') && (
        <div className="output-area">
          <OutputCard
            title={status === 'error' ? 'Error' : `Script — ${topic}`}
            text={result}
            actions={
              status === 'done'
                ? [<button key="next" className="btn btn-sm" onClick={onNext}>→ Report</button>]
                : []
            }
          />
        </div>
      )}
      {status === 'done' && (
        <div className="nav-next">
          <button className="btn" onClick={onNext}>Next: Visual Report →</button>
        </div>
      )}
    </div>
  )
}
