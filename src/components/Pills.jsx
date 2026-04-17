const ALL_PLATFORMS = [
  'Instagram', 'TikTok', 'YouTube Shorts', 'LinkedIn',
  'Facebook', 'Twitter/X', 'Pinterest',
]

export default function Pills({ selected, onChange }) {
  const toggle = (val) =>
    onChange(selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val])

  return (
    <div className="pills">
      {ALL_PLATFORMS.map((p) => (
        <div
          key={p}
          className={`pill${selected.includes(p) ? ' on' : ''}`}
          onClick={() => toggle(p)}
        >
          {p}
        </div>
      ))}
    </div>
  )
}
