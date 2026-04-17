import { useState } from 'react'
import Pills from '../components/Pills'
import EngineToggle from '../components/EngineToggle'
import OutputCard, { LoadingCard } from '../components/OutputCard'
import { callAI } from '../api/ai'

export default function ResearchPanel({ active, onComplete }) {
  const [niche, setNiche] = useState('')
  const [audience, setAudience] = useState('')
  const [goal, setGoal] = useState('audience growth')
  const [freq, setFreq] = useState('3–4x per week')
  const [platforms, setPlatforms] = useState(['Instagram'])
  const [engine, setEngine] = useState('claude')
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState('')

  const run = async () => {
    if (!niche.trim()) { alert('Enter a niche first.'); return }
    setStatus('loading')

    const sys = `You are a senior social media content strategist. Give structured, practical, concise research output. Use plain SECTION LABELS: (no markdown ## headers) followed by content.`
    const msg = `Deep-dive content research for:
Niche: ${niche}
Audience: ${audience || 'general audience'}
Goal: ${goal}
Posting: ${freq}
Platforms: ${platforms.join(', ') || 'Instagram'}

Provide exactly these sections:
CONTENT PILLARS: (5 core topic buckets with brief rationale)
TOP FORMATS: (best-performing content formats on these platforms)
TRENDING ANGLES: (5 fresh hooks or angles working right now)
COMPETITOR PATTERNS: (what successful creators in this niche do consistently)
CONTENT GAPS: (3 underserved topics the client can own)
HASHTAG STRATEGY: (20 hashtags in 3 tiers — niche, mid, broad)
QUICK WINS: (3 content ideas to post this week)`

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
          <label>Client niche</label>
          <input value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="e.g. sustainable skincare, fintech for Gen Z..." />
        </div>
        <div className="field">
          <label>Target audience</label>
          <input value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="e.g. women 25–35, small biz owners..." />
        </div>
      </div>
      <div className="row2">
        <div className="field">
          <label>Primary goal</label>
          <select value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option value="audience growth">Audience growth</option>
            <option value="engagement">Engagement</option>
            <option value="lead generation">Lead generation</option>
            <option value="sales and conversion">Sales / conversion</option>
            <option value="thought leadership">Thought leadership</option>
          </select>
        </div>
        <div className="field">
          <label>Posting frequency</label>
          <select value={freq} onChange={(e) => setFreq(e.target.value)}>
            <option value="daily">Daily</option>
            <option value="3–4x per week">3–4x per week</option>
            <option value="weekly">Weekly</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label>Platforms</label>
        <Pills selected={platforms} onChange={setPlatforms} />
      </div>
      <div className="run-row">
        <button className="btn solid" disabled={status === 'loading'} onClick={run}>
          {status === 'loading' ? <><span className="spin" /> Running…</> : 'Run research'}
        </button>
        <EngineToggle engine={engine} setEngine={setEngine} />
      </div>

      {status === 'loading' && (
        <div className="output-area">
          <LoadingCard message={`Researching niche via ${engine}…`} />
        </div>
      )}
      {(status === 'done' || status === 'error') && (
        <div className="output-area">
          <OutputCard
            title={status === 'error' ? 'Error' : `Niche research — ${niche}`}
            text={result}
            actions={
              status === 'done'
                ? [<button key="next" className="btn btn-sm" onClick={() => onComplete(niche.trim(), result)}>→ Breakdown</button>]
                : []
            }
          />
        </div>
      )}
      {status === 'done' && (
        <div className="nav-next">
          <button className="btn" onClick={() => onComplete(niche.trim(), result)}>Next: Content Breakdown →</button>
        </div>
      )}
    </div>
  )
}
