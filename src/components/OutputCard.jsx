import { useRef } from 'react'

export function LoadingCard({ message }) {
  return (
    <div className="output-card" style={{ padding: '20px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--ink2)', fontSize: '13px' }}>
        <span className="spin" />
        {message}
      </div>
      <div className="loading-bar" style={{ marginTop: '14px' }}>
        <div className="loading-bar-inner" />
      </div>
    </div>
  )
}

export default function OutputCard({ title, text, actions = [], children }) {
  const preRef = useRef(null)

  const handleCopy = (e) => {
    const content = preRef.current?.textContent || ''
    navigator.clipboard.writeText(content).catch(() => {})
    const btn = e.currentTarget
    btn.textContent = 'Copied!'
    setTimeout(() => { btn.textContent = 'Copy' }, 1500)
  }

  return (
    <div className="output-card">
      <div className="output-header">
        <span className="output-title">{title}</span>
        <div className="output-actions">
          {actions}
          {text != null && (
            <button className="btn btn-sm" onClick={handleCopy}>Copy</button>
          )}
        </div>
      </div>
      <div className="output-body">
        {text != null ? <pre ref={preRef}>{text}</pre> : children}
      </div>
    </div>
  )
}
