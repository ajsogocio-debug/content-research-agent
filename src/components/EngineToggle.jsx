export default function EngineToggle({ engine, setEngine, defaultEngine }) {
  return (
    <div className="engine-toggle">
      via{' '}
      <div className="etog">
        {['claude', 'gemini'].map((e) => (
          <button
            key={e}
            className={(engine ?? defaultEngine) === e ? 'on' : ''}
            onClick={() => setEngine(e)}
          >
            {e.charAt(0).toUpperCase() + e.slice(1)}
          </button>
        ))}
      </div>
    </div>
  )
}
