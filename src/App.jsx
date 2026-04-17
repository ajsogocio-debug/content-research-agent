import { useState } from 'react'
import Masthead from './components/Masthead'
import TabNav from './components/TabNav'
import ResearchPanel from './panels/ResearchPanel'
import BreakdownPanel from './panels/BreakdownPanel'
import ScriptPanel from './panels/ScriptPanel'
import ReportPanel from './panels/ReportPanel'

export default function App() {
  const [activeTab, setActiveTab] = useState('research')
  const [sharedNiche, setSharedNiche] = useState('')
  const [injectedContext, setInjectedContext] = useState('')

  const handleResearchComplete = (niche) => {
    setSharedNiche(niche)
    setActiveTab('breakdown')
  }

  const handleGoToScript = (ctx) => {
    setInjectedContext(ctx)
    setActiveTab('script')
  }

  return (
    <div className="app">
      <Masthead />
      <TabNav activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="panel-wrap">
        <ResearchPanel
          active={activeTab === 'research'}
          onComplete={handleResearchComplete}
        />
        <BreakdownPanel
          active={activeTab === 'breakdown'}
          sharedNiche={sharedNiche}
          onGoToScript={handleGoToScript}
        />
        <ScriptPanel
          active={activeTab === 'script'}
          injectedContext={injectedContext}
          onNext={() => setActiveTab('report')}
        />
        <ReportPanel
          active={activeTab === 'report'}
          sharedNiche={sharedNiche}
        />
      </div>
    </div>
  )
}
