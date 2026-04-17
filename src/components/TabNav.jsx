const TABS = [
  { id: 'research', label: '01 — Niche Research' },
  { id: 'breakdown', label: '02 — Content Breakdown' },
  { id: 'script', label: '03 — Script Writer' },
  { id: 'report', label: '04 — Visual Report' },
]

export default function TabNav({ activeTab, setActiveTab }) {
  return (
    <div className="nav">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`nav-btn${activeTab === tab.id ? ' on' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
