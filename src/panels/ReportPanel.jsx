import { useState, useEffect } from 'react'
import EngineToggle from '../components/EngineToggle'
import { LoadingCard } from '../components/OutputCard'
import OutputCard from '../components/OutputCard'
import ReportView from './ReportView'
import { callAI } from '../api/ai'

export default function ReportPanel({ active, sharedNiche }) {
  const [niche, setNiche] = useState('')
  const [focus, setFocus] = useState('content strategy overview')
  const [timeframe, setTimeframe] = useState('30-day')
  const [engine, setEngine] = useState('gemini')
  const [status, setStatus] = useState('idle')
  const [reportData, setReportData] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (sharedNiche && !niche) setNiche(sharedNiche)
  }, [sharedNiche])

  const run = async () => {
    if (!niche.trim()) { alert('Enter a niche for the report.'); return }
    setStatus('loading')
    setReportData(null)

    const sys = `You are a data-driven content strategist. Return ONLY valid JSON, no markdown backticks, no preamble. The JSON must exactly match the schema provided.`
    const msg = `Generate a ${focus} visual report for: ${niche}
Timeframe: ${timeframe}

Return ONLY this JSON structure (fill with realistic, specific data for this niche):
{
  "title": "string",
  "subtitle": "string",
  "metrics": [
    {"label": "string", "value": "string", "trend": "+X%"},
    {"label": "string", "value": "string", "trend": "+X%"},
    {"label": "string", "value": "string", "trend": "+X%"},
    {"label": "string", "value": "string", "trend": "+X%"}
  ],
  "contentMix": {
    "labels": ["Type A","Type B","Type C","Type D","Type E"],
    "values": [35,25,20,12,8],
    "colors": ["#0f6e56","#185fa5","#ba7517","#993c1d","#534AB7"]
  },
  "weeklyPlan": {
    "days": ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    "posts": [2,1,2,1,2,1,0]
  },
  "topPillars": [
    {"name": "string", "score": 85, "type": "t1"},
    {"name": "string", "score": 72, "type": "t2"},
    {"name": "string", "score": 68, "type": "t3"},
    {"name": "string", "score": 61, "type": "t4"},
    {"name": "string", "score": 54, "type": "t1"}
  ],
  "hashtags": [
    {"tag": "#example", "type": "t1"},{"tag": "#example2", "type": "t2"},
    {"tag": "#example3", "type": "t3"},{"tag": "#example4", "type": "t4"},
    {"tag": "#example5", "type": "t1"},{"tag": "#example6", "type": "t2"},
    {"tag": "#example7", "type": "t3"},{"tag": "#example8", "type": "t4"},
    {"tag": "#example9", "type": "t1"},{"tag": "#example10", "type": "t2"}
  ],
  "actions": ["string action 1","string action 2","string action 3","string action 4","string action 5"]
}`

    try {
      let raw = await callAI(engine, sys, msg)
      raw = raw.replace(/```json|```/g, '').trim()
      const data = JSON.parse(raw)
      setReportData(data)
      setStatus('done')
    } catch (e) {
      setErrorMsg('Could not generate report: ' + e.message + '\n\nTip: Make sure your API keys are set in Vercel environment variables and try again.')
      setStatus('error')
    }
  }

  return (
    <div className={`panel${active ? ' on' : ''}`}>
      <div className="field">
        <label>Niche / topic for report</label>
        <input value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="Auto-filled from step 1, or enter manually..." />
      </div>
      <div className="row2">
        <div className="field">
          <label>Report focus</label>
          <select value={focus} onChange={(e) => setFocus(e.target.value)}>
            <option value="content strategy overview">Content strategy overview</option>
            <option value="competitor content analysis">Competitor analysis</option>
            <option value="content calendar plan">Content calendar plan</option>
            <option value="audience growth tactics">Audience growth tactics</option>
            <option value="platform-specific strategy">Platform-specific strategy</option>
          </select>
        </div>
        <div className="field">
          <label>Timeframe</label>
          <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)}>
            <option value="30-day">30-day plan</option>
            <option value="90-day">90-day plan</option>
            <option value="6-month">6-month plan</option>
          </select>
        </div>
      </div>
      <div className="run-row">
        <button className="btn solid" disabled={status === 'loading'} onClick={run}>
          {status === 'loading' ? <><span className="spin" /> Generating…</> : 'Generate visual report'}
        </button>
        <EngineToggle engine={engine} setEngine={setEngine} defaultEngine="gemini" />
      </div>

      {status === 'loading' && (
        <div className="output-area">
          <LoadingCard message={`Generating report via ${engine}…`} />
        </div>
      )}
      {status === 'error' && (
        <div className="output-area">
          <OutputCard title="Error" text={errorMsg} />
        </div>
      )}
      {status === 'done' && reportData && (
        <div className="output-area">
          <ReportView data={reportData} timeframe={timeframe} />
        </div>
      )}
    </div>
  )
}
