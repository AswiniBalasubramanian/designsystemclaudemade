import { useState, Suspense, lazy } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopNav } from '@/components/layout/TopNav'
import { ToastProvider } from '@/components/ui/Toast'
import { Skeleton } from '@/components/ui/Skeleton'
import { SECTIONS } from '@/lib/sections'

const showcaseMap: Record<string, React.LazyExoticComponent<() => React.JSX.Element>> = {
  colors:     lazy(() => import('@/components/showcase/ColorsShowcase')),
  typography: lazy(() => import('@/components/showcase/TypographyShowcase')),
  spacing:    lazy(() => import('@/components/showcase/SpacingShowcase')),
  icons:      lazy(() => import('@/components/showcase/IconsShowcase')),
  buttons:    lazy(() => import('@/components/showcase/ButtonShowcase')),
  inputs:     lazy(() => import('@/components/showcase/InputShowcase')),
  navigation: lazy(() => import('@/components/showcase/NavigationShowcase')),
  data:       lazy(() => import('@/components/showcase/DataShowcase')),
  feedback:   lazy(() => import('@/components/showcase/FeedbackShowcase')),
  overlays:   lazy(() => import('@/components/showcase/OverlayShowcase')),
  cards:      lazy(() => import('@/components/showcase/CardsShowcase')),
  // AI Patterns
  'ai-chat':      lazy(() => import('@/components/showcase/ai/ChatShowcase')),
  'ai-streaming': lazy(() => import('@/components/showcase/ai/StreamingShowcase')),
  'ai-prompt':    lazy(() => import('@/components/showcase/ai/PromptShowcase')),
  'ai-feedback':  lazy(() => import('@/components/showcase/ai/AIFeedbackShowcase')),
  'ai-sources':   lazy(() => import('@/components/showcase/ai/SourcesShowcase')),
  'ai-states':    lazy(() => import('@/components/showcase/ai/AIStatesShowcase')),
  'ai-diff':      lazy(() => import('@/components/showcase/ai/DiffShowcase')),
  'ai-controls':  lazy(() => import('@/components/showcase/ai/ControlsShowcase')),
  // Pages
  'dashboard':    lazy(() => import('@/components/showcase/DashboardShowcase')),
  'cost-center':  lazy(() => import('@/components/showcase/CostCenterDashboard')),
  'projects':     lazy(() => import('@/components/showcase/ProjectsDashboard')),
}

function LoadingFallback() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <Skeleton height={32} className="w-48" />
        <Skeleton height={20} className="w-96" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} height={80} />)}
      </div>
      <Skeleton height={200} />
    </div>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState('colors')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  const ActiveShowcase = showcaseMap[activeSection]

  return (
    <div className={darkMode ? 'dark' : ''}>
      <ToastProvider>
        <div className="flex h-screen bg-white dark:bg-dark-bg overflow-hidden">
          <Sidebar
            sections={SECTIONS}
            activeId={activeSection}
            onNavigate={setActiveSection}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed(v => !v)}
          />
          <div className="flex-1 flex flex-col overflow-hidden">
            <TopNav
              darkMode={darkMode}
              onToggleDark={() => setDarkMode(v => !v)}
              onToggleSidebar={() => setSidebarCollapsed(v => !v)}
              sidebarCollapsed={sidebarCollapsed}
            />
            <main className="flex-1 overflow-auto">
              <div className={(activeSection === 'dashboard' || activeSection === 'cost-center' || activeSection === 'projects') ? '' : 'px-8 py-8 max-w-5xl mx-auto'}>
                <Suspense fallback={<LoadingFallback />}>
                  {ActiveShowcase && <ActiveShowcase />}
                </Suspense>
              </div>
            </main>
          </div>
        </div>
      </ToastProvider>
    </div>
  )
}
