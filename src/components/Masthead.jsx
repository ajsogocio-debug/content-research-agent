export default function Masthead() {
  return (
    <div className="masthead">
      <div className="masthead-left">
        <h1>Content Research Agent</h1>
        <p>Powered by Claude &amp; Gemini</p>
      </div>
      <div className="ai-badges">
        <div className="badge">
          <div className="badge-dot" style={{ background: '#0f6e56' }} />
          Claude
        </div>
        <div className="badge">
          <div className="badge-dot" style={{ background: '#185fa5' }} />
          Gemini
        </div>
      </div>
    </div>
  )
}
