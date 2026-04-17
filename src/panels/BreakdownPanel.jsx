import { useState, useEffect } from 'react'
import EngineToggle from '../components/EngineToggle'
import OutputCard, { LoadingCard } from '../components/OutputCard'
import { callAI } from '../api/ai'

export default function BreakdownPanel({ active, sharedNiche, onGoToScript }) {
  const [content, setContent] = useState('')
  const [type, setType] = useState('short-form video (Reel/TikTok)')
  const [niche, setNiche] = useState('')
  const [engine, setEngine] = useState('claude')
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState('')

  useEffect(() => {
    if (sharedNiche && !niche) setNiche(sharedNiche)
  }, [sharedNiche])

  const run = async () => {
    if (!content.trim()) { alert('Paste some content to analyze.'); return }
    setStatus('loading')

    const sys = `You are an expert content strategist who reverse-engineers viral social media content to extract reusable frameworks. Be analytical. Use plain SECTION LABELS: (no ## markdown headers).`
    const msg = `Analyze this ${type} content for niche: ${niche || 'general'}

CONTENT:
${content}

Provide:
HOOK ANALYSIS: (psychological trigger, emotional driver, why it stops the scroll)
CONTENT STRUCTURE: (exact flow — hook, setup, body, CTA breakdown)
KEY MESSAGE: (the core insight or value delivered)
WHY IT WORKS: (engagement drivers — emotion, curiosity, social proof, etc.)
ADAPTATION FRAMEWORK: (the underlying template, stripped of the original brand)
3 HOOK VARIANTS: (rewritten hooks with the same energy, completely original phrasing)
CAPTION TEMPLATE: (a post caption template based on this structure)`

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
      <div className="field">
        <label>Paste content to analyze</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste a viral caption, hook, tweet, TikTok script, YouTube title, or reel description..."
        />
      </div>
      <div className="row2">
        <div className="field">
          <label>Content type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="short-form video (Reel/TikTok)">Short-form video (Reel/TikTok)</option>
            <option value="carousel post">Carousel post</option>
            <option value="long-form YouTube video">Long-form YouTube video</option>
            <option value="static image post">Static image post</option>
            <option value="thread or listicle">Thread / listicle</option>
            <option value="podcast clip">Podcast clip</option>
          </select>
        </div>
        <div className="field">
          <label>Niche context</label>
          <input value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="Auto-filled from step 1..." />
        </div>
      </div>
      <div className="run-row">
        <button className="btn solid" disabled={status === 'loading'} onClick={run}>
          {status === 'loading' ? <><span className="spin" /> Analyzing…</> : 'Break it down'}
        </button>
        <EngineToggle engine={engine} setEngine={setEngine} />
      </div>

      {status === 'loading' && (
        <div className="output-area">
          <LoadingCard message={`Analyzing content via ${engine}…`} />
        </div>
      )}
      {(status === 'done' || status === 'error') && (
        <div className="output-area">
          <OutputCard
            title={status === 'error' ? 'Error' : 'Content breakdown'}
            text={result}
            actions={
              status === 'done'
                ? [<button key="next" className="btn btn-sm" onClick={() => onGoToScript(result.slice(0, 600))}>→ Script</button>]
                : []
            }
          />
        </div>
      )}
      {status === 'done' && (
        <div className="nav-next">
          <button className="btn" onClick={() => onGoToScript(result.slice(0, 600))}>Next: Write Script →</button>
        </div>
      )}
    </div>
  )
}
