import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from 'chart.js'
import { Doughnut, Bar } from 'react-chartjs-2'

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip)

export default function ReportView({ data: d, timeframe }) {
  return (
    <div className="output-card">
      <div className="output-header">
        <span className="output-title">{d.title}</span>
        <div className="output-actions">
          <button className="btn btn-sm" onClick={() => window.print()}>Print / PDF</button>
        </div>
      </div>
      <div className="output-body">
        <div style={{ marginBottom: '6px' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '20px', color: 'var(--ink)' }}>{d.title}</div>
          <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '2px' }}>{d.subtitle} — {timeframe}</div>
        </div>

        <div className="section-divider" />

        <div className="report-section">
          <h3>Key metrics</h3>
          <div className="metrics-row">
            {d.metrics.map((m, i) => (
              <div key={i} className="metric">
                <div className="metric-val">{m.value}</div>
                <div className="metric-label">{m.label}</div>
                <div style={{ fontSize: '11px', color: m.trend?.startsWith('+') ? '#0f6e56' : '#993c1d', marginTop: '4px', fontWeight: 500 }}>{m.trend}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-divider" />

        <div className="row2">
          <div className="report-section">
            <h3>Content mix</h3>
            <div className="chart-legend">
              {d.contentMix.labels.map((lbl, i) => (
                <span key={lbl} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '2px', background: d.contentMix.colors[i], display: 'inline-block' }} />
                  <span style={{ fontSize: '11px', color: 'var(--ink3)' }}>{lbl} {d.contentMix.values[i]}%</span>
                </span>
              ))}
            </div>
            <div className="chart-wrap" style={{ height: '200px' }}>
              <Doughnut
                data={{
                  labels: d.contentMix.labels,
                  datasets: [{ data: d.contentMix.values, backgroundColor: d.contentMix.colors, borderWidth: 0, hoverOffset: 4 }],
                }}
                options={{
                  responsive: true, maintainAspectRatio: false, cutout: '62%',
                  plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` ${c.label}: ${c.parsed}%` } } },
                }}
              />
            </div>
          </div>
          <div className="report-section">
            <h3>Weekly posting cadence</h3>
            <div className="chart-wrap" style={{ height: '218px' }}>
              <Bar
                data={{
                  labels: d.weeklyPlan.days,
                  datasets: [{ label: 'Posts', data: d.weeklyPlan.posts, backgroundColor: '#0e0e0e', borderRadius: 4, barThickness: 18 }],
                }}
                options={{
                  responsive: true, maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    x: { grid: { display: false }, ticks: { font: { size: 11 } } },
                    y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.05)' } },
                  },
                }}
              />
            </div>
          </div>
        </div>

        <div className="section-divider" />

        <div className="report-section">
          <h3>Content pillar strength</h3>
          {d.topPillars.map((p, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <div style={{ fontSize: '12px', flex: 1, color: 'var(--ink2)' }}>{p.name}</div>
              <div style={{ flex: 2, background: 'var(--surface3)', borderRadius: '99px', height: '6px', overflow: 'hidden' }}>
                <div style={{ width: `${p.score}%`, height: '100%', background: 'var(--ink)', borderRadius: '99px' }} />
              </div>
              <div style={{ fontSize: '11px', color: 'var(--ink3)', minWidth: '28px', textAlign: 'right' }}>{p.score}</div>
            </div>
          ))}
        </div>

        <div className="section-divider" />

        <div className="report-section">
          <h3>Hashtag strategy</h3>
          <div className="tag-cloud">
            {d.hashtags.map((h, i) => (
              <span key={i} className={`tag ${h.type}`}>{h.tag}</span>
            ))}
          </div>
        </div>

        <div className="section-divider" />

        <div className="report-section">
          <h3>Priority actions</h3>
          {d.actions.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: '10px', padding: '10px 0', borderBottom: '0.5px solid var(--border)', alignItems: 'flex-start' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--ink)', color: '#fff', fontSize: '10px', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>{i + 1}</div>
              <div style={{ fontSize: '13px', color: 'var(--ink2)' }}>{a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
